import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { GradientGenerator } from './gradientGenerator';

// animationSequence.js
export class AnimationSequence {
  constructor(config) {
    this.config = config;
    gsap.registerPlugin(ScrollTrigger);
    this.gradientGenerator = new GradientGenerator(config);
  }

  create(elements, props) {
    const timeline = this.createTimeline(elements, props);
    const gradientProps = this.gradientGenerator.generateGradient(props);
    const gradientType = this.gradientGenerator.getGradientType(props.type);

    return () => {
      this.addInitialScale(timeline, elements.item)
        .addInitialGradient(
          timeline,
          elements.cover,
          gradientType,
          gradientProps
        )
        .addRevealAnimation(
          timeline,
          elements.cover,
          gradientType,
          gradientProps
        )
        .addItemReveal(timeline, elements.item)
        .addHideAnimation(timeline, elements.cover, gradientType, gradientProps)
        .addScaleAnimation(timeline, elements.item)
        .addFinalHide(timeline, elements.cover);
    };
  }

  createTimeline(elements, props) {
    return gsap.timeline({
      delay: props.delay,
      scrollTrigger: {
        trigger: elements.wipe,
        start: `top ${props.rootMargin}%`,
      },
    });
  }

  addInitialScale(timeline, item) {
    timeline.to(item, {
      scale: this.config.initialScale,
      effectDuration: 0,
    });
    return this;
  }

  addInitialGradient(timeline, cover, type, props) {
    timeline.to(cover, {
      background: `${type}(${props.initial})`,
      effectDuration: 0,
    });
    return this;
  }

  addRevealAnimation(timeline, cover, type, props) {
    timeline.to(cover, {
      background: `${type}(${props.reveal})`,
      effectDuration: this.config.effectDuration / 2,
      ease: 'linear',
    });
    return this;
  }

  addItemReveal(timeline, item) {
    timeline.to(item, {
      opacity: 1,
      effectDuration: 0,
    });
    return this;
  }

  addHideAnimation(timeline, cover, type, props) {
    timeline.to(cover, {
      background: `${type}(${props.hide} transparent 100%, transparent 100%)`,
      effectDuration: this.config.effectDuration / 2,
      ease: 'linear',
    });
    return this;
  }

  addScaleAnimation(timeline, item) {
    timeline.to(
      item,
      {
        scale: 1,
        effectDuration: this.config.effectDuration / 2,
        ease: 'power1.out',
      },
      '<'
    );
    return this;
  }

  addFinalHide(timeline, cover) {
    timeline.to(cover, {
      display: 'none',
    });
    return this;
  }
}
