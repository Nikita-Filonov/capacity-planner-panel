import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:13101';

export default defineConfig({
  testDir: './tests/suites',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  use: { baseURL, browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: {
    command: 'node server.js',
    url: baseURL + '/config',
    env: {
      HOST: '127.0.0.1',
      PORT: '13101',
      SERVER_URL: baseURL,
    },
  },
});
