import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

class Wipes {
  static DEFAULT_CONFIG = {
    duration: 0.6,
    coverColor: '#eaeaea',
    angle: 90, // 左から右のために90度に変更
    lines: 5,
    division: 1,
    initialScale: 1.2,
    rootMargin: 80,
    delay: 0,
  };

  constructor(options = {}) {
    this.config = { ...Wipes.DEFAULT_CONFIG, ...options };
    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger);
    this.initializeWipes();
    const elements = this.getAnimationElements();
    this.createAnimations(elements);
  }

  initializeWipes() {
    document.querySelectorAll('.wipe').forEach(target => {
      const children = Array.from(target.children)
        .map(child => child.outerHTML)
        .join('');
      target.innerHTML = `
        <div class="wipe-item">${children}</div>
        <div class="cover"></div>
      `;
    });
  }

  getAnimationElements() {
    return {
      wipes: document.querySelectorAll('.wipe'),
      covers: document.querySelectorAll('.cover'),
      items: document.querySelectorAll('.wipe-item'),
    };
  }

  createAnimations(elements) {
    elements.wipes.forEach((wipe, index) => {
      const animationConfig = this.parseAnimationConfig(wipe);
      this.createAnimation(
        elements.covers[index],
        elements.items[index],
        animationConfig
      );
    });
  }

  parseAnimationConfig(wipe) {
    const classList = Array.from(wipe.classList);
    const config = {
      angle: this.parseAngle(classList),
      rootMargin: this.parseRootMargin(classList),
      delay: this.parseDelay(classList),
      ...this.parseAnimationType(classList),
    };
    return config;
  }

  parseAngle(classList) {
    const degMatch = classList.find(item => /deg$/.test(item));
    // クラスで指定された角度をCSSの角度に変換
    if (degMatch) {
      const angle = parseInt(degMatch);
      return (angle + 90) % 360; // 90度を加算して変換
    }
    return this.config.angle;
  }

  parseRootMargin(classList) {
    const rootMarginMatch = classList.find(item => /root-margin/.test(item));
    return rootMarginMatch
      ? parseInt(rootMarginMatch.replace('root-margin', ''))
      : this.config.rootMargin;
  }

  parseDelay(classList) {
    const delayMatch = classList.find(item => /delay/.test(item));
    return delayMatch
      ? parseFloat(delayMatch.replace('delay', '')) * this.config.duration
      : this.config.delay;
  }

  parseAnimationType(classList) {
    const stripeMatch = classList.find(item => /^stripe\d*$/.test(item));
    if (stripeMatch) {
      const lines =
        parseInt(stripeMatch.replace('stripe', '')) || this.config.lines;
      return {
        type: 'stripe',
        lines,
        step: 100 / lines,
      };
    }

    const windmillMatch = classList.find(item => /^windmill\d*$/.test(item));
    if (windmillMatch) {
      const division =
        parseInt(windmillMatch.replace('windmill', '')) || this.config.division;
      return {
        type: 'windmill',
        division,
      };
    }

    return {
      type: 'stripe',
      lines: 1,
      step: 100,
    };
  }

  createAnimation(cover, item, config) {
    const gradientProps =
      config.type === 'stripe'
        ? this.createStripeGradient(config)
        : this.createWindmillGradient(config);

    const timeline = gsap.timeline({ paused: true, delay: config.delay });

    timeline
      .set(item, {
        opacity: 0,
        scale: this.config.initialScale,
      })
      .set(cover, {
        background: this.createGradientString(
          config.type,
          config.angle,
          gradientProps.initial
        ),
      })
      .to(cover, {
        background: this.createGradientString(
          config.type,
          config.angle,
          gradientProps.reveal
        ),
        duration: this.config.duration / 2,
        ease: 'none',
      })
      .set(item, { opacity: 1 })
      .to(cover, {
        background: this.createGradientString(
          config.type,
          config.angle,
          gradientProps.hide
        ),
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
      .set(cover, { display: 'none' });

    ScrollTrigger.create({
      trigger: cover,
      start: `top ${config.rootMargin}%`,
      once: true,
      onEnter: () => {
        timeline.play();
      },
    });

    return timeline;
  }

  createGradientString(type, angle, props) {
    if (type === 'stripe') {
      return `linear-gradient(${angle}deg, ${props})`;
    }
    return `conic-gradient(${props})`;
  }

  createStripeGradient(config) {
    const { lines, step } = config;
    return {
      initial: this.createStripeSegments(
        lines,
        step,
        (start, end) =>
          `${this.config.coverColor} ${start}%, ${this.config.coverColor} ${start}%, transparent ${start}%, transparent ${end}%`
      ),
      reveal: this.createStripeSegments(
        lines,
        step,
        (start, end) =>
          `${this.config.coverColor} ${start}%, ${this.config.coverColor} ${end}%, transparent ${end}%, transparent ${end}%`
      ),
      hide: this.createStripeSegments(
        lines,
        step,
        (start, end) =>
          `transparent ${start}%, transparent ${end}%, ${this.config.coverColor} ${end}%, ${this.config.coverColor} ${end}%`
      ),
    };
  }

  createStripeSegments(lines, step, segmentCreator) {
    const segments = Array.from({ length: lines }, (_, i) => {
      const start = step * i;
      const end = step * (i + 1);
      return segmentCreator(start, end);
    });
    return segments.join(', ');
  }

  createWindmillGradient(config) {
    const sectorAngle = 360 / config.division;
    return {
      initial: this.createWindmillSegments(
        config.division,
        sectorAngle,
        (start, end) =>
          `${this.config.coverColor} ${start}deg, ${this.config.coverColor} ${start}deg, transparent ${start}deg, transparent ${end}deg`
      ),
      reveal: this.createWindmillSegments(
        config.division,
        sectorAngle,
        (start, end) =>
          `${this.config.coverColor} ${start}deg, ${this.config.coverColor} ${end}deg, transparent ${end}deg, transparent ${end}deg`
      ),
      hide: this.createWindmillSegments(
        config.division,
        sectorAngle,
        (start, end) =>
          `transparent ${start}deg, transparent ${end}deg, ${this.config.coverColor} ${end}deg, ${this.config.coverColor} ${end}deg`
      ),
    };
  }

  createWindmillSegments(division, sectorAngle, segmentCreator) {
    const segments = Array.from({ length: division }, (_, i) => {
      const start = sectorAngle * i;
      const end = sectorAngle * (i + 1);
      return segmentCreator(start, end);
    });
    return `transparent 0deg, transparent 0deg, ${segments.join(', ')}`;
  }
}

export default Wipes;

new Wipes({
  duration: 0.8,
  coverColor: '#eaeaea',
  // その他のオプション
});
