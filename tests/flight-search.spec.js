import { test, expect } from '@playwright/test';

test('flight search and sorting', async ({ page }) => {
  await page.goto('/');

  // Fill search form
  await page.selectOption('select[name="origin"]', 'DEL');
  await page.selectOption('select[name="destination"]', 'BOM');
  
  // Set a future date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toISOString().split('T')[0];
  await page.fill('input[name="date"]', dateStr);

  // Submit search
  await page.click('button[type="submit"]');

  // Verify search results page
  await expect(page).toHaveURL(/\/search/);
  await expect(page.locator('h1')).toContainText('DEL → BOM');

  // Wait for flights to load
  const flightCards = page.locator('[data-testid="flight-card"]');
  await expect(flightCards.first()).toBeVisible();

  // Test sorting by price
  await page.selectOption('select#sort', 'price');
  
  // Get all prices and verify they are sorted
  const prices = await flightCards.locator('.flight-card-price').allInnerTexts();
  const numericPrices = prices.map(p => parseInt(p.replace(/[^0-9]/g, ''), 10));
  
  const sortedPrices = [...numericPrices].sort((a, b) => a - b);
  expect(numericPrices).toEqual(sortedPrices);
});
