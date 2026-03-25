import { test, expect } from '@playwright/test';

test('baggage selection state synchronization', async ({ page }) => {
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
  // Click to add baggage (using the new click handler we added)
  await page.click('text=Carry-on (1 piece)');
  
  // Verify it's added to the drop zone in BaggagePage
  await expect(page.locator('.drop-zone')).toContainText('Carry-on (1 piece)');

  // Continue to review
  await page.click('button:has-text("Continue to review")');
  
  // 6. Verify Review Page
  await expect(page.locator('h1')).toContainText('Review your booking');
  
  // BUG: The baggage section should be present, but because of the bug in BaggagePage,
  // setBaggageItems(selectedItems) is not called, so baggageItems in context is empty.
  await expect(page.locator('h3:has-text("Baggage")')).toBeVisible();
});
