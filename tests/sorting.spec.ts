import { expect, test } from '@playwright/test';
import { saucePassword } from '../fixtures/credentials';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import users from '../test-data/users.json';

test.describe('Sorting', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard, saucePassword());

    productsPage = new ProductsPage(page);
  });

  test('should sort products by name from A to Z', async () => {
    await productsPage.sortBy('az');

    const names = await productsPage.getNames();
    expect(names).toEqual([...names].sort());
  });

  test('should sort products by name from Z to A', async () => {
    await productsPage.sortBy('za');

    const names = await productsPage.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('should sort products by price from low to high', async () => {
    await productsPage.sortBy('lohi');

    const prices = await productsPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('should sort products by price from high to low', async () => {
    await productsPage.sortBy('hilo');

    const prices = await productsPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
