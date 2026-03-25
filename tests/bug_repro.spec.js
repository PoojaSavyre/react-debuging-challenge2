import { test, expect } from '@playwright/test';

test('About page displays the correct header title', async ({ page }) => {
  await page.goto('/about');
  const header = page.locator('.page-header-title');
  await expect(header).toBeVisible();
  await expect(header).toHaveText('About SkyBook');
});
