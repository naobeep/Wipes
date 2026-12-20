import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

process.env.BROWSER = 'chrome';

// Windows でドライブ文字が小文字 (c:) の場所から実行すると、Vite 内部のパスの比較に失敗して
// ビルドできないため、実際の表記にそろえる
const srcDir = fs.realpathSync.native(resolve(__dirname, 'src'));

// デモページには GSAP を組み込む (配布する wipes.js には組み込まない)
export default defineConfig({
  root: srcDir,
  build: {
    outDir: '../dist/app',
    emptyOutDir: true,
    cssCodeSplit: true,
    target: 'esnext',
    minify: 'terser', // Minifyを有効化
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
  base: './',
  server: {
    open: true,
  },
});
