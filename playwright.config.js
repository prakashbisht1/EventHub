// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv'

dotenv.config();

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
 // workers: process.env.CI ? 1 : undefined,
    workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
 reporter: [
    ['html', {
        outputFolder: 'playwright-report',
        open: 'never'
    }]
],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL:  process.env.BASE_URL ||'https://eventhub.rahulshettyacademy.com',
    headless: process.env.CI ? true : false,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  /* Run authentication setup before tests that use the saved session. */
  projects: [
  // 1. Setup project
  {
    name: 'setup',
    testMatch: /auth\.setup\.js/,
  },

  // 2. UI tests
  {
    name: 'chromium',
    testMatch: /tests\/ui\/.*\.spec\.js/,

    dependencies: ['setup'],

    use: {
      ...devices['Desktop Chrome'],
      storageState: 'auth/user.json'
    }
  },

  // 3. API tests
  {
    name: 'api',
    testMatch: /tests\/api\/.*\.spec\.js/,

    use: {
      ...devices['Desktop Chrome'],
    }
  },

  // 4. Integration tests
  {
    name: 'integration',
    testMatch: /tests\/integration\/.*\.spec\.js/,

    dependencies: ['setup'],

    use: {
      ...devices['Desktop Chrome'],
      storageState: 'auth/user.json'
    }
  }

  ],

});

