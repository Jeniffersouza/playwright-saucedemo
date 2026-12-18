import { expect, test } from '@playwright/test';
import { saucePassword } from '../fixtures/credentials';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import users from '../test-data/users.json';

test.describe('Login', () => {
  // These tests check the login itself, so they start without the saved session.
  test.use({ storageState: { cookies: [], origins: [] } });

  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should show the products page when credentials are valid', async ({ page }) => {
    await loginPage.login(users.standard, saucePassword());

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(new ProductsPage(page).title).toHaveText('Products');
  });

  test('should show an error when the password is wrong', async () => {
    await loginPage.login(users.standard, 'wrong-password');

    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('should block a locked out user', async () => {
    await loginPage.login(users.lockedOut, saucePassword());

    await expect(loginPage.errorMessage).toContainText('this user has been locked out');
  });
});
