import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        passes: 2,
        pure_getters: true,
        unsafe: false,
        unsafe_comps: false,
        keep_classnames: true,
        keep_fnames: true,
      },
      mangle: {
        keep_classnames: true,
        keep_fnames: true,
        toplevel: false,
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        minifyInternalExports: false,
      },
    },
    target: 'es2020',
    cssCodeSplit: true,
    cssMinify: 'lightningcss',
  },
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },
});