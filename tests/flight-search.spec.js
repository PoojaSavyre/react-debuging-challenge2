import { test, expect } from '@playwright/test';

test.describe('Flight Search', () => {
  test('should find flights from Delhi to Mumbai', async ({ page }) => {
    await page.goto('/');
    
    // Fill search form
    await page.selectOption('select[name="origin"]', 'DEL');
    await page.selectOption('select[name="destination"]', 'BOM');
    await page.fill('input[name="date"]', '2025-03-15');
    
    // Submit search
    await page.click('button[type="submit"]');
    
    // Check results page
    await expect(page).toHaveURL(/\/search/);
    await expect(page.locator('h1')).toContainText('DEL → BOM');
    
    // Verify flight cards are present
    const flightCards = page.locator('[data-testid="flight-card"]');
    await expect(flightCards).toHaveCount(3);
    
    // Check first flight card details
    await expect(flightCards.first()).toContainText('SkyWings SW101');
    await expect(flightCards.first()).toContainText('₹4,500');
  });

  test('should show error when origin and destination are same', async ({ page }) => {
    await page.goto('/');
    
    await page.selectOption('select[name="origin"]', 'DEL');
    await page.selectOption('select[name="destination"]', 'DEL');
    
    await expect(page.locator('#destination-error')).toContainText('Origin and destination must differ');
  });
});
