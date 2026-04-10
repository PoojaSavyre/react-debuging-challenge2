import { test, expect } from '@playwright/test';

test('app loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/./);
});

test('passenger form shows validation errors when submitting empty required fields', async ({ page }) => {
  await page.goto('/');

  await page.locator('#origin').selectOption('DEL');
  await page.locator('#destination').selectOption('BOM');
  await page.locator('#date').fill('2026-06-15');
  await page.getByRole('button', { name: 'Search Flights' }).click();

  await expect(page.getByTestId('flight-card').first()).toBeVisible({ timeout: 30_000 });
  await page.getByRole('link', { name: 'Select' }).first().click();

  await page.getByRole('button', { name: 'Continue to passenger details' }).click();

  const loginDialog = page.getByRole('dialog', { name: 'Log in' });
  await expect(loginDialog).toBeVisible();
  await loginDialog.locator('#modal-login-name').fill('john');
  await loginDialog.locator('#modal-login-email').fill('john@gmail.com');
  await loginDialog.getByRole('button', { name: 'Log in' }).click();

  await expect(page.getByRole('heading', { name: 'Passenger details' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue to seat selection' }).click();

  await expect(
    page.locator('[role="alert"]').filter({ hasText: 'Name is required' })
  ).toBeVisible();
  await expect(
    page.locator('[role="alert"]').filter({ hasText: 'Email is required' })
  ).toBeVisible();
});
