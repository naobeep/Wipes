import { StringParser } from "./utils";

export class AnimationTypeParser {
  constructor(config) {
    this.config = config;
  }

  determineAnimationType(classList) {
    const commonParams = this.extractCommonParameters(classList);
    const animationType = this.findAnimationType(classList, commonParams);
    return animationType ?? this.createDefaultConfig(commonParams);
  }

  extractCommonParameters(classList) {
    return {
      angle: this.extractAngle(classList),
      rootMargin: this.extractRootMargin(classList),
      delay: this.extractDelay(classList),
    };
  }

  extractAngle(classList) {
    return (
      StringParser.getInt(
        classList.find(item => /deg$/.test(item)) ?? `${this.config.angle}deg`,
        'deg'
      ) + 90
    );
  }

  extractRootMargin(classList) {
    return StringParser.getInt(
      classList.find(item => /root-margin/.test(item)) ??
        `${this.config.rootMargin}root-margin`,
      'root-margin'
    );
  }

  extractDelay(classList) {
    return (
      StringParser.getFloat(
        classList.find(item => /delay/.test(item)) ??
          `${this.config.delay}delay`,
        'delay'
      ) * this.config.duration || this.config.delay
    );
  }

  findAnimationType(classList, commonParams) {
    const animationTypes = this.getAnimationTypes(commonParams);
    return this.parseAnimationTypes(classList, animationTypes);
  }

  getAnimationTypes(params) {
    return {
      stripe: {
        prefix: 'stripe',
        defaultConfig: this.config.lines,
        createConfig: num => ({
          type: 'stripe',
          lines: num,
          step: 100 / num,
          ...params,
        }),
      },
      windmill: {
        prefix: 'windmill',
        defaultConfig: this.config.division,
        createConfig: num => ({
          type: 'windmill',
          division: num,
          ...params,
        }),
      },
    };
  }

  parseAnimationTypes(classList, types) {
    for (const [_, type] of Object.entries(types)) {
      const config = this.parseAnimationType(classList, type);
      if (config) return config;
    }
    return null;
  }

  parseAnimationType(classList, { prefix, defaultConfig, createConfig }) {
    const match = classList.find(item =>
      new RegExp(`^${prefix}(\\d+)?$`).test(item)
    );

    if (!match) return null;

    const num = StringParser.extractInt(match, prefix) ?? defaultConfig;
    return createConfig(num);
  }

  createDefaultConfig(params) {
    return {
      type: 'stripe',
      lines: 1,
      step: 100,
      ...params,
    };
  }
}
