import { fileURLToPath } from 'node:url';
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config';
import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
      // Bun compatibility settings
      pool: 'forks',
      poolOptions: {
        forks: {
          singleFork: true,
        },
      },
      // Disable isolate for better performance with Bun
      isolate: false,
    },
  }),
);
