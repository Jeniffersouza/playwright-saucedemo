# playwright-saucedemo

[![Playwright Tests](https://github.com/Jeniffersouza/playwright-saucedemo/actions/workflows/playwright.yml/badge.svg)](https://github.com/Jeniffersouza/playwright-saucedemo/actions/workflows/playwright.yml)

End-to-end tests for [SauceDemo](https://www.saucedemo.com), a demo online store, built with **Playwright** and **TypeScript**.

> 🚧 Work in progress. New tests are added every sprint, and a full README is on the way.

## Tech stack

- [Playwright](https://playwright.dev) for browser automation
- TypeScript in strict mode
- Page Object Model and a login fixture
- GitHub Actions: tests run on every push, with the HTML report saved as an artifact

## Browsers and devices

Every test runs on 5 projects: Chromium, Firefox, WebKit (Safari), Pixel 7 and iPhone 14.

## What is tested

- [x] Login: valid credentials, wrong password, locked out user
- [x] Cart: add a product, cart badge count, remove a product
- [x] Sorting: by name (A to Z, Z to A) and by price (low to high, high to low)
- [x] Checkout: complete a purchase
- [x] Form errors: empty first name, last name and postal code
- [x] Cross-browser and mobile runs, CI with GitHub Actions

## How to run

Requires [Node.js](https://nodejs.org) 20.12 or newer.

```bash
npm install
npx playwright install
cp .env.example .env   # on Windows: copy .env.example .env
npx playwright test
```

Fill in `SAUCE_PASSWORD` in `.env` with the password shown on the SauceDemo login page. The `.env` file is never committed; in GitHub Actions the password comes from a repository secret.

Run a single project with `npx playwright test --project=firefox`, or open the interactive mode with `npx playwright test --ui`.

## Project structure

```
pages/       Page Objects: how to interact with each screen
tests/       Test scenarios
fixtures/    Test helpers: login fixture and password reader
.github/     GitHub Actions workflow
test-data/   Test data (usernames only, no passwords)
```

## License

[MIT](LICENSE)
