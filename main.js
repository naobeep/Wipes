import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

class ImageRevealAnimation {
  constructor(options = {}) {
    this.config = this._initializeConfig(options);
    gsap.registerPlugin(ScrollTrigger);
    this._initializeWipes();
    this.elements = this._selectAnimationElements();
    this.init();
  }

  _initializeConfig(options) {
    return {
      duration: options.duration ?? 0.6,
      coverColor: options.coverColor ?? '#eaeaea',
      angle: options.angle ?? 90,
      lines: options.lines ?? 5,
      division: options.division ?? 1,
      initialScale: options.initialScale ?? 1.2,
      rootMargin: options.rootMargin ?? 80,
      delay: options.delay ?? 0,
    };
  }

  _initializeWipes() {
    const wipes = document.querySelectorAll('.wipe');

    wipes.forEach(target => {
      const children = Array.from(target.children).map(
        child => child.outerHTML
      );
      console.log(children);
      const wipeItem = `
      <div class="wipe-item">${children}</div>
      <div class="cover"></div>
      `;
      console.log(wipeItem);
      target.innerHTML = wipeItem;
    });
  }

  _selectAnimationElements() {
    return {
      wipes: document.querySelectorAll('.wipe'),
      covers: document.querySelectorAll('.cover'),
      items: document.querySelectorAll('.wipe-item'),
    };
  }

  _extractIntFromString(input, prefix) {
    const numericPart = input.slice(prefix.length);
    const parsedValue = parseInt(numericPart, 10);
    return isNaN(parsedValue) ? null : parsedValue;
  }

  _getInt(item, word) {
    return parseInt(item.replace(word, ''));
  }

  _getFloat(item, word) {
    return parseFloat(item.replace(word, ''));
  }

  _determineAnimationType(classList) {
    const parseAnimationType = (prefix, defaultConfig, configCreator) => {
      const match = classList.find(item =>
        new RegExp(`^${prefix}(\\d+)?$`).test(item)
      );

      if (!match) return null;

      const num = this._extractIntFromString(match, prefix) ?? defaultConfig;
      return configCreator(num);
    };

    const degMatch = classList.find(item => {
      return new RegExp(/deg$/).test(item);
    });
    const angle = degMatch
      ? this._getInt(degMatch, 'deg') + 90
      : this.config.angle;

    const rootMarginMatch = classList.find(item => {
      return new RegExp(/root-margin/).test(item);
    });

    const rootMargin = rootMarginMatch
      ? this._getInt(rootMarginMatch, 'root-margin')
      : this.config.rootMargin;

    const delayMatch = classList.find(item => {
      return new RegExp(/delay/).test(item);
    });

    const delay = delayMatch
      ? this._getFloat(delayMatch, 'delay') * this.config.duration
      : this.config.delay;

    const animationConfigs = [
      {
        prefix: 'stripe',
        defaultConfig: this.config.lines,
        configCreator: num => ({
          type: 'stripe',
          lines: num,
          step: 100 / num,
          angle: angle,
          rootMargin,
          delay,
        }),
      },
      {
        prefix: 'windmill',
        defaultConfig: this.config.division,
        configCreator: num => ({
          type: 'windmill',
          division: num,
          rootMargin,
          delay,
        }),
      },
    ];

    const config = animationConfigs
      .map(config =>
        parseAnimationType(
          config.prefix,
          config.defaultConfig,
          config.configCreator
        )
      )
      .find(result => result !== null);

    return (
      config ?? {
        type: 'stripe',
        lines: 1,
        step: 100,
        angle: angle,
        rootMargin,
        delay,
      }
    );
  }

  _createAnimationSequence(cover, item, props, animationType) {
    const gradientProps =
      animationType === 'stripe'
        ? this._generateStripeGradientProps(props)
        : this._generateWindmillGradientProps(props);

    this.tl = gsap.timeline({
      // 元のコードのコメントアウトされたdelayを復元
      // delay: props.delay,
      scrollTrigger: {
        trigger: cover,
        start: `top ${props.rootMargin}%`,
      },
    });

    return () => {
      this.tl
        .to(cover, {
          background: 'none',
          duration: 0,
          scrollTrigger: {
            trigger: cover,
            start: `top ${props.rootMargin}%`,
          },
        })
        .to(item, {
          opacity: 0,
          scale: this.config.initialScale,
          duration: 0,
        })
        .to(cover, {
          background: `${
            animationType === 'stripe' ? 'linear-gradient' : 'conic-gradient'
          }(${gradientProps.initial})`,
          duration: 0,
        })
        .to(cover, {
          background: `${
            animationType === 'stripe' ? 'linear-gradient' : 'conic-gradient'
          }(${gradientProps.reveal})`,
          duration: this.config.duration / 2,
          ease: 'none',
        })
        .to(item, { opacity: 1, duration: 0 })
        .to(cover, {
          background: `${
            animationType === 'stripe' ? 'linear-gradient' : 'conic-gradient'
          }(${gradientProps.hide} transparent 100%, transparent 100%)`,
          duration: this.config.duration / 2,
          ease: 'none',
        })
        .to(
          item,
          {
            scale: 1,
            duration: this.config.duration / 2,
            ease: 'power1.out',
          },
          '<'
        )
        .to(cover, { display: 'none' });
    };
  }

  _generateStripeGradientProps(props) {
    const stripeProps = {
      initial: `${props.angle}deg, transparent 0%, transparent 0%`,
      reveal: `${props.angle}deg, transparent 0%, transparent 0%`,
      hide: `${props.angle}deg,`,
    };

    for (let j = 0; j < props.lines; j++) {
      const start = props.step * j;
      const end = props.step * (j + 1);

      stripeProps.initial += `, ${this.config.coverColor} ${start}%, ${this.config.coverColor} ${start}%, transparent ${start}%, transparent ${end}%`;
      stripeProps.reveal += `, ${this.config.coverColor} ${start}%, ${this.config.coverColor} ${end}%, transparent ${end}%, transparent ${end}%`;
      stripeProps.hide += ` transparent ${start}%, transparent ${end}%, ${this.config.coverColor} ${end}%, ${this.config.coverColor} ${end}%,`;
    }

    return stripeProps;
  }

  _generateWindmillGradientProps(props) {
    const SECTOR_ANGLE = 360 / props.division;
    const windmillProps = {
      initial: 'transparent 0deg, transparent 0deg',
      reveal: 'transparent 0%, transparent 0%',
      hide: '',
    };

    for (let j = 0; j < props.division; j++) {
      const start = SECTOR_ANGLE * j;
      const end = SECTOR_ANGLE * (j + 1);

      windmillProps.initial += `, ${this.config.coverColor} ${start}deg, ${this.config.coverColor} ${start}deg, transparent ${start}deg, transparent ${end}deg`;
      windmillProps.reveal += `, ${this.config.coverColor} ${start}deg, ${this.config.coverColor} ${end}deg, transparent ${end}deg, transparent ${end}deg`;
      windmillProps.hide += ` transparent ${start}deg, transparent ${end}deg, ${this.config.coverColor} ${end}deg, ${this.config.coverColor} ${end}deg,`;
    }

    return windmillProps;
  }

  init() {
    this.elements.wipes.forEach((wipe, i) => {
      const classList = Array.from(wipe.classList);
      const props = this._determineAnimationType(classList);
      const cover = this.elements.covers[i];
      const item = this.elements.items[i];

      const animationCreator = this._createAnimationSequence(
        cover,
        item,
        props,
        props.type
      );

      // 元のコードのコメントアウトされたイベントリスナーを維持
      // wipe.addEventListener('click', animationCreator);
      animationCreator();
    });
  }
}

export default ImageRevealAnimation;

// インスタンス作成
new ImageRevealAnimation();
