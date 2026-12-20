/**
 * ライブラリが head に追加する CSS
 */

/**
 * ワイプに必要な CSS を作る
 * @param {ReturnType<typeof import('./classNames').createClassNames>} classNames
 * @returns {string}
 */
const createCss = ({ wipeWrapper, wipeItem, cover }) => `
.${cover}{position:absolute;top:0;left:0;right:0;bottom:0}
.${wipeWrapper}{position:relative;display:inline-block;overflow:hidden;width:fit-content;height:fit-content}
.${wipeWrapper} ol,.${wipeWrapper} ul{padding-left:20px}
.${wipeItem}{opacity:0}
`;

/**
 * スタイルを head に追加する
 * @param {string} css
 * @returns {HTMLStyleElement}
 */
const appendStyle = css => {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
  return style;
};

/**
 * ワイプのスタイルを head に追加する
 * @param {ReturnType<typeof import('./classNames').createClassNames>} classNames
 * @returns {HTMLStyleElement}
 */
export const setStyle = classNames => appendStyle(createCss(classNames));
