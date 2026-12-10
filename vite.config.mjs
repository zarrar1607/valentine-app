import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/valentine-app/',
  build: { outDir: 'build' },
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    environment: 'jsdom', globals: true,
    setupFiles: ['./src/setupTests.js'],
  },
});
