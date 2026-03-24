import { test, expect } from '@playwright/test';

test('flight search results should update when changing destination', async ({ page }) => {
  await page.goto('/');

  // First search: DEL to BOM
  await page.selectOption('select[name="origin"]', 'DEL');
  await page.selectOption('select[name="destination"]', 'BOM');
  await page.fill('input[name="date"]', '2026-04-01');
  await page.click('button[type="submit"]');

  // Wait for results
  await expect(page.locator('text=DEL → BOM')).toBeVisible();
  const firstSearchCount = await page.locator('[data-testid="flight-card"]').count();
  expect(firstSearchCount).toBeGreaterThan(0);

  // Quick change: Search DEL to BLR
  // We go back to the search form which is visible on the results page if we don't have searchParams, 
  // but here we have them. The SearchResultsPage shows the SearchForm only if origin/dest are missing.
  // Wait, the LandingPage has the SearchForm. Let's just go back or use the one on the results page if available.
  // Actually, SearchResultsPage DOES NOT show the form if results are shown.
  // Let's go back to home.
  await page.goto('/');
  await page.selectOption('select[name="origin"]', 'DEL');
  await page.selectOption('select[name="destination"]', 'BLR');
  await page.fill('input[name="date"]', '2026-04-01');
  await page.click('button[type="submit"]');

  // In a stale closure bug (if we use a stale ref or variable), 
  // the second request might be ignored or the first one might overwrite it.
  // We want to ensure we see DEL → BLR
  await expect(page.locator('text=DEL → BLR')).toBeVisible();
  
  // If the bug is present, it might still show BOM results or nothing if the second request was "cancelled" incorrectly.
  const secondSearchCount = await page.locator('[data-testid="flight-card"]').count();
  expect(secondSearchCount).toBeGreaterThan(0);
  
  // Verify the cards actually show BLR
  const cardText = await page.locator('[data-testid="flight-card"]').first().textContent();
  expect(cardText).toContain('DEL → BLR');
});
