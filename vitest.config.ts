import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup/vitest.setup.ts'],
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['tests/e2e/**/*', 'node_modules/**/*'],
    reporters: ['default', 'json', './tests/utils/vitest-task-reporter.ts'],
    outputFile: {
      json: 'tests/artifacts/vitest-results.json',
    },
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.d.ts', 'src/main.tsx', 'src/vite-env.d.ts'],
      // TODO: Coverage thresholds temporarily disabled due to Windows vitest bug
      // that causes 0% coverage despite tests passing. Re-enable when fixed.
      // See: https://github.com/vitest-dev/vitest/issues - coverage on Windows
      // thresholds: {
      //   lines: 70,
      //   branches: 60,
      //   functions: 70,
      //   statements: 70,
      // },
    },
    testTimeout: 10000,
    hookTimeout: 10000,
  },
})
