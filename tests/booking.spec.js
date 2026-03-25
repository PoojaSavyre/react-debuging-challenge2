import { test, expect } from '@playwright/test';

test('booking flow state synchronization', async ({ page }) => {
  await page.goto('/');
  
  // 1. Search for flights
  await page.selectOption('select[name="origin"]', 'DEL');
  await page.selectOption('select[name="destination"]', 'BOM');
  const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  await page.fill('input[name="date"]', futureDate);
  await page.click('button[type="submit"]');
  
  // 2. Select a flight
  await page.click('.flight-card:first-child a.btn-primary');
  
  // 3. Fill passenger details
  await page.fill('input[id="passengers.0.name"]', 'John Doe');
  await page.fill('input[id="passengers.0.email"]', 'john@example.com');
  await page.click('button[type="submit"]:has-text("Continue")');
  
  // 4. Select a seat (skip for now as it might be complex, just continue)
  await page.click('button:has-text("Continue")');
  
  // 5. Add baggage
  // Drag and drop is hard in Playwright, let's just click continue if possible or skip
  // If the bug is in PassengerFormPage, it should already fail at ReviewPage
  await page.click('button:has-text("Continue to review")');
  
  // 6. Verify Review Page shows passenger details
  // This should FAIL because we commented out setPassengers(passengers)
  await expect(page.locator('.content-section')).toContainText('John Doe');
});
