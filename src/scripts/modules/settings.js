/**
 * 設定の既定値です。既定値はここだけで定義し、各モジュールでは重複して持たないこと。
 * @type {{
 * classPrefix: string,
 * breakpoint: number,
 * coverColor: string,
 * rootMargin: number|'auto',
 * duration: number,
 * delay: number,
 * initialScale: number,
 * angle: number,
 * lines: number,
 * division: number,
 * rings: number,
 * particles: Object<string, {
 *   images?: string|string[], motion?: 'flutter'|'flap'|'swim'|'roll'|'bounce'|'hop', veil?: string,
 *   count?: number, size?: number, direction?: 'right'|'left'
 * }>
 * }}
 */
export const defaultSettings = {
  classPrefix: '', //  ユーティリティと自動生成クラスの接頭辞 (本体 animation.utils の既定は 'au-')
  breakpoint: 768, //  画面幅ごとのユーティリティ (sp: / pc:) の境目(px)。この幅からが pc
  coverColor: '#eaeaea', //  カバーの色
  // 発火位置。'auto' は要素の高さに合わせて、画面によく入ってから発火する (utilities/triggerStart.js)
  // 数値（％）にすると、ターゲットの上端が画面の上からその位置まで来たら発火する
  rootMargin: 'auto',
  duration: 0.6, //  エフェクトに要する時間。0.3秒かけてカバーが展開し、0.3秒かけてカバーが除かれる
  delay: 0, //  遅延
  initialScale: 1.2, //  アイテムの初期倍率。1.2倍のサイズで出現し等倍に縮小する
  angle: 0, //  デフォルト, stripeの際の角度
  lines: 5, //  stripeを指定した際のデフォルトのストライプ本数
  division: 1, //  windmillを指定した際のデフォルトの扇の数
  rings: 1, //  rippleの際のデフォルトのリング数
  // パーティクルのワイプの種類を名前で登録する (組み込みの sakura などの名前なら上書き)。
  // 中身は animations/wipe/particleKinds.js を参照
  particles: {},
};

/**
 * 値が undefined の項目を取り除く(明示的に undefined を渡された項目は既定値を使う)
 * @param {Object} obj
 * @returns {Object}
 */
const omitUndefined = (obj = {}) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined)
  );

/**
 * 既定値・インスタンス生成時の設定・ページ固有の設定をマージする
 *
 * ページ固有の設定(uniqueSettings)は、HTML の通常の script で
 * `const uniqueSettings = { ... }` と宣言されたグローバル変数を参照する。
 * そのページだけ設定を変えたい場合に使い、インスタンス生成時の設定より優先される。
 * @param {Object} props インスタンス生成時の設定
 * @returns {Object} マージした設定
 */
export const getSettings = props => {
  const instance = omitUndefined(props);
  const page =
    typeof uniqueSettings !== 'undefined' ? omitUndefined(uniqueSettings) : {};
  return {
    ...defaultSettings,
    ...instance,
    ...page,
    // particles は種類の名前ごとに重ねる (ページ固有の設定で 1 種類だけ足せるように)
    particles: { ...instance.particles, ...page.particles },
  };
};
