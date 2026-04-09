# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: search.spec.js >> Flight Search >> should search for flights and show results
- Location: tests\search.spec.js:4:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('select[name="origin"]')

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
  3  | test.describe('Flight Search', () => {
  4  |   test('should search for flights and show results', async ({ page }) => {
  5  |     await page.goto('/');
  6  |     
  7  |     // Fill search form
> 8  |     await page.selectOption('select[name="origin"]', 'DEL');
     |                ^ Error: page.selectOption: Test timeout of 30000ms exceeded.
  9  |     await page.selectOption('select[name="destination"]', 'BOM');
  10 |     
  11 |     // Set date to tomorrow to ensure it's valid
  12 |     const tomorrow = new Date();
  13 |     tomorrow.setDate(tomorrow.getDate() + 1);
  14 |     const dateStr = tomorrow.toISOString().split('T')[0];
  15 |     await page.fill('input[name="date"]', dateStr);
  16 |     
  17 |     await page.click('button[type="submit"]');
  18 |     
  19 |     // Should navigate to search results
  20 |     await expect(page).toHaveURL(/\/search/);
  21 |     await expect(page.locator('h1')).toContainText('Available Flights');
  22 |     
  23 |     // Should show at least one flight card
  24 |     const flightCards = page.locator('.flight-card');
  25 |     await expect(flightCards.first()).toBeVisible();
  26 |   });
  27 | });
  28 | 
```