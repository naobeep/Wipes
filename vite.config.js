import { defineConfig } from 'vite';

process.env.BROWSER = 'chrome';

export default defineConfig({
  root: 'src',
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `assets/wipes.js`,
        chunkFileNames: `assets/wipes.js`,
        // assetFileNames: `assets/wipes.js`,
      },
    },
    cssCodeSplit: true,
    outDir: '../dist',
    target: 'esnext',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
      mangle: {
        // keep_fnames: true,
        // keep_fnames: /Wipes/,
        keep_classnames: true,
        // keep_classnames: /Wipes/,
        // reserved: ['Wipes'],
      },
    },
  },
  base: './',
  server: {
    open: true,
  },
});
