import { test, expect } from '@playwright/test';

test.describe('Flight Search', () => {
  test('should search for flights and show results', async ({ page }) => {
    await page.goto('/');
    
    // Fill search form
    await page.selectOption('select[name="origin"]', 'DEL');
    await page.selectOption('select[name="destination"]', 'BOM');
    
    // Set date to tomorrow to ensure it's valid
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split('T')[0];
    await page.fill('input[name="date"]', dateStr);
    
    await page.click('button[type="submit"]');
    
    // Should navigate to search results
    await expect(page).toHaveURL(/\/search/);
    await expect(page.locator('h1')).toContainText('Available Flights');
    
    // Should show at least one flight card
    const flightCards = page.locator('.flight-card');
    await expect(flightCards.first()).toBeVisible();
  });
});
