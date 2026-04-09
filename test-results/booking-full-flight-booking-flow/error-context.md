# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: booking.spec.js >> full flight booking flow
- Location: tests\booking.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h1')
Expected substring: "Fly with confidence"
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('h1')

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
  3  | test('full flight booking flow', async ({ page }) => {
  4  |   // 1. Landing Page
  5  |   await page.goto('/');
> 6  |   await expect(page.locator('h1')).toContainText('Fly with confidence');
     |                                    ^ Error: expect(locator).toContainText(expected) failed
  7  | 
  8  |   // 2. Search for flights
  9  |   await page.locator('select[name="origin"]').selectOption('DEL');
  10 |   await page.locator('select[name="destination"]').selectOption('BOM');
  11 |   
  12 |   // Set a date in the future
  13 |   const futureDate = new Date();
  14 |   futureDate.setDate(futureDate.getDate() + 7);
  15 |   const dateString = futureDate.toISOString().split('T')[0];
  16 |   await page.locator('input[name="date"]').fill(dateString);
  17 |   
  18 |   await page.locator('button[type="submit"]').click();
  19 | 
  20 |   // 3. Search Results Page
  21 |   await expect(page).toHaveURL(/\/search/);
  22 |   await expect(page.locator('h1')).toContainText('DEL → BOM');
  23 |   
  24 |   // Select the first flight
  25 |   const firstFlightSelect = page.locator('text=Select').first();
  26 |   await expect(firstFlightSelect).toBeVisible();
  27 |   await firstFlightSelect.click();
  28 | 
  29 |   // 4. Flight Detail Page
  30 |   await expect(page).toHaveURL(/\/flight\//);
  31 |   await page.locator('text=Continue to passenger details').click();
  32 | 
  33 |   // 5. Login Modal (triggered by PrivateRoute)
  34 |   await expect(page.locator('#login-modal-title')).toBeVisible();
  35 |   await page.locator('#modal-login-name').fill('john');
  36 |   await page.locator('#modal-login-email').fill('john@gmail.com');
  37 |   await page.locator('button[type="submit"]:has-text("Log in")').click();
  38 | 
  39 |   // 6. Passenger Form Page
  40 |   await expect(page).toHaveURL(/\/passengers/);
  41 |   await page.locator('input[id="passengers.0.name"]').fill('John Doe');
  42 |   await page.locator('input[id="passengers.0.email"]').fill('john@gmail.com');
  43 |   await page.locator('button[type="submit"]:has-text("Continue to seat selection")').click();
  44 | 
  45 |   // 7. Seat Selection Page
  46 |   await expect(page).toHaveURL(/\/seats/);
  47 |   // Select an available seat (e.g., A1)
  48 |   const seatA1 = page.locator('button[aria-label="Seat A1 available"]');
  49 |   await seatA1.click();
  50 |   await page.locator('button:has-text("Continue to baggage")').click();
  51 | 
  52 |   // 8. Baggage Page
  53 |   await expect(page).toHaveURL(/\/baggage/);
  54 |   // Skipping drag and drop for now as it's optional, just continue
  55 |   await page.locator('button:has-text("Continue to review")').click();
  56 | 
  57 |   // 9. Review Page
  58 |   await expect(page).toHaveURL(/\/review/);
  59 |   await expect(page.locator('h3:has-text("Passengers")')).toBeVisible();
  60 |   await expect(page.locator('text=John Doe · john@gmail.com · Seat A1')).toBeVisible();
  61 |   
  62 |   await page.locator('button:has-text("Confirm booking")').click();
  63 | 
  64 |   // 10. Confirmation Page
  65 |   await expect(page).toHaveURL(/\/confirmation/);
  66 |   await expect(page.locator('h1')).toContainText('Booking Confirmed!');
  67 | });
  68 | 
```