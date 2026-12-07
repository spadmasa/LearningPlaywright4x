# Learning Playwright 4X

Hands-on Playwright learning repository — examples of the Playwright Test runner and the raw Playwright browser API, written in TypeScript.

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Deploy the login demo

The static login page is available at the repository root as `index.html`. To deploy
it with Vercel, install or run the Vercel CLI, sign in through its browser prompt,
then run these commands from the repository root:

```bash
npx vercel
npx vercel --prod
```

The page is a front-end demo only; it does not authenticate users or create accounts.

## Run the tests

```bash
npx playwright test                 # run everything (chromium, firefox, webkit)
npx playwright test --project=chromium
npx playwright test tests/01_example.spec.ts
npx playwright test --headed        # watch the browser
npx playwright show-report          # open the HTML report
```

## Project structure

```
.github/workflows/playwright.yml   CI: installs deps + browsers, runs tests, uploads the HTML report
tests/
  01_example.spec.ts               Playwright Test basics (test, expect, locators)
  02_multiple_context.ts           Multiple isolated browser contexts (multi-user)
  03_normal_pw.ts                  Raw Playwright API (chromium.launch / newContext / newPage)
  04_tta-verify.spec.ts            Simple navigation test against sdet.live
playwright.config.ts               testDir, parallel, retries, 3 browser projects, trace on retry
```

## Examples learned so far

### 1. Playwright Test basics — locators and assertions

`tests/01_example.spec.ts`

```ts
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
```

Key ideas:

- `test(name, async ({ page }) => {})` — fixtures inject a ready-to-use `page`.
- `getByRole` / `getByText` — user-facing locators (preferred over CSS selectors).
- `expect(locator).toBeVisible()`, `expect(page).toHaveTitle()` — auto-waiting assertions.
- No explicit waits needed; Playwright waits for actionability automatically.

### 2. Multiple browser contexts — multi-user testing

`tests/02_multiple_context.ts`

```ts
import { chromium } from 'playwright';

async function multiUserTest() {
  const browser = await chromium.launch({ headless: false });

  // Admin
  const adminContext = await browser.newContext();
  const adminPage = await adminContext.newPage();
  await adminPage.goto('https://app.vwo.com/login');
  console.log('Admin: on login page');

  // Viewer
  const viewerContext = await browser.newContext();
  const viewerPage = await viewerContext.newPage();
  await viewerPage.goto('https://app.vwo.com/login');
  console.log('Viewer: on login page');

  await adminContext.close();
  await viewerContext.close();
  await browser.close();
}

multiUserTest();
```

Key ideas:

- One `Browser` can host many `BrowserContext`s.
- Each context has its own cookies, local storage and cache — perfect for testing two users at once.
- Browsers, contexts and pages must be closed; close children before parents.

### 3. Raw Playwright API — browser → context → page

`tests/03_normal_pw.ts`

```ts
import { chromium, Browser, BrowserContext, Page } from 'playwright';

async function run() {
  const browser: Browser = await chromium.launch({ headless: false });
  const context: BrowserContext = await browser.newContext();
  const page: Page = await context.newPage();

  await page.goto('https://example.com');
  console.log('Title:', await page.title());

  // Cleanup — reverse order
  await page.close();
  await context.close();
  await browser.close();
}

run();
```

Key ideas:

- The object model is `Browser` → `BrowserContext` → `Page`.
- `page.title()` reads the page title.
- Use `headless: false` to watch the browser while learning.
- Cleanup in reverse creation order: page → context → browser.

### 4. Navigation smoke test

`tests/04_tta-verify.spec.ts`

```ts
import { test, expect } from '@playwright/test';

test('Verify the TheTestingAcademy works', async ({ page }) => {
  await page.goto('https://sdet.live');
});
```

Key idea: the smallest useful test — navigate and let Playwright fail on navigation errors.

### 5. Configuration and CI

`playwright.config.ts`

- `testDir: './tests'` — where specs live.
- `fullyParallel: true` — tests in files run in parallel.
- `forbidOnly` on CI — fails the build if `test.only` is committed.
- `retries: 2` on CI, `workers: 1` on CI.
- `reporter: 'html'` — report written to `playwright-report/`.
- `trace: 'on-first-retry'` — trace captured on the first retry, view it with `npx playwright show-trace`.
- Three projects: **chromium**, **firefox**, **webkit** (mobile and branded browsers are commented out for easy toggling).

`.github/workflows/playwright.yml` runs on push/PR to `main`/`master`: installs dependencies (`npm ci`), installs browsers, runs the suite, and uploads `playwright-report/` as an artifact.

## Notes

- `.spec.ts` files are run by the Playwright Test runner; the other `tests/*.ts` files are standalone scripts run with `npx tsx tests/03_normal_pw.ts` (or `node` after compiling) and are not picked up by the runner.
- Generated output (`node_modules/`, `test-results/`, `playwright-report/`) is git-ignored.

## Author

Soujanya Padmasali
