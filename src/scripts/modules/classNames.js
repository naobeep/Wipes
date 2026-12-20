/**
 * クラス名の管理
 *
 * ユーティリティ (delay1, stripe など) と自動生成する要素のクラス (.cover など) には、
 * 設定 classPrefix の接頭辞が付く (既定は接頭辞なし)。
 * 基本クラス (wipe) には接頭辞を付けない。
 */
import { splitByScreen } from './utilities/screen';

/** 自動生成する要素のクラス名(接頭辞を除いた部分) */
const GENERATED_CLASS_NAMES = {
  wipeWrapper: 'wipe-wrapper',
  wipeItem: 'wipe-item',
  cover: 'cover',
};

/**
 * 設定からクラス名の一式を作る
 * @param {{ classPrefix: string, breakpoint: number }} settings
 */
export const createClassNames = ({ classPrefix, breakpoint }) => {
  const names = Object.fromEntries(
    Object.entries(GENERATED_CLASS_NAMES).map(([key, name]) => [
      key,
      `${classPrefix}${name}`,
    ])
  );

  return {
    ...names,

    /**
     * 要素に付けるクラス名の配列
     * @param {keyof GENERATED_CLASS_NAMES} key
     * @returns {string[]}
     */
    list: key => [names[key]],

    /**
     * 要素のクラスからユーティリティ名(接頭辞を除いたもの)を取り出す
     *
     * 画面幅ごとのもの (sp:delay0 など) は、今の画面幅で効くものだけを screen に分けて返す。
     * 同じ項目では、書いた順番によらず screen を base より優先する。
     * @param {DOMTokenList|string[]} classList
     * @returns {{ base: string[], screen: string[] }}
     */
    utilities: classList =>
      splitByScreen(
        Array.from(classList)
          .filter(className => className.startsWith(classPrefix))
          .map(className => className.slice(classPrefix.length)),
        breakpoint
      ),
  };
};
