import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/setup-tests.ts'],
      restoreMocks: true,
      maxWorkers: 4,
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          'src/**/*.test.{ts,tsx}',
          'src/**/*.d.ts',
          'src/setup-tests.ts',
          'src/test/**',
        ],
        reporter: ['text', 'lcov', 'json'],
        thresholds: { statements: 95, lines: 95, functions: 95, branches: 80 },
      },
    },
  }),
);
