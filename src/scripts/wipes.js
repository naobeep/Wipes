// Wipes
// バージョン等のヘッダーコメントは、ビルド時に vite.lib.config.js で出力の先頭に付ける
// (バージョンは package.json で管理する)

import { setWipeAnimation } from './modules/animations/wipe/wipeAnimation';
import { AnimationController } from './modules/animationController';
import { createClassNames } from './modules/classNames';
import { getSettings } from './modules/settings';
import { setStyle } from './modules/style';
import { gsap } from './modules/gsap';

/**
 * スクロールに合わせて .wipe の要素をワイプで表示する
 *
 * 生成すると、すぐにスタイルを追加し、ページ内の .wipe の要素にアニメーションを設定する。
 * @class
 */
export class Wipes {
  /**
   * @param {Object} userSettings 設定 (既定値は modules/settings.js の defaultSettings)
   */
  constructor(userSettings = {}) {
    /** @private */
    this.settings = getSettings(userSettings);

    /**
     * 要素ごとのアニメーションの操作 (要素 → AnimationController)
     * @private
     * @type {Map<HTMLElement, AnimationController>}
     */
    this.animations = new Map();

    /**
     * 発火前の要素にフォーカスが移ったら表示する (document の focusin で受ける)
     * @private
     */
    this.handleFocusIn = event => this.revealFocused(event.target);

    /** @private */
    this.style = setStyle(createClassNames(this.settings));

    /**
     * 作成した GSAP のアニメーションと ScrollTrigger をまとめて管理する
     * @private
     */
    this.gsapContext = gsap.context(() => {
      try {
        setWipeAnimation(this.settings).forEach(({ element, animation }) =>
          this.register(element, animation)
        );
      } catch (error) {
        console.error('Failed to apply wipe animations:', error);
        // 生成した CSS で隠れたままにならないよう表示する
        this.style.remove();
      }
    });
    document.addEventListener('focusin', this.handleFocusIn);
  }

  /**
   * 要素のアニメーションを、get() で取得できるように登録する
   * @param {HTMLElement} element
   * @param {gsap.core.Animation} animation
   * @private
   */
  register(element, animation) {
    this.animations.set(
      element,
      new AnimationController(element, animation, {
        // 要素ごとに destroy() されたら管理から外す
        onDestroy: () => this.animations.delete(element),
      })
    );
  }

  /**
   * フォーカスが移った要素を含むワイプのうち、発火前で見えないものを表示する
   * (Tab などで中のリンクに移ると、見えない場所にフォーカスがある状態になるため)
   * @param {EventTarget|null} target フォーカスが移った要素
   * @private
   */
  revealFocused(target) {
    for (let node = target; node instanceof Element; node = node.parentElement) {
      this.animations.get(node)?._reveal();
    }
  }

  /**
   * 要素のアニメーションを操作するコントローラーを取得する
   * @example
   * const wipes = new Wipes();
   * wipes.get('#hero')?.pause();
   * @param {HTMLElement|string} target .wipe の要素、またはそのセレクタ
   * @returns {AnimationController|undefined} 見つからない場合は undefined
   * @public
   */
  get(target) {
    const element =
      typeof target === 'string' ? document.querySelector(target) : target;
    return element ? this.animations.get(element) : undefined;
  }

  /**
   * インスタンスを破棄し、中身を表示した状態にする
   *
   * 作成した GSAP のアニメーションと ScrollTrigger、追加したスタイルを取り除く。
   * ラップによる DOM の変更は元に戻さない。
   * @public
   */
  destroy() {
    document.removeEventListener('focusin', this.handleFocusIn);
    this.gsapContext.revert();
    this.animations.forEach(controller => controller._release());
    this.animations.clear();
    this.style.remove();
  }
}
