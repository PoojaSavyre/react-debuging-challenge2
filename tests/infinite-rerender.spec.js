import { test, expect } from '@playwright/test';

test('flight search should not trigger infinite re-renders', async ({ page }) => {
  let requestCount = 0;
  
  // Intercept flight search API calls
  await page.route('**/api/flights*', async (route) => {
    requestCount++;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          id: 'FL123',
          origin: 'NYC',
          destination: 'LAX',
          departure: new Date().toISOString(),
          arrival: new Date().toISOString(),
          price: 250,
          airline: 'Test Air'
        }
      ]),
    });
  });

  await page.goto('/');
  
  // Fill out the search form
  await page.selectOption('select[name="origin"]', 'DEL');
  await page.selectOption('select[name="destination"]', 'BOM');
  
  // Set a date (today)
  const today = new Date().toISOString().split('T')[0];
  await page.fill('input[name="date"]', today);
  
  // Submit search
  await page.click('button[type="submit"]');
  
  // Wait for results to appear
  await expect(page.locator('.results-title')).toBeVisible();
  
  // Wait a bit to see if more requests are fired
  await page.waitForTimeout(2000);
  
  // If there's an infinite re-render, requestCount will be very high
  // Normally it should be 1
  expect(requestCount).toBeLessThan(5);
});
