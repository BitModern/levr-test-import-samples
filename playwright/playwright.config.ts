import { defineConfig, devices } from '@playwright/test';

// The practice sign-in page lives in ../app. Playwright starts serve-app.mjs to
// serve it before the tests and stops it afterwards.
const PORT = 4173;

export default defineConfig({
  testDir: './tests',
  // `list` prints each test as it runs; `junit` writes the report that
  // `levr push` sends to Levr.
  reporter: [['list'], ['junit', { outputFile: 'results/junit.xml' }]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    // A failing test keeps a screenshot and a trace in test-results/. The
    // JUnit report references them, and `levr push --artifacts test-results`
    // uploads them to the failed result.
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `node serve-app.mjs ${PORT}`,
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
