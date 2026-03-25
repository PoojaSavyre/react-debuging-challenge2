import { test, expect } from '@playwright/test';

test.describe('Flight Search Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should navigate to search results after submitting search form', async ({ page }) => {
    // Fill search form
    await page.selectOption('select[name="origin"]', 'DEL');
    await page.selectOption('select[name="destination"]', 'BOM');
    await page.fill('input[name="date"]', '2026-12-25');
    
    // Submit form
    await page.click('button[type="submit"]');

    // Verify navigation to search page
    await expect(page).toHaveURL(/\/search/);

    // Verify that we see the results header with the correct route
    // If the bug is present, searchParams will be null, and SearchResultsPage will show the SearchForm again
    await expect(page.locator('h1.page-title')).toContainText('DEL → BOM');
    
    const flightCards = page.locator('[data-testid="flight-card"]');
    await expect(flightCards.first()).toBeVisible();
  });
});
