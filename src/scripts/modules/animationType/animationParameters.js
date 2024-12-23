// animationParameters.js
export class AnimationParameters {
  constructor(parser, config) {
    this.parser = parser;
    this.config = config;
  }

  extract() {
    return {
      angle: this.extractAngle(),
      rootMargin: this.extractRootMargin(),
      delay: this.extractDelay(),
    };
  }

  extractAngle() {
    const angleDeg = this.parser.extractPattern(
      /deg$/,
      `${this.config.angle}deg`
    );
    const nakedValue =
      this.parser.extractIntNumberFromSuffix(
        angleDeg,
        'deg',
        this.config.angle
      ) + 90;
    return nakedValue === 180 ? -180 : nakedValue;
  }

  extractRootMargin() {
    const margin = this.parser.extractPattern(
      /root-margin/,
      `${this.config.rootMargin}root-margin`
    );
    return this.parser.extractIntNumberFromSuffix(
      margin,
      'root-margin',
      this.config.rootMargin
    );
  }

  extractDelay() {
    const delay = this.parser.extractPattern(
      /delay/,
      `${this.config.delay}delay`
    );
    const value = this.parser.extractFloatNumberFromSuffix(
      delay,
      'delay',
      this.config.delay
    );
    return value * this.config.effectDuration || this.config.delay;
  }
}
