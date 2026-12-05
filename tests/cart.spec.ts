import { expect, test } from '@playwright/test';
import { saucePassword } from '../fixtures/credentials';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import users from '../test-data/users.json';

test.describe('Cart', () => {
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard, saucePassword());

    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
  });

  test('should add a product to the cart', async () => {
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.items).toContainText('Sauce Labs Backpack');
  });

  test('should update the cart badge when adding products', async () => {
    await expect(productsPage.cartBadge).toBeHidden();

    await productsPage.addToCart('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.addToCart('Sauce Labs Bike Light');
    await expect(productsPage.cartBadge).toHaveText('2');
  });

  test('should remove a product from the cart', async () => {
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    await cartPage.removeItem('Sauce Labs Backpack');

    await expect(cartPage.items).toHaveCount(0);
    await expect(productsPage.cartBadge).toBeHidden();
  });
});
