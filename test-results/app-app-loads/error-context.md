# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.js >> app loads
- Location: tests\app.spec.js:3:1

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /SkyBook/
Received string:  "Savyre"
Timeout: 5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    8 × unexpected value "Savyre"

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
> 5  |   await expect(page).toHaveTitle(/SkyBook/);
     |                      ^ Error: expect(page).toHaveTitle(expected) failed
  6  | });
  7  | 
  8  | test('search form keeps travel date when only destination changes', async ({ page }) => {
  9  |   await page.goto('/');
  10 | 
  11 |   const origin = page.getByLabel(/^From/);
  12 |   const destination = page.getByLabel(/^To/);
  13 |   const date = page.getByLabel(/^Date/);
  14 | 
  15 |   await origin.selectOption('DEL');
  16 |   await destination.selectOption('BOM');
  17 | 
  18 |   const travelDate = '2026-06-15';
  19 |   await date.fill(travelDate);
  20 |   await expect(date).toHaveValue(travelDate);
  21 | 
  22 |   await destination.selectOption('BLR');
  23 | 
  24 |   await expect(date).toHaveValue(travelDate);
  25 | });
  26 | 
```