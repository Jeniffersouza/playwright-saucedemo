import { expect, test } from '../fixtures/test';

test.describe('Sorting', () => {
  test('should sort products by name from A to Z', async ({ productsPage }) => {
    await productsPage.sortBy('az');

    const names = await productsPage.getNames();
    expect(names).toEqual([...names].sort());
  });

  test('should sort products by name from Z to A', async ({ productsPage }) => {
    await productsPage.sortBy('za');

    const names = await productsPage.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('should sort products by price from low to high', async ({ productsPage }) => {
    await productsPage.sortBy('lohi');

    const prices = await productsPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('should sort products by price from high to low', async ({ productsPage }) => {
    await productsPage.sortBy('hilo');

    const prices = await productsPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
