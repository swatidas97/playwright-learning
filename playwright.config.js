// playwright.config.js
// Central config — change BASE_URL here or in .env to point at any environment

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',
  testMatch: '**/*.spec.js',

  // How long a single test can take before failing
  timeout: 30_000,
  // How long an expect() assertion can wait for the element
  expect: { timeout: 5_000 },

  // Run tests in parallel across workers
  fullyParallel: true,

  // Retry failed tests once in CI, never locally
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4,

  // Reports: readable HTML report + JSON for tooling
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'reports/results.json' }],
  ],

  use: {
    // Target site — override with BASE_URL env variable
    baseURL: process.env.BASE_URL || 'https://virexforce.com/v1/',

    headless: true,
    viewport: { width: 1280, height: 720 },

    // Evidence on failure
    screenshot: 'only-on-failure',
    video:      'retain-on-failure',
    trace:      'on-first-retry',

    // Action and navigation timeouts
    actionTimeout:     10_000,
    navigationTimeout: 30_000,
  },

  // Run tests across three browsers
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome']  } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari']  } },

    // Mobile viewport (smoke tests only)
    { name: 'mobile',   use: { ...devices['Pixel 5'] } },
  ],

  outputDir: 'test-results/',
});
