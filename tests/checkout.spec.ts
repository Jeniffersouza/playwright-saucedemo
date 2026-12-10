import { expect, test } from '../fixtures/test';

test.describe('Checkout', () => {
  test.beforeEach(async ({ productsPage, cartPage }) => {
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.openCart();
    await cartPage.checkout();
  });

  test('should complete a purchase with valid information', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Jane', 'Doe', '12345');
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('should show an error when first name is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('', 'Doe', '12345');

    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('should show an error when last name is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Jane', '', '12345');

    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('should show an error when postal code is empty', async ({ checkoutPage }) => {
    await checkoutPage.fillInformation('Jane', 'Doe', '');

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});

test.describe('Checkout with an empty cart', () => {
  // Known bug BUG-003: an empty cart can be checked out and the order completes with a $0.00 total.
  // The test describes the correct behaviour, so it is expected to fail until the bug is fixed.
  test.fail('should not allow checkout with an empty cart', async ({ productsPage, cartPage }) => {
    await productsPage.openCart();
    await expect(cartPage.items).toHaveCount(0);

    await expect(cartPage.checkoutButton).toBeDisabled();
  });
});
