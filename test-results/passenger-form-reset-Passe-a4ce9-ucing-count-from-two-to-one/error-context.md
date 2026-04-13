# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: passenger-form-reset.spec.js >> Passenger form after changing traveller count >> submits exactly one passenger after reducing count from two to one
- Location: tests\passenger-form-reset.spec.js:4:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.nav-login-btn')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - generic [ref=e7]:
      - generic [ref=e9]:
        - generic [ref=e11]: S
        - generic [ref=e12]: Savyre
      - generic [ref=e13]:
        - heading "Get started" [level=1] [ref=e14]
        - paragraph [ref=e15]:
          - text: Create a new account or
          - link "log in" [ref=e16] [cursor=pointer]:
            - /url: /login
          - text: if you already have one.
      - generic [ref=e17]:
        - button "Individual recruiter Solo or small team, demo workspace, upgrade anytime." [ref=e18] [cursor=pointer]:
          - generic [ref=e19]:
            - img [ref=e21]
            - generic [ref=e24]:
              - generic [ref=e25]: Individual recruiter
              - generic [ref=e26]: Solo or small team, demo workspace, upgrade anytime.
          - img [ref=e27]
        - button "Enterprise employer Company account with teams, roles, and collaboration." [ref=e29] [cursor=pointer]:
          - generic [ref=e30]:
            - img [ref=e32]
            - generic [ref=e35]:
              - generic [ref=e36]: Enterprise employer
              - generic [ref=e37]: Company account with teams, roles, and collaboration.
          - img [ref=e38]
      - paragraph [ref=e40]:
        - text: Already have an account?
        - link "Log in" [ref=e41] [cursor=pointer]:
          - /url: /login
      - generic [ref=e42]:
        - generic [ref=e43]: © 2026 Savyre. All rights reserved.
        - link "Privacy Policy" [ref=e44] [cursor=pointer]:
          - /url: https://savyre.com/privacy-policy/
    - generic [ref=e48]:
      - heading "Hire with confidence using real-world assessments." [level=2] [ref=e49]
      - paragraph [ref=e50]: Savyre helps you evaluate skills, manage candidates, and align your team, whether you recruit solo or across an organization.
      - list [ref=e51]:
        - listitem [ref=e52]:
          - generic [ref=e54]: Skill-based assessments and hiring workflows in one workspace.
        - listitem [ref=e55]:
          - generic [ref=e57]: Choose individual or enterprise registration. You can grow or invite teammates later.
  - region "Notifications Alt+T"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Passenger form after changing traveller count', () => {
  4  |   test('submits exactly one passenger after reducing count from two to one', async ({ page }) => {
  5  |     await page.goto('/');
  6  | 
> 7  |     await page.locator('.nav-login-btn').click();
     |                                          ^ Error: locator.click: Test timeout of 30000ms exceeded.
  8  |     const loginModal = page.getByRole('dialog', { name: /log in/i });
  9  |     await loginModal.getByLabel('Name', { exact: true }).fill('john');
  10 |     await loginModal.getByLabel('Email', { exact: true }).fill('john@gmail.com');
  11 |     await loginModal.getByRole('button', { name: 'Log in' }).click();
  12 |     await expect(page.locator('.user-name')).toContainText(/john/i);
  13 | 
  14 |     await page.getByLabel('From', { exact: true }).selectOption('DEL');
  15 |     await page.getByLabel('To', { exact: true }).selectOption('BOM');
  16 |     await page.getByLabel('Date', { exact: true }).fill('2025-03-15');
  17 |     await page.getByLabel('Passengers', { exact: true }).fill('2');
  18 |     await page.getByRole('button', { name: 'Search Flights' }).click();
  19 | 
  20 |     await expect(page.getByTestId('flight-card').first()).toBeVisible();
  21 |     await page.getByRole('link', { name: 'Select' }).first().click();
  22 |     await page.getByRole('button', { name: 'Continue to passenger details' }).click();
  23 | 
  24 |     await expect(page.getByRole('heading', { name: 'Passenger details' })).toBeVisible();
  25 | 
  26 |     await page.getByLabel('Full name *', { exact: true }).first().fill('Ada Lovelace');
  27 |     await page.getByLabel('Email *', { exact: true }).first().fill('ada@example.com');
  28 |     const nameInputs = page.getByLabel('Full name *', { exact: true });
  29 |     await nameInputs.nth(1).fill('Grace Hopper');
  30 |     const emailInputs = page.getByLabel('Email *', { exact: true });
  31 |     await emailInputs.nth(1).fill('grace@example.com');
  32 | 
  33 |     await page.getByTestId('booking-passenger-count').fill('1');
  34 | 
  35 |     await page.getByRole('button', { name: 'Continue to seat selection' }).click();
  36 | 
  37 |     await expect(page).toHaveURL(/\/seats$/);
  38 |     await expect(page.getByText(/Passenger 1 of 1/i)).toBeVisible();
  39 |   });
  40 | });
  41 | 
```