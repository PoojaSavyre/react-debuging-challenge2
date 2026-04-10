# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.js >> passenger form shows validation errors when submitting empty required fields
- Location: tests\app.spec.js:8:1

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
  3  | test('app loads', async ({ page }) => {
  4  |   await page.goto('/');
  5  |   await expect(page).toHaveTitle(/./);
  6  | });
  7  | 
  8  | test('passenger form shows validation errors when submitting empty required fields', async ({ page }) => {
  9  |   await page.goto('/');
  10 | 
> 11 |   await page.locator('#origin').selectOption('DEL');
     |                                 ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  12 |   await page.locator('#destination').selectOption('BOM');
  13 |   await page.locator('#date').fill('2026-06-15');
  14 |   await page.getByRole('button', { name: 'Search Flights' }).click();
  15 | 
  16 |   await expect(page.getByTestId('flight-card').first()).toBeVisible({ timeout: 30_000 });
  17 |   await page.getByRole('link', { name: 'Select' }).first().click();
  18 | 
  19 |   await page.getByRole('button', { name: 'Continue to passenger details' }).click();
  20 | 
  21 |   const loginDialog = page.getByRole('dialog', { name: 'Log in' });
  22 |   await expect(loginDialog).toBeVisible();
  23 |   await loginDialog.locator('#modal-login-name').fill('john');
  24 |   await loginDialog.locator('#modal-login-email').fill('john@gmail.com');
  25 |   await loginDialog.getByRole('button', { name: 'Log in' }).click();
  26 | 
  27 |   await expect(page.getByRole('heading', { name: 'Passenger details' })).toBeVisible();
  28 |   await page.getByRole('button', { name: 'Continue to seat selection' }).click();
  29 | 
  30 |   await expect(
  31 |     page.locator('[role="alert"]').filter({ hasText: 'Name is required' })
  32 |   ).toBeVisible();
  33 |   await expect(
  34 |     page.locator('[role="alert"]').filter({ hasText: 'Email is required' })
  35 |   ).toBeVisible();
  36 | });
  37 | 
```