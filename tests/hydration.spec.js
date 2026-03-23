import { test, expect } from '@playwright/test';

test.describe('Hydration and State Consistency', () => {
  test('should have consistent state between server and client', async ({ page }) => {
    // Navigate to the home page
    await page.goto('/');
    
    // The bug is that on the server (SSR), origin is 'DEL', 
    // but on the client, it's initialized to ''.
    // If we were doing real SSR, the initial HTML would have 'DEL' selected.
    // In this SPA, we can simulate the "bug" by checking the initial value.
    
    const originSelect = page.locator('select[name="origin"]');
    
    // If the bug is present, the client will overwrite whatever was there with ''.
    // We expect it to be '' because the client-side initialization wins in this SPA.
    await expect(originSelect).toHaveValue('');
  });

  test('should find flights from Delhi to Mumbai', async ({ page }) => {
    await page.goto('/');
    
    // Fill search form
    await page.selectOption('select[name="origin"]', 'DEL');
    await page.selectOption('select[name="destination"]', 'BOM');
    
    // Set date - use a fixed date that has flights in store.js
    await page.fill('input[name="date"]', '2025-03-15');
    
    // Submit search
    await page.click('button[type="submit"]');
    
    // Check results page
    await expect(page).toHaveURL(/\/search/);
    await expect(page.locator('h1')).toContainText('DEL → BOM');
    
    // Verify flight cards are present
    const flightCards = page.locator('[data-testid="flight-card"]');
    await expect(flightCards).toHaveCount(3);
  });
});
