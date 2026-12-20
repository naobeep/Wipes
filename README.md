# Wipes

スクロールに連動して、要素をワイプで表示するプラグインです。HTML のクラスに `wipe` と書くだけで使えます。

デモ：[wipes.vercel.app](https://wipes.vercel.app/)

[animation.utils](https://github.com/naobeep/animation_utils_gsap) からワイプ機能だけを切り出したものです（2.0.0 は animation.utils 7.7.0 のワイプに相当）。

## install

`wipes.js`（`dist/lib/wipes.js`）に GSAP は含まれていません。GSAP 3 を別に読み込んで使います。

### バンドラーを使わない場合

```html
<!-- import map は、ほかの <script type="module"> より前に書く -->
<script type="importmap">
  {
    "imports": {
      "gsap": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/index.js",
      "gsap/": "https://cdn.jsdelivr.net/npm/gsap@3.13.0/"
    }
  }
</script>
<script type="module" src="./path/main.js"></script>
```

```JavaScript
// main.js
import { Wipes } from './path/wipes.js';
new Wipes();
```

### バンドラーを使う場合

import map は不要です。`npm install gsap` で GSAP をインストールしてください。

## usage

```html
<div class="wipe"><img src="xxx.jpg" alt="xxx" /></div>
<div class="wipe stripe10 45deg delay1"><img src="xxx.jpg" alt="xxx" /></div>

<!-- 実行すると、中身がラップされてカバーが付く -->
<div class="wipe">
  <div class="wipe-wrapper">
    <div class="wipe-item"><img src="xxx.jpg" alt="xxx" /></div>
    <div class="cover"></div>
  </div>
</div>
```

「視差効果を減らす」設定の利用者には、カバーを出さずにフェードで表示します。

## utils

| クラス | 内容 |
| --- | --- |
| stripe | ワイプの際にカバーを末尾の数字で指定した本数に分割して動作させる。数値がない場合は初期値(=5)が適用される |
| [number]deg | ワイプの際にカバーが走る角度を変更する。windmillでは無効 |
| windmill | ワイプの際に扇が広がるようにカバーが展開する。末尾に数字を入れると円を分割する扇の数を変更できる |
| ripple | ワイプの際に波紋が広がるようにカバーが展開する。末尾に数字を入れると輪の数を変更できる |
| sakura | 桜吹雪。桜の花びらが吹き抜ける間にアイテムが現れる。末尾に数字を入れると花びらの数を変更できる（初期値 120、上限 400）。この数は正方形の枠のときの数で、横長・縦長の枠では長い辺 ÷ 短い辺の倍率で自動で増える（16:9 なら約 1.8 倍。上限 400）。花びらの大きさは枠の短い辺に合わせて決まる。所要時間は duration の 3 倍。色は固定で coverColor の影響を受けない |
| icho | 銀杏吹雪。銀杏の葉が吹き抜ける間にアイテムが現れる。末尾の数字は葉の数（初期値 90、上限 400）。そのほかは sakura と同じ |
| momiji | 紅葉吹雪。紅と橙の紅葉が舞い散る間にアイテムが現れる。末尾の数字は葉の数（初期値 90、上限 400）。そのほかは sakura と同じ |
| chidori | 千鳥吹雪。千鳥の群れが飛び抜ける間にアイテムが現れる。末尾の数字は千鳥の数（初期値 60、上限 400）。そのほかは sakura と同じ |
| gyogun | 魚群。クマノミの群れが右から左へ泳ぎ抜ける間にアイテムが現れる。末尾の数字は魚の数（初期値 120、上限 400）。そのほかは sakura と同じ |
| bara | 薔薇吹雪。薔薇の花びらに開いた花が混ざって舞う間にアイテムが現れる。末尾の数字は花びらの数（初期値 100、上限 400）。そのほかは sakura と同じ |
| yuri | 百合吹雪。百合の花が舞う間にアイテムが現れる。末尾の数字は花の数（初期値 70、上限 400）。そのほかは sakura と同じ |
| himawari | 向日葵吹雪。向日葵の花が舞う間にアイテムが現れる。末尾の数字は花の数（初期値 80、上限 400）。そのほかは sakura と同じ |
| yuki | 雪。結晶と丸い雪が降り抜ける間にアイテムが現れる。末尾の数字は雪の数（初期値 130、上限 400）。そのほかは sakura と同じ |
| donguri | どんぐり。どんぐりが転がり抜ける間にアイテムが現れる。末尾の数字はどんぐりの数（初期値 90、上限 400）。そのほかは sakura と同じ |
| temari | 手まり。手まりが弾みながら横切る間にアイテムが現れる。末尾の数字は手まりの数（初期値 60、上限 400）。そのほかは sakura と同じ |
| kaeru | カエル。カエルの群れが跳ねながら横切る間にアイテムが現れる。末尾の数字はカエルの数（初期値 60、上限 400）。そのほかは sakura と同じ |
| season | 季節で切り替わる。春（3〜5月）は sakura、夏（6〜8月）は himawari、秋（9〜11月）は momiji、冬（12〜2月）は yuki になる。季節は、閲覧している端末の日付で、ページを開いたときに決まる。末尾の数字は粒の数で、省略するとその季節の種類の初期値になる。`particles` で上書きした種類は、上書きした内容で使う |
| （particles の名前） | 設定の `particles` で登録した、画像で描くパーティクル。末尾の数字は粒の数 |
| delay / delay0.1~ | 発火を遅らせる。末尾の数字は設定の duration に対する倍率 |
| duration / duration0.1~ | 所要時間を変える。末尾の数字は設定の duration に対する倍率 |
| root-margin0~100 | 要素の上端が、画面の上からその％の位置に来たら発火する |
| replay | 発火地点より上に戻ると最初の状態に戻り、もう一度入ってくると再生し直す |
| sp:○○ / pc:○○ | 画面幅が breakpoint 未満／以上のときだけ効かせる（例：`stripe sp:ripple`）。付いていないものより優先する。画面幅は設定時に 1 度だけ調べる |

## configuration

| param | description | default |
| --- | --- | --- |
| coverColor | カバーの色 | "#eaeaea" |
| rootMargin | 発火地点。`'auto'` は要素の高さに合わせて、画面によく入ってから発火する。数値にすると、要素の上端が画面の上からその％の位置に来たら発火する | 'auto' |
| duration | 所要時間（秒） | 0.6 |
| delay | 発火を遅らせる時間（秒）。delay のクラスがあればそちらを優先する | 0 |
| initialScale | アイテムの初期倍率。この倍率で出現し、等倍に縮小する | 1.2 |
| angle | 通常時、stripe の際にカバーが走る角度 | 0 |
| lines | stripe のデフォルトの本数 | 5 |
| division | windmill のデフォルトの扇の数 | 1 |
| rings | ripple のデフォルトの輪の数 | 1 |
| breakpoint | `sp:` / `pc:` の境目（px） | 768 |
| classPrefix | ユーティリティと自動生成クラスの接頭辞。`'au-'` にすると `wipe au-stripe` のように書き、animation.utils と同じ書き方になる。Tailwind CSS など、`duration-300` のようなクラスを使うサイトでは指定しておく | "" |
| particles | 画像で描くパーティクルの登録 | {} |

ページごとに設定を変えたいときは、通常の script で `const uniqueSettings = { ... }` と宣言すると、インスタンス生成時の設定より優先されます。

### 画像で描くパーティクル

```JavaScript
new Wipes({
  particles: {
    butterfly: {
      images: ['./images/butterfly-blue.svg', './images/butterfly-yellow.svg'],
      motion: 'flap',
      veil: '#e3f1dc',
      count: 60,
      size: 0.25,
    },
  },
});
```

```html
<div class="wipe butterfly">...</div>
<div class="wipe butterfly40">...</div>
```

| 項目 | 内容 | 初期値 |
| --- | --- | --- |
| images | 粒に使う画像の URL。配列で複数指定すると、粒ごとに順に割り当てる。1 つなら文字列でもよい。新しく登録するときは必須 | - |
| motion | 動き。`"flutter"`（ひらひら裏返りながら回って落ちる。sakura の動き）/ `"flap"`（羽ばたきながら横に飛ぶ。chidori の動き）/ `"swim"`（傾かずに一直線に横へ進む。gyogun の動き）/ `"roll"`（進んだ距離のぶんだけ回りながら、緩い坂を転がる。donguri の動き）/ `"bounce"`（進む向きに回りながら、地面でつぶれて弾む。ボール向き。temari の動き）/ `"hop"`（頭を上にしたまま、着地でためてから跳ねる。カエルやうさぎなどの生き物向き。kaeru の動き） | "flutter" |
| veil | 中身の切り替えを隠す幕の色 | coverColor の値 |
| count | 粒の数（正方形の枠のときの数。上限 400）。sakura などと同じく、横長・縦長の枠では長い辺 ÷ 短い辺の倍率で増える | 120 |
| size | 粒の大きさ。枠の短い辺に対する割合で、画像の長い辺がこの大きさになる（粒ごとに 0.6〜1.2 倍のばらつきが付く） | 0.2 |
| direction | 進む向き。`"right"`（左から右へ）/ `"left"`（右から左へ。画像を左右反転して描く）。画像は右向きに描いておく | "right" |

- 名前は英小文字で、ハイフンで区切れます。数字と、ほかのクラスと重なる名前は使えません。
- `sakura` など組み込みの名前で書くと、指定した項目だけを上書きします。
- 読み込むのは、ページで使っている種類の画像だけです。ワイプが始まるまでに読み込めなかった画像は描かれないので、最初の画面で使う画像は `<link rel="preload" as="image" href="..." />` で先に読み込んでください。
- SVG には `width` と `height` を書いておいてください（無いと正方形として描くことがあります）。

## 要素ごとの操作

```JavaScript
const wipes = new Wipes();
const hero = wipes.get('#hero'); // 要素かセレクタ。見つからなければ undefined
hero?.pause();
```

- メソッド：`pause()` / `play()` / `restart()` / `destroy()`（破棄して、終わった状態にする）
- プロパティ：`paused` / `playing` / `progress` / `destroyed` / `element`
- `wipes.destroy()` で全体を破棄します。中身は表示された状態で残ります。

## 1.x からの移行

- GSAP を組み込まなくなりました。[install](#install) のとおり、別に読み込んでください。
- 発火地点の初期値が、上端 80% から `'auto'` に変わりました。元に戻すには `new Wipes({ rootMargin: 80 })` とします。
- クラスの書き方は変わりません。

## 開発

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | デモページを開く |
| `npm test` | テスト |
| `npm run build` | `dist/lib`（配布用。`src/public/wipes.js` にもコピーする）と `dist/app`（デモ。Vercel で公開）を作る |

animation.utils の更新を取り込むときは、`src/scripts/modules/` の `animations/wipe/`、`utilities/`、`gsap.js`、`reducedMotion.js`、`animationController.js` を見比べてください。パスは本体と同じです。`settings.js`、`classNames.js`、`style.js` はワイプに必要なものだけに絞ってあります。

## GSAP の権利とライセンス

GSAP の名称、および著作権・商標権などの知的財産権は [Webflow, Inc.](https://webflow.com/) に帰属します。GSAP は同社の [Standard License](https://gsap.com/standard-license) に基づいて提供されています。

## change log

- 2.0.0 20261220
  - animation.utils 7.7.0 のワイプを取り込み
  - **破壊的変更** `wipes.js` に GSAP を組み込まないように変更
  - **破壊的変更** `rootMargin` の初期値を `'auto'` に変更
  - パーティクルのワイプと、設定 `particles` を追加
  - `replay`、`sp:` / `pc:`、設定 `breakpoint` / `classPrefix`、`uniqueSettings` を追加
  - `get()` による要素ごとの操作と、`destroy()` を追加
  - 「視差効果を減らす」設定と、発火前の要素へのフォーカス移動に対応
  - 中身を作り直さずにラップし、イベントリスナーが外れないように変更
  - `duration0.6` のように設定値と同じ数値を書くと、倍率として扱われない不具合を修正
