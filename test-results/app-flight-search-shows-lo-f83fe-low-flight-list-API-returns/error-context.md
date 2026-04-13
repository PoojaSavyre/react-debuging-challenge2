# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.js >> flight search >> shows loading until slow flight list API returns
- Location: tests\app.spec.js:4:3

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('#origin')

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
  3  | test.describe('flight search', () => {
  4  |   test('shows loading until slow flight list API returns', async ({ page }) => {
  5  |     await page.goto('/');
  6  | 
> 7  |     await page.locator('#origin').selectOption('DEL');
     |                                   ^ Error: locator.selectOption: Test timeout of 60000ms exceeded.
  8  |     await page.locator('#destination').selectOption('BOM');
  9  |     await page.locator('#date').fill('2025-03-15');
  10 |     await page.getByRole('button', { name: 'Search Flights' }).click();
  11 | 
  12 |     await expect(page).toHaveURL(/\/search/);
  13 |     await expect(page.getByText('Loading flights...')).toBeVisible();
  14 |     await expect(page.getByTestId('flight-card').first()).toBeVisible();
  15 |   });
  16 | });
  17 | 
```