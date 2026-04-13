const path = require('path');
const { defineConfig } = require('@playwright/test');

const serverEnv = {
  ...process.env,
  E2E_FLIGHTS_DELAY_MS: '1200',
  PORT: '3001',
};

const clientEnv = {
  ...process.env,
  VITE_API_URL: 'http://127.0.0.1:3001',
};

module.exports = defineConfig({
  testDir: 'tests',
  baseURL: 'http://127.0.0.1:5173',
  use: { baseURL: 'http://127.0.0.1:5173' },
  timeout: 60_000,
  expect: { timeout: 15_000 },
  webServer: [
    {
      command: 'node index.js',
      cwd: path.join(__dirname, 'server'),
      url: 'http://127.0.0.1:3001/api/health',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: serverEnv,
    },
    {
      command: 'npm run dev:e2e',
      cwd: __dirname,
      url: 'http://127.0.0.1:5173',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: clientEnv,
    },
  ],
});
