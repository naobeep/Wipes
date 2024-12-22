import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { WipeConfigManager } from './modules/config';
import { AnimationTypeParser } from './modules/animationTypeParser';

export class Wipes {
  constructor(options = {}) {
    this.config = WipeConfigManager.mergeWithDefaults(options);
    this.animationTypeParser = new AnimationTypeParser(this.config);
    gsap.registerPlugin(ScrollTrigger);
    this.wipes = document.querySelectorAll('.wipe');
    this._initializeWipes(this.wipes);
    this.init();
  }

  _initializeWipes(wipes) {
    wipes.forEach(target => {
      const defaultItem = target.innerHTML;
      const wipeChildNodes = `
      <div class="wipe-item">${defaultItem}</div>
      <div class="cover"></div>
      `;
      target.innerHTML = wipeChildNodes;
    });
  }

  _determineAnimationType(classList) {
    return this.animationTypeParser.determineAnimationType(classList);
  }

  _createAnimationSequence(elements, props) {
    console.log(elements, props);
    const gradientProps =
      props.type === 'stripe'
        ? this._generateStripeGradientProps(props)
        : this._generateWindmillGradientProps(props);

    this.tl = gsap.timeline({
      delay: props.delay,
      scrollTrigger: {
        trigger: elements.wipe,
        start: `top ${props.rootMargin}%`,
      },
    });

    return () => {
      this.tl
        .to(elements.item, {
          scale: this.config.initialScale,
          duration: 0,
        })
        .to(elements.cover, {
          background: `${
            props.type === 'stripe' ? 'linear-gradient' : 'conic-gradient'
          }(${gradientProps.initial})`,
          duration: 0,
        })
        .to(elements.cover, {
          background: `${
            props.type === 'stripe' ? 'linear-gradient' : 'conic-gradient'
          }(${gradientProps.reveal})`,
          duration: this.config.duration / 2,
          ease: 'linear',
        })
        .to(elements.item, { opacity: 1, duration: 0 })
        .to(elements.cover, {
          background: `${
            props.type === 'stripe' ? 'linear-gradient' : 'conic-gradient'
          }(${gradientProps.hide} transparent 100%, transparent 100%)`,
          duration: this.config.duration / 2,
          ease: 'linear',
        })
        .to(
          elements.item,
          {
            scale: 1,
            duration: this.config.duration / 2,
            ease: 'power1.out',
          },
          '<'
        )
        .to(elements.cover, { display: 'none' });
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
      reveal: 'transparent 0deg, transparent 0deg',
      hide: '',
    };

    for (let j = 0; j < props.division; j++) {
      const start = SECTOR_ANGLE * j;
      const end = SECTOR_ANGLE * (j + 1);

      windmillProps.initial += `, ${this.config.coverColor} ${start}deg, ${this.config.coverColor} ${start}deg, transparent ${start}deg, transparent ${end}deg`;
      windmillProps.reveal += `, ${this.config.coverColor} ${start}deg, ${this.config.coverColor} ${end}deg, transparent ${end}deg, transparent ${end}deg`;
      windmillProps.hide += ` transparent ${start}deg, transparent ${end}deg, ${this.config.coverColor} ${end}deg, ${this.config.coverColor} ${end}deg,`;
    }
    console.log(windmillProps.reveal);

    return windmillProps;
  }

  init() {
    this.wipes.forEach((wipe, i) => {
      const cover = wipe.querySelector('.cover');
      const item = wipe.querySelector('.wipe-item');
      const classList = Array.from(wipe.classList);
      const props = this._determineAnimationType(classList);
      const elements = { wipe, cover, item };

      const animationCreator = this._createAnimationSequence(elements, props);

      animationCreator();
    });
  }
}
