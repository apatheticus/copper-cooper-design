import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright Configuration
 *
 * This configures end-to-end browser testing for the Copper Cooper application.
 * See https://playwright.dev/docs/test-configuration for full options.
 */
export default defineConfig({
  // Test directory for e2e journeys
  testDir: './tests/e2e/journeys',

  // Run tests in parallel for faster execution
  fullyParallel: true,

  // Fail the build on CI if test.only is accidentally left in
  forbidOnly: !!process.env.CI,

  // Retry failed tests once (helps with flaky tests)
  retries: process.env.CI ? 2 : 1,

  // Use 2 workers on CI for parallel execution (ubuntu-latest has 2 cores)
  workers: process.env.CI ? 2 : undefined,

  // Reporter configuration
  reporter: [
    // HTML report for detailed results
    ['html', { outputFolder: 'tests/artifacts/playwright-report', open: 'never' }],
    // JSON report for aggregation
    ['json', { outputFile: 'tests/artifacts/playwright-results.json' }],
    // List reporter for console output
    ['list'],
    // Custom task reporter for generating task files
    ['./tests/utils/playwright-task-reporter.ts'],
  ],

  // Shared settings for all projects
  use: {
    // Base URL for navigation (use preview server in CI, dev server locally)
    baseURL: process.env.CI ? 'http://localhost:4173' : 'http://localhost:5173',

    // Capture trace on first retry for debugging
    trace: 'on-first-retry',

    // Screenshot on failure for debugging
    screenshot: 'only-on-failure',

    // Video on first retry for debugging
    video: 'on-first-retry',

    // Default timeout for actions
    actionTimeout: 10000,

    // Default navigation timeout
    navigationTimeout: 30000,
  },

  // Test timeout
  timeout: 30000,

  // Expect timeout
  expect: {
    timeout: 5000,
  },

  // Output folder for test artifacts
  outputDir: 'tests/artifacts/test-results',

  // Configure projects for different browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment to add more browsers:
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
    // {
    //   name: 'mobile-chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
  ],

  // Web server configuration - use preview server in CI (requires pre-built app)
  webServer: {
    command: process.env.CI ? 'npm run preview' : 'npm run dev',
    url: process.env.CI ? 'http://localhost:4173' : 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
})
