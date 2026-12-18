import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';
import { STANDARD_USER_STATE } from './fixtures/auth';

// Loads credentials from the local .env file (never committed).
if (existsSync('.env')) process.loadEnvFile('.env');

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    // Logs in once and saves the session; every browser project below reuses it.
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    ...[
      { name: 'chromium', device: devices['Desktop Chrome'] },
      { name: 'firefox', device: devices['Desktop Firefox'] },
      { name: 'webkit', device: devices['Desktop Safari'] },
      { name: 'mobile-chrome', device: devices['Pixel 7'] },
      { name: 'mobile-safari', device: devices['iPhone 14'] },
    ].map(({ name, device }) => ({
      name,
      dependencies: ['setup'],
      use: { ...device, storageState: STANDARD_USER_STATE },
    })),
  ],
});
