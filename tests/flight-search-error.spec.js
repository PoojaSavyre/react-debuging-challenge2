import { test, expect } from '@playwright/test';

test('flight search shows an error when the flights API fails', async ({ page }) => {
  await page.route('**/api/flights**', (route) =>
    route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Server error' }),
    })
  );

  await page.goto('/');

  await page.locator('#origin').selectOption('DEL');
  await page.locator('#destination').selectOption('BOM');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  await page.locator('#date').fill(tomorrow.toISOString().slice(0, 10));
  await page.getByRole('button', { name: 'Search Flights' }).click();

  await expect(page).toHaveURL(/\/search$/);
  await expect(page.getByTestId('flights-search-error')).toBeVisible();
  await expect(page.getByText('Unable to load flights. Please try again.')).toBeVisible();
});
