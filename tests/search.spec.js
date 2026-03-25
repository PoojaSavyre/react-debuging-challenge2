import { test, expect } from '@playwright/test';

test('flight search and results', async ({ page }) => {
  await page.goto('/');
  
  // Fill search form
  await page.selectOption('select[name="origin"]', 'DEL');
  await page.selectOption('select[name="destination"]', 'BOM');
  
  // Set date to a future date
  const today = new Date();
  const futureDate = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  await page.fill('input[name="date"]', futureDate);
  
  // Submit search
  await page.click('button[type="submit"]');
  
  // Check results page
  await expect(page).toHaveURL(/\/search/);
  await expect(page.locator('h1')).toContainText('DEL → BOM');
  
  // Check if flights are displayed
  const flightCards = page.locator('.flight-card');
  await expect(flightCards).toHaveCount(3); // Based on MOCK_FLIGHTS for DEL-BOM
});
