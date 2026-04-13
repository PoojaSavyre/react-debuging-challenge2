import { test, expect } from '@playwright/test';

test.describe('flight search', () => {
  test('shows loading until slow flight list API returns', async ({ page }) => {
    await page.goto('/');

    await page.locator('#origin').selectOption('DEL');
    await page.locator('#destination').selectOption('BOM');
    await page.locator('#date').fill('2025-03-15');
    await page.getByRole('button', { name: 'Search Flights' }).click();

    await expect(page).toHaveURL(/\/search/);
    await expect(page.getByText('Loading flights...')).toBeVisible();
    await expect(page.getByTestId('flight-card').first()).toBeVisible();
  });
});
