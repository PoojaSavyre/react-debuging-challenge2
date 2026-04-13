import { test, expect } from '@playwright/test';

test('app loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/SkyBook/);
});

test('search form keeps travel date when only destination changes', async ({ page }) => {
  await page.goto('/');

  const origin = page.getByLabel(/^From/);
  const destination = page.getByLabel(/^To/);
  const date = page.getByLabel(/^Date/);

  await origin.selectOption('DEL');
  await destination.selectOption('BOM');

  const travelDate = '2026-06-15';
  await date.fill(travelDate);
  await expect(date).toHaveValue(travelDate);

  await destination.selectOption('BLR');

  await expect(date).toHaveValue(travelDate);
});
