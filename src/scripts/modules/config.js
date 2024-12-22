// config.js
export class WipeConfigManager {
  static getDefaultConfig() {
    return {
      duration: 0.6,
      coverColor: '#eaeaea',
      angle: 0,
      lines: 5,
      division: 1,
      initialScale: 1.2,
      rootMargin: 70,
      delay: 0,
    };
  }

  static mergeWithDefaults(options) {
    return { ...this.getDefaultConfig(), ...options };
  }
}
