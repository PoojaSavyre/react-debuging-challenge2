# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.js >> completes booking and shows confirmation with booking id
- Location: tests\app.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#origin')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - generic [ref=e7]:
      - generic [ref=e8]:
        - generic [ref=e9]:
          - generic [ref=e11]: S
          - generic [ref=e12]:
            - paragraph [ref=e13]: Welcome to
            - paragraph [ref=e14]: Savyre
        - heading "Build your hiring workspace." [level=2] [ref=e15]
        - paragraph [ref=e16]: Choose how you want to get started – as an individual recruiter or as an enterprise employer collaborating with your team.
      - generic [ref=e17]:
        - paragraph [ref=e20]: Designed for modern recruiting teams and solo recruiters.
        - paragraph [ref=e23]: Share assessments, track candidates, and make better hires.
    - generic [ref=e24]:
      - generic [ref=e25]:
        - paragraph [ref=e26]: Get started
        - heading "Create your Savyre account" [level=2] [ref=e27]
        - paragraph [ref=e28]: Pick the option that best matches how you hire. You can always invite more teammates later.
      - generic [ref=e29]:
        - button "👤 I'm an Individual Recruiter Perfect if you hire on your own or for a small team. Continue →" [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e33]: 👤
            - generic [ref=e34]:
              - paragraph [ref=e35]: I'm an Individual Recruiter
              - paragraph [ref=e36]: Perfect if you hire on your own or for a small team.
          - generic [ref=e37]: Continue →
        - button "🏢 I'm an Enterprise Employer Best for companies with multiple hiring managers and roles. Continue →" [ref=e38]:
          - generic [ref=e39]:
            - generic [ref=e41]: 🏢
            - generic [ref=e42]:
              - paragraph [ref=e43]: I'm an Enterprise Employer
              - paragraph [ref=e44]: Best for companies with multiple hiring managers and roles.
          - generic [ref=e45]: Continue →
      - paragraph [ref=e46]:
        - text: Already have an account?
        - link "Login" [ref=e47] [cursor=pointer]:
          - /url: /login
  - region "Notifications Alt+T"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('completes booking and shows confirmation with booking id', async ({ page }) => {
  4  |   await page.goto('/');
  5  | 
> 6  |   await page.locator('#origin').selectOption('DEL');
     |                                 ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  7  |   await page.locator('#destination').selectOption('BOM');
  8  |   await page.locator('#date').fill('2025-03-15');
  9  |   await page.getByRole('button', { name: 'Search Flights' }).click();
  10 | 
  11 |   await expect(page.getByTestId('flight-card').first()).toBeVisible({ timeout: 15000 });
  12 |   await page.getByRole('link', { name: 'Select' }).first().click();
  13 | 
  14 |   await page.getByRole('button', { name: 'Continue to passenger details' }).click();
  15 | 
  16 |   await expect(page.getByRole('heading', { name: 'Log in' })).toBeVisible();
  17 |   await page.locator('#modal-login-name').fill('john');
  18 |   await page.locator('#modal-login-email').fill('john@gmail.com');
  19 |   await page.locator('form.login-form').getByRole('button', { name: 'Log in' }).click();
  20 | 
  21 |   await expect(page.getByRole('heading', { name: 'Passenger details' })).toBeVisible();
  22 |   await page.locator('[id="passengers.0.name"]').fill('Jane Doe');
  23 |   await page.locator('[id="passengers.0.email"]').fill('jane@example.com');
  24 |   await page.getByRole('button', { name: 'Continue to seat selection' }).click();
  25 | 
  26 |   await page.getByRole('button', { name: /Seat A1 available/i }).click();
  27 |   await page.getByRole('button', { name: 'Continue to baggage' }).click();
  28 | 
  29 |   await page.getByRole('button', { name: 'Continue to review' }).click();
  30 | 
  31 |   const bookingPostPromise = page.waitForResponse(
  32 |     (resp) =>
  33 |       resp.url().includes('/api/bookings') &&
  34 |       resp.request().method() === 'POST',
  35 |   );
  36 |   await page.getByRole('button', { name: 'Confirm booking' }).click();
  37 |   const bookingResponse = await bookingPostPromise;
  38 |   expect(bookingResponse.status()).toBe(201);
  39 | 
  40 |   await expect(page).toHaveURL(/\/confirmation$/);
  41 |   await expect(page.getByRole('heading', { name: 'Booking confirmed' })).toBeVisible();
  42 |   const bookingId = page.locator('.booking-id-inline');
  43 |   await expect(bookingId).toBeVisible();
  44 |   await expect(bookingId).not.toHaveText('');
  45 | });
  46 | 
```