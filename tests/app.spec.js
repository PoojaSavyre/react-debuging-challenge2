import { test, expect } from '@playwright/test';

test.describe('flight search results', () => {
  test('shows flight cards after searching DEL → BOM', async ({ page }) => {
    await page.goto('/');

    await page.locator('#origin').selectOption('DEL');
    await page.locator('#destination').selectOption('BOM');
    await page.locator('#date').fill('2026-06-15');

    await page.getByRole('button', { name: /Search Flights/i }).click();

    await expect(page.getByTestId('flight-card').first()).toBeVisible({ timeout: 30_000 });
    await expect(page.getByTestId('flight-card')).toHaveCount(3);
  });
});
