import { test, expect } from '@playwright/test';

test('search for flights', async ({ page }) => {
  await page.goto('/');
  
  // Fill origin
  await page.selectOption('select[name="origin"]', 'DEL');
  
  // Fill destination
  await page.selectOption('select[name="destination"]', 'BOM');
  
  // Fill date (today's date)
  const today = new Date().toISOString().split('T')[0];
  await page.fill('input[name="date"]', today);
  
  // Submit search
  await page.click('button[type="submit"]');
  
  // Should navigate to search results
  await expect(page).toHaveURL(/\/search/);
  
  // Should show some flight results
  await expect(page.locator('.flight-card')).toHaveCount({ min: 1 });
});
