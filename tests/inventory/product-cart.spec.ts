import { test, expect } from '../../src/fixtures/base';
import users from '../data/auth/user.json';
import catalog from '../data/inventory/product-catalog.json';

test.describe('Inventory product cart', () => {
  test('adds a random selection of products and verifies the cart @regression', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    await test.step('Authenticate as the standard user', async () => {
      await loginPage.goto();
      await loginPage.loginAs(users.standard);
    });

    let selectedCount = 0;
    let selectedProducts: typeof catalog.products = [];

    await test.step('Choose a random quantity and distinct products', async () => {
      selectedCount = Math.floor(Math.random() * catalog.products.length) + 1;

      const shuffledProducts = [...catalog.products];
      for (let index = shuffledProducts.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledProducts[index], shuffledProducts[randomIndex]] = [
          shuffledProducts[randomIndex],
          shuffledProducts[index],
        ];
      }

      selectedProducts = shuffledProducts.slice(0, selectedCount);

      expect(selectedCount).toBeGreaterThanOrEqual(1);
      expect(selectedCount).toBeLessThanOrEqual(6);
      expect(selectedProducts).toHaveLength(selectedCount);
      expect(new Set(selectedProducts.map(({ name }) => name)).size)
        .toBe(selectedProducts.length);
    });

    await test.step('Add every selected product to the cart', async () => {
      for (const product of selectedProducts) {
        await inventoryPage.addProductToCart(product.name);
      }
    });

    await test.step('Verify the cart badge count', async () => {
      await expect(inventoryPage.cartBadge).toHaveText(String(selectedCount));
    });

    await test.step('Open the cart and verify selected products', async () => {
      await inventoryPage.openCart();
      await expect(page).toHaveURL(/\/cart\.html$/);
      await expect(cartPage.heading).toBeVisible();

      for (const product of selectedProducts) {
        await expect(cartPage.productNameButton(product.name)).toBeVisible();
      }
    });
  });
});