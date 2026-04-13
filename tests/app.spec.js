import { test, expect } from '@playwright/test';

test.describe('booking search flow', () => {
  test('keeps search context after navigating from home to results', async ({ page }) => {
    await page.goto('/');

    await page.locator('#origin').selectOption('DEL');
    await page.locator('#destination').selectOption('BOM');
    const dateInput = page.locator('input[name="date"]');
    await dateInput.fill('2030-06-15');

    await page.getByRole('button', { name: 'Search Flights' }).click();

    await expect(page).toHaveURL(/\/search$/);
    await expect(page.getByRole('heading', { level: 1, name: 'DEL → BOM' })).toBeVisible();
  });
});
