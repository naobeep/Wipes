import { defineConfig } from 'vite';
import { minify } from 'terser';
import { copyFileSync, readFileSync } from 'fs';

const { version } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
);

/** 出力の先頭に付けるヘッダーコメント */
const BANNER = [
  '/*!',
  ` * Wipes ${version}`,
  ' * https://github.com/naobeep/Wipes',
  ' *',
  ' * Requires GSAP 3 (not included): gsap, gsap/ScrollTrigger.js',
  ' *',
  ' * @author: naobeep',
  ' *',
  ' * The GSAP name and all intellectual property rights in GSAP, including copyright and',
  ' * trademarks, are the property of Webflow, Inc.',
  ' * GSAP (https://gsap.com) is licensed under the Standard License:',
  ' * https://gsap.com/standard-license',
  ' */',
].join('\n');

/**
 * ライブラリモード(es)では Vite が空白を圧縮しないため、出力チャンクを terser で圧縮する
 */
const terserOutputPlugin = options => ({
  name: 'terser-output',
  async renderChunk(code, chunk, outputOptions) {
    const result = await minify(code, {
      ...options,
      module: outputOptions.format === 'es',
      sourceMap: !!outputOptions.sourcemap,
    });
    return { code: result.code, map: result.map };
  },
});

/** デモページからダウンロードできるよう、出力を src/public にもコピーする */
const copyToPublicPlugin = {
  name: 'copy-to-public',
  writeBundle() {
    copyFileSync(
      new URL('./dist/lib/wipes.js', import.meta.url),
      new URL('./src/public/wipes.js', import.meta.url)
    );
  },
};

/**
 * GSAP は組み込まず、外部依存にする
 * (GSAP のライセンスに再配布の許可が明記されていないため。利用者が import map やバンドラーで用意する)
 */
export default defineConfig({
  root: 'src',
  publicDir: false,
  plugins: [copyToPublicPlugin],
  build: {
    outDir: '../dist/lib',
    emptyOutDir: true,
    lib: {
      entry: 'scripts/wipes.js',
      name: 'Wipes',
      fileName: 'wipes',
      formats: ['es'],
    },
    rollupOptions: {
      external: [/^gsap(\/|$)/],
      output: {
        exports: 'named',
        banner: BANNER,
      },
      plugins: [
        terserOutputPlugin({
          compress: true,
          keep_classnames: /Wipes/, // 'Wipes'クラス名を維持
        }),
      ],
    },
    target: 'esnext',
    minify: 'terser',
  },
});
