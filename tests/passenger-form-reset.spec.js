import { test, expect } from '@playwright/test';

test.describe('Passenger form after changing traveller count', () => {
  test('submits exactly one passenger after reducing count from two to one', async ({ page }) => {
    await page.goto('/');

    await page.locator('.nav-login-btn').click();
    const loginModal = page.getByRole('dialog', { name: /log in/i });
    await loginModal.getByLabel('Name', { exact: true }).fill('john');
    await loginModal.getByLabel('Email', { exact: true }).fill('john@gmail.com');
    await loginModal.getByRole('button', { name: 'Log in' }).click();
    await expect(page.locator('.user-name')).toContainText(/john/i);

    await page.getByLabel('From', { exact: true }).selectOption('DEL');
    await page.getByLabel('To', { exact: true }).selectOption('BOM');
    await page.getByLabel('Date', { exact: true }).fill('2025-03-15');
    await page.getByLabel('Passengers', { exact: true }).fill('2');
    await page.getByRole('button', { name: 'Search Flights' }).click();

    await expect(page.getByTestId('flight-card').first()).toBeVisible();
    await page.getByRole('link', { name: 'Select' }).first().click();
    await page.getByRole('button', { name: 'Continue to passenger details' }).click();

    await expect(page.getByRole('heading', { name: 'Passenger details' })).toBeVisible();

    await page.getByLabel('Full name *', { exact: true }).first().fill('Ada Lovelace');
    await page.getByLabel('Email *', { exact: true }).first().fill('ada@example.com');
    const nameInputs = page.getByLabel('Full name *', { exact: true });
    await nameInputs.nth(1).fill('Grace Hopper');
    const emailInputs = page.getByLabel('Email *', { exact: true });
    await emailInputs.nth(1).fill('grace@example.com');

    await page.getByTestId('booking-passenger-count').fill('1');

    await page.getByRole('button', { name: 'Continue to seat selection' }).click();

    await expect(page).toHaveURL(/\/seats$/);
    await expect(page.getByText(/Passenger 1 of 1/i)).toBeVisible();
  });
});
