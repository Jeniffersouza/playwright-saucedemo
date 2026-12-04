# playwright-saucedemo

End-to-end tests for [SauceDemo](https://www.saucedemo.com), a demo online store, built with **Playwright** and **TypeScript**.

> 🚧 Work in progress. New tests are added every sprint, and a full README is on the way.

## Tech stack

- [Playwright](https://playwright.dev) for browser automation
- TypeScript in strict mode
- Page Object Model

## What is tested

- [x] Login: valid credentials, wrong password, locked out user
- [ ] Cart, product sorting, checkout and form errors (in progress)

## How to run

Requires [Node.js](https://nodejs.org) 20.12 or newer.

```bash
npm install
npx playwright install chromium
cp .env.example .env   # on Windows: copy .env.example .env
npx playwright test
```

Fill in `SAUCE_PASSWORD` in `.env` with the password shown on the SauceDemo login page. The `.env` file is never committed.

## Project structure

```
pages/       Page Objects: how to interact with each screen
tests/       Test scenarios
fixtures/    Test helpers
test-data/   Test data (usernames only, no passwords)
```

## License

[MIT](LICENSE)
