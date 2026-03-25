import { test, expect } from '@playwright/test';

test.describe('Flight Search and Selection', () => {
  test('should find and select a flight from Delhi to Mumbai', async ({ page }) => {
    // 1. Go to landing page
    await page.goto('/');
    await expect(page).toHaveTitle(/SkyBook/i);

    // 2. Fill the search form
    await page.selectOption('select[name="origin"]', 'DEL');
    await page.selectOption('select[name="destination"]', 'BOM');
    await page.fill('input[name="date"]', '2025-03-15');
    
    // 3. Submit search
    await page.click('button[type="submit"]');

    // 4. Verify we are on search results page and flights are found
    await expect(page).toHaveURL(/\/search/);
    const flightCards = page.locator('.flight-card');
    await expect(flightCards).toHaveCount(3);

    // 5. Select the first flight (SkyWings SW101)
    const firstFlightSelectBtn = flightCards.first().locator('a.btn-primary');
    await firstFlightSelectBtn.click();

    // 6. Verify Flight Details Page
    await expect(page).toHaveURL(/\/flight\/FL-101/);
    await expect(page.locator('h1')).toContainText('SkyWings SW101');
    
    // This is where the bug will manifest: The price should be visible.
    // If the bug is present, the price will be missing or incorrect.
    await expect(page.locator('.flight-card-price')).toBeVisible();
    await expect(page.locator('.flight-card-price')).toContainText('₹4,500');
  });
});
