import { test, expect } from '@playwright/test';

test('completes booking and shows confirmation with booking id', async ({ page }) => {
  await page.goto('/');

  await page.locator('#origin').selectOption('DEL');
  await page.locator('#destination').selectOption('BOM');
  await page.locator('#date').fill('2025-03-15');
  await page.getByRole('button', { name: 'Search Flights' }).click();

  await expect(page.getByTestId('flight-card').first()).toBeVisible({ timeout: 15000 });
  await page.getByRole('link', { name: 'Select' }).first().click();

  await page.getByRole('button', { name: 'Continue to passenger details' }).click();

  await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  await page.locator('#modal-login-name').fill('john');
  await page.locator('#modal-login-email').fill('john@gmail.com');
  await page.locator('form.login-form').getByRole('button', { name: 'Log in' }).click();

  await expect(page.getByRole('heading', { name: 'Passenger details' })).toBeVisible();
  await page.locator('[id="passengers.0.name"]').fill('Jane Doe');
  await page.locator('[id="passengers.0.email"]').fill('jane@example.com');
  await page.getByRole('button', { name: 'Continue to seat selection' }).click();

  await page.getByRole('button', { name: /Seat A1 available/i }).click();
  await page.getByRole('button', { name: 'Continue to baggage' }).click();

  await page.getByRole('button', { name: 'Continue to review' }).click();

  const bookingPostPromise = page.waitForResponse(
    (resp) =>
      resp.url().includes('/api/bookings') &&
      resp.request().method() === 'POST',
  );
  await page.getByRole('button', { name: 'Confirm booking' }).click();
  const bookingResponse = await bookingPostPromise;
  expect(bookingResponse.status()).toBe(201);

  await expect(page).toHaveURL(/\/confirmation$/);
  await expect(page.getByRole('heading', { name: 'Booking confirmed' })).toBeVisible();
  const bookingId = page.locator('.booking-id-inline');
  await expect(bookingId).toBeVisible();
  await expect(bookingId).not.toHaveText('');
});
