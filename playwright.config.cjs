const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  baseURL: 'http://127.0.0.1:5173',
  use: { baseURL: 'http://127.0.0.1:5173' },
  webServer: [
    {
      command: 'node index.js',
      cwd: 'server',
      url: 'http://127.0.0.1:3001/api/health',
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
    {
      command: 'npm run dev:e2e',
      url: 'http://127.0.0.1:5173',
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
  ],
});
