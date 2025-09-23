import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import eslint from 'vite-plugin-eslint';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    eslint(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '~components': fileURLToPath(new URL('./src/mvc/view/components', import.meta.url)),
    },
  },
  optimizeDeps: {
    // Force pre-bundling for better compatibility with Bun
    force: true,
  },
  server: {
    // Use Bun's preferred host and port
    host: 'localhost',
    port: 5173,
    // Enable HMR for better development experience
    hmr: true,
  },
  build: {
    // Target modern browsers for better Bun compatibility
    target: 'esnext',
    // Use esbuild for faster builds (Bun compatible)
    minify: 'esbuild',
    // Generate source maps for debugging
    sourcemap: true,
  },
  esbuild: {
    // Use Bun's preferred settings
    target: 'esnext',
    platform: 'neutral',
  },
});
