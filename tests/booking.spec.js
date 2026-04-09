import { test, expect } from '@playwright/test';

test('full flight booking flow', async ({ page }) => {
  // 1. Landing Page
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Fly with confidence');

  // 2. Search for flights
  await page.locator('select[name="origin"]').selectOption('DEL');
  await page.locator('select[name="destination"]').selectOption('BOM');
  
  // Set a date in the future
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 7);
  const dateString = futureDate.toISOString().split('T')[0];
  await page.locator('input[name="date"]').fill(dateString);
  
  await page.locator('button[type="submit"]').click();

  // 3. Search Results Page
  await expect(page).toHaveURL(/\/search/);
  await expect(page.locator('h1')).toContainText('DEL → BOM');
  
  // Select the first flight
  const firstFlightSelect = page.locator('text=Select').first();
  await expect(firstFlightSelect).toBeVisible();
  await firstFlightSelect.click();

  // 4. Flight Detail Page
  await expect(page).toHaveURL(/\/flight\//);
  await page.locator('text=Continue to passenger details').click();

  // 5. Login Modal (triggered by PrivateRoute)
  await expect(page.locator('#login-modal-title')).toBeVisible();
  await page.locator('#modal-login-name').fill('john');
  await page.locator('#modal-login-email').fill('john@gmail.com');
  await page.locator('button[type="submit"]:has-text("Log in")').click();

  // 6. Passenger Form Page
  await expect(page).toHaveURL(/\/passengers/);
  await page.locator('input[id="passengers.0.name"]').fill('John Doe');
  await page.locator('input[id="passengers.0.email"]').fill('john@gmail.com');
  await page.locator('button[type="submit"]:has-text("Continue to seat selection")').click();

  // 7. Seat Selection Page
  await expect(page).toHaveURL(/\/seats/);
  // Select an available seat (e.g., A1)
  const seatA1 = page.locator('button[aria-label="Seat A1 available"]');
  await seatA1.click();
  await page.locator('button:has-text("Continue to baggage")').click();

  // 8. Baggage Page
  await expect(page).toHaveURL(/\/baggage/);
  // Skipping drag and drop for now as it's optional, just continue
  await page.locator('button:has-text("Continue to review")').click();

  // 9. Review Page
  await expect(page).toHaveURL(/\/review/);
  await expect(page.locator('h3:has-text("Passengers")')).toBeVisible();
  await expect(page.locator('text=John Doe · john@gmail.com · Seat A1')).toBeVisible();
  
  await page.locator('button:has-text("Confirm booking")').click();

  // 10. Confirmation Page
  await expect(page).toHaveURL(/\/confirmation/);
  await expect(page.locator('h1')).toContainText('Booking Confirmed!');
});
