import { defineConfig } from 'vite';

process.env.BROWSER = 'chrome';

export default defineConfig({
  root: 'src',
  build: {
    cssCodeSplit: true,
    outDir: '../dist',
    target: 'esnext',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
      mangle: {
        keep_fnames: true,
        reserved: [`Wipes`],
      },
    },
  },
  base: './',
  server: {
    open: true,
  },
});
