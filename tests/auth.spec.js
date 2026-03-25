import { test, expect } from '@playwright/test';

test('auth persistence in local storage', async ({ page }) => {
  await page.goto('/');
  
  // Open login modal
  await page.click('button:has-text("Log in")');
  
  // Fill login form
  await page.fill('input[placeholder="e.g. john"]', 'john');
  await page.fill('input[placeholder="e.g. john@gmail.com"]', 'john@gmail.com');
  
  // Submit login
  await page.click('button[type="submit"]:has-text("Log in")');
  
  // Verify logged in (user name should appear in nav)
  await expect(page.locator('.user-name')).toContainText('john');
  
  // Reload page
  await page.reload();
  
  // Verify still logged in (this should fail if local storage is not updated)
  await expect(page.locator('.user-name')).toBeVisible();
});
