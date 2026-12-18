import { expect, test as setup } from '@playwright/test';
import { STANDARD_USER_STATE } from '../fixtures/auth';
import { saucePassword } from '../fixtures/credentials';
import { LoginPage } from '../pages/LoginPage';
import users from '../test-data/users.json';

// Runs once before all browser projects: logs in through the UI and saves
// the session (cookies and local storage) so every test starts logged in.
setup('log in as the standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard, saucePassword());

  await expect(page).toHaveURL(/inventory\.html/);

  await page.context().storageState({ path: STANDARD_USER_STATE });
});
