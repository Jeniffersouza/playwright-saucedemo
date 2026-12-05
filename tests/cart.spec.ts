import { expect, test } from '../fixtures/test';

test.describe('Cart', () => {
  test('should add a product to the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.items).toContainText('Sauce Labs Backpack');
  });

  test('should update the cart badge when adding products', async ({ productsPage }) => {
    await expect(productsPage.cartBadge).toBeHidden();

    await productsPage.addToCart('Sauce Labs Backpack');
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.addToCart('Sauce Labs Bike Light');
    await expect(productsPage.cartBadge).toHaveText('2');
  });

  test('should remove a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.openCart();

    await cartPage.removeItem('Sauce Labs Backpack');

    await expect(cartPage.items).toHaveCount(0);
    await expect(productsPage.cartBadge).toBeHidden();
  });
});
