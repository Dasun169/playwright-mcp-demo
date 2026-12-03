import { test, expect } from '../../src/fixtures/base';
import users from '../data/auth/user.json';
import catalog from '../data/inventory/product-catalog.json';

test.describe('Inventory product sorting', () => {
  test('sorts product names from A to Z @regression', async ({ loginPage, inventoryPage }) => {
    await test.step('Open the login page and authenticate', async () => {
      await loginPage.goto();
      await loginPage.loginAs(users.standard);
    });

    await test.step('Sort products and verify their names', async () => {
      await inventoryPage.selectSort('Name (A to Z)');
      const products = await inventoryPage.readVisibleProducts();

      expect(products.map(({ name }) => name)).toEqual(catalog.nameSort.ascending);
    });
  });

  test('sorts product names from Z to A @regression', async ({ loginPage, inventoryPage }) => {
    await test.step('Open the login page and authenticate', async () => {
      await loginPage.goto();
      await loginPage.loginAs(users.standard);
    });

    await test.step('Sort products and verify their names', async () => {
      await inventoryPage.selectSort('Name (Z to A)');
      const products = await inventoryPage.readVisibleProducts();

      expect(products.map(({ name }) => name)).toEqual(catalog.nameSort.descending);
    });
  });

  test('sorts product prices from low to high @regression', async ({ loginPage, inventoryPage }) => {
    await test.step('Open the login page and authenticate', async () => {
      await loginPage.goto();
      await loginPage.loginAs(users.standard);
    });

    await test.step('Sort products by ascending price and verify the results', async () => {
      await inventoryPage.selectSort('Price (low to high)');
      const products = await inventoryPage.readVisibleProducts();
      const expectedProducts = catalog.priceSort.ascending;

      expect(products.map(({ price }) => price)).toEqual(expectedProducts.map(({ price }) => price));
      expect(Object.fromEntries(products.map(({ name, price }) => [name, price])))
        .toEqual(Object.fromEntries(expectedProducts.map(({ name, price }) => [name, price])));
    });
  });

  test('sorts product prices from high to low @regression', async ({ loginPage, inventoryPage }) => {
    await test.step('Open the login page and authenticate', async () => {
      await loginPage.goto();
      await loginPage.loginAs(users.standard);
    });

    await test.step('Sort products by descending price and verify the results', async () => {
      await inventoryPage.selectSort('Price (high to low)');
      const products = await inventoryPage.readVisibleProducts();
      const expectedProducts = catalog.priceSort.descending;

      expect(products.map(({ price }) => price)).toEqual(expectedProducts.map(({ price }) => price));
      expect(Object.fromEntries(products.map(({ name, price }) => [name, price])))
        .toEqual(Object.fromEntries(expectedProducts.map(({ name, price }) => [name, price])));
    });
  });
});