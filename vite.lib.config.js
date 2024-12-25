import { defineConfig } from 'vite';
import { terser } from 'rollup-plugin-terser';

process.env.BROWSER = 'chrome';

export default defineConfig({
  root: 'src',
  publicDir:false,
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
      output: {
        exports: 'named',
      },
      plugins: [
        terser({
          format: {
            beautify: false,
          },
          compress: true,
          keep_classnames: /Wipes/, // 'Wipes'クラス名を維持
        }),
      ],
    },
    cssCodeSplit: true,
    target: 'esnext',
    minify: 'terser', // Minifyを有効化
  },
  base: './',
  server: {
    open: true,
  },
});
