import { WipeConfigManager } from './modules/config';
import { AnimationTypeParser } from './modules/animationType/animationTypeParser';
import { AnimationSequence } from './modules/animationFactory/animationSequence';

export class Wipes {
  constructor(options = {}) {
    this.config = WipeConfigManager.mergeWithDefaults(options);
    this.animationTypeParser = new AnimationTypeParser(this.config);
    this.animationSequence = new AnimationSequence(this.config);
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

  _createAnimation(elements, props) {
    return this.animationSequence.create(elements, props);
  }

  init() {
    this.wipes.forEach((wipe, i) => {
      const cover = wipe.querySelector('.cover');
      const item = wipe.querySelector('.wipe-item');
      const classList = Array.from(wipe.classList);
      const props = this._determineAnimationType(classList);
      const elements = { wipe, cover, item };

      const animationCreator = this._createAnimation(elements, props);

      animationCreator();
    });
  }
}
