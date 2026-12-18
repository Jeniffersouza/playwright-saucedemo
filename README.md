# playwright-saucedemo

[![Playwright Tests](https://github.com/Jeniffersouza/playwright-saucedemo/actions/workflows/playwright.yml/badge.svg)](https://github.com/Jeniffersouza/playwright-saucedemo/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-1.65-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

End-to-end test automation for [SauceDemo](https://www.saucedemo.com), a demo online store, built with **Playwright** and **TypeScript**.

The suite covers the main shopping flow (login, cart, sorting and checkout) and runs on 3 desktop browsers and 2 mobile devices on every push, through GitHub Actions.

## Highlights

- **15 test scenarios × 5 browsers and devices = 75 runs**, all passing in CI in under a minute
- **Page Object Model**: one class per screen, so a UI change is fixed in one place
- **Log in once with storage state**: a setup project logs in through the UI one time and saves the session; every test starts already logged in
- **No secrets in the code**: the password comes from a local `.env` file or a GitHub secret
- **Stable locators**: elements are found by their `data-test` attributes
- **Evidence on failure**: a screenshot of every failing test and a trace on the first retry
- **Documented bugs**: [3 bug reports](#bug-reports) found through exploratory testing, one of them covered by a test that is expected to fail until the bug is fixed

![Playwright HTML report: 75 of 75 tests passed on 5 browsers and devices](docs/images/test-report.png)

## Test coverage

| Area | Scenario |
| --- | --- |
| Login | should show the products page when credentials are valid |
| Login | should show an error when the password is wrong |
| Login | should block a locked out user |
| Cart | should add a product to the cart |
| Cart | should update the cart badge when adding products |
| Cart | should remove a product from the cart |
| Sorting | should sort products by name from A to Z |
| Sorting | should sort products by name from Z to A |
| Sorting | should sort products by price from low to high |
| Sorting | should sort products by price from high to low |
| Checkout | should complete a purchase with valid information |
| Form errors | should show an error when first name is empty |
| Form errors | should show an error when last name is empty |
| Form errors | should show an error when postal code is empty |
| Known bug | should not allow checkout with an empty cart ([BUG-003](docs/bug-reports/BUG-003-empty-cart-checkout.md), marked `test.fail`) |

Each scenario runs on: **Chromium**, **Firefox**, **WebKit (Safari)**, **Pixel 7** and **iPhone 14**.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [Playwright](https://playwright.dev) | Browser automation, assertions, reports |
| TypeScript (strict mode) | Type safety: mistakes are caught before the tests run |
| Node.js 20.12+ | Runtime |
| GitHub Actions | Continuous integration on every push and pull request |

## Project structure

```
playwright-saucedemo/
├── .github/workflows/
│   └── playwright.yml      CI pipeline: type check, run tests, upload report
├── docs/bug-reports/       Bug reports with screenshots
├── docs/images/            Report screenshot used in this README
├── fixtures/
│   ├── auth.ts             Path of the saved login session
│   ├── credentials.ts      Reads the password from the environment
│   └── test.ts             Ready-to-use page objects for the tests
├── pages/                  Page Objects: how to interact with each screen
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── test-data/
│   └── users.json          Usernames (never passwords)
├── tests/                  Test scenarios, one file per feature
│   ├── auth.setup.ts       Logs in once and saves the session
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   ├── sorting.spec.ts
│   └── checkout.spec.ts
├── .env.example            Template for the local .env file
└── playwright.config.ts    Base URL, setup project, browsers, devices, screenshots, traces
```

## Design decisions

**Page Object Model.** Tests describe *what* to check, and Page Objects know *how* to interact with the page. If a button changes, only its Page Object changes.

**Fixtures over `beforeEach`.** The `productsPage` fixture in [`fixtures/test.ts`](fixtures/test.ts) opens the products page before each test. Tests ask for what they need, as in `async ({ productsPage, cartPage }) => ...`, which keeps them short and independent.

**Log in once with storage state.** Logging in through the UI before every test is slow and repeats the same steps 75 times. Instead, the `setup` project in [`tests/auth.setup.ts`](tests/auth.setup.ts) logs in once, checks that it worked and saves the session (cookies and local storage) to `playwright/.auth/standard-user.json`. Every browser project depends on `setup` and loads that file with `storageState`, so each test still gets a fresh, independent browser context, but it starts logged in. The login tests in [`tests/login.spec.ts`](tests/login.spec.ts) test the login itself, so they clear the session with `test.use({ storageState: { cookies: [], origins: [] } })`. The session file is ignored by Git.

**`data-test` locators.** SauceDemo adds `data-test` attributes for automation. They do not change when styling or text changes, so tests break less often than with CSS selectors. The config maps them with `testIdAttribute: 'data-test'`, so the code uses `getByTestId('...')`.

**Comparing against a sorted copy.** The sorting tests read the list shown on screen and compare it with a sorted copy of the same list. They do not depend on a hard-coded product list.

**Secrets out of the repository.** `.env` is ignored by Git. `fixtures/credentials.ts` throws a clear error if the password is missing. In CI, the password comes from the `SAUCE_PASSWORD` repository secret.

**Parallel and independent tests.** Each test starts from a fresh browser context, so tests can run in any order and in parallel.

## How to run

Requires [Node.js](https://nodejs.org) 20.12 or newer.

```bash
git clone https://github.com/Jeniffersouza/playwright-saucedemo.git
cd playwright-saucedemo
npm install
npx playwright install
cp .env.example .env     # on Windows: copy .env.example .env
```

Fill in `SAUCE_PASSWORD` in `.env` with the password shown on the SauceDemo login page. Then run:

| Command | What it does |
| --- | --- |
| `npm test` | Runs all tests on all 5 projects |
| `npx playwright test --project=firefox` | Runs on one browser only |
| `npm run test:ui` | Opens the interactive UI mode, with a step-by-step timeline |
| `npm run test:headed` | Runs with the browser window visible |
| `npm run report` | Opens the HTML report of the last run |
| `npm run typecheck` | Checks TypeScript types |

## Continuous integration

The [workflow](.github/workflows/playwright.yml) runs on every push and pull request to `main`, and can also be started by hand. It does the following:

1. Installs dependencies with `npm ci`, so the versions are exactly those in `package-lock.json`
2. Checks TypeScript types
3. Installs the browsers, runs the `setup` project (one login) and then the 75 tests, with 2 retries in CI
4. Uploads the HTML report as an artifact, kept for 14 days, even when tests fail

To see a report, open the [Actions tab](https://github.com/Jeniffersouza/playwright-saucedemo/actions), choose a run and download **playwright-report**.

## Bug reports

Exploratory testing found these defects. BUG-001 and BUG-002 happen with the `problem_user` account; BUG-003 happens with the normal `standard_user`.

| ID | Title | Severity |
| --- | --- | --- |
| [BUG-001](docs/bug-reports/BUG-001-wrong-product-images.md) | All products show the same wrong image | Major |
| [BUG-002](docs/bug-reports/BUG-002-last-name-overwrites-first-name.md) | Typing the last name overwrites the first name at checkout | Critical |
| [BUG-003](docs/bug-reports/BUG-003-empty-cart-checkout.md) | An order can be placed with an empty cart | Major |

## License

[MIT](LICENSE)
