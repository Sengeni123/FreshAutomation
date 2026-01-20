// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  timeout: 10 * 60 * 1000, // 10 minutes
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // ✅ HTML + Allure reporter
  reporter: [
    ['html', { open: 'always' }],
    ['allure-playwright']
  ],

  use: {
    
    slowMo: 300,
    viewport: null,
    headless: false,

    screenshot: 'on',
    video: 'on',
    trace: 'on'
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});