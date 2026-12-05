import { expect, test } from '@playwright/test';
import { saucePassword } from '../fixtures/credentials';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import users from '../test-data/users.json';

test.describe('Checkout', () => {
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard, saucePassword());

    const productsPage = new ProductsPage(page);
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.openCart();
    await new CartPage(page).checkout();

    checkoutPage = new CheckoutPage(page);
  });

  test('should complete a purchase with valid information', async () => {
    await checkoutPage.fillInformation('Jane', 'Doe', '12345');
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('should show an error when first name is empty', async () => {
    await checkoutPage.fillInformation('', 'Doe', '12345');

    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('should show an error when last name is empty', async () => {
    await checkoutPage.fillInformation('Jane', '', '12345');

    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('should show an error when postal code is empty', async () => {
    await checkoutPage.fillInformation('Jane', 'Doe', '');

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
