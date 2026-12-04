import { test, expect } from '../../src/fixtures/base';
import users from '../data/auth/user.json';
import catalog from '../data/inventory/product-catalog.json';

test.describe('Inventory product details', () => {
  for (const product of catalog.products) {
    test(`opens ${product.name} details and matches its inventory values @regression`, async ({
      page,
      loginPage,
      inventoryPage,
      inventoryProductDetailPage,
    }) => {
      await test.step('Authenticate as the standard user', async () => {
        await loginPage.goto();
        await loginPage.loginAs(users.standard);
      });

      let inventoryName = '';
      let inventoryPrice = '';

      await test.step('Capture the selected inventory card values', async () => {
        const selectedProduct = await inventoryPage.readProduct(product.name);
        inventoryName = selectedProduct.name;
        inventoryPrice = `$${selectedProduct.price.toFixed(2)}`;
      });

      await test.step('Open the selected product details', async () => {
        const detailRouteReady = inventoryProductDetailPage.goto();
        await inventoryPage.openProductDetails(inventoryName);
        await detailRouteReady;
      });

      await test.step('Verify the detail page route and product values', async () => {
        await expect(page).toHaveURL(/\/inventory-item\.html(?:\?.*)?$/);
        await expect(inventoryProductDetailPage.productName).toHaveText(inventoryName);
        await expect(inventoryProductDetailPage.productPrice).toHaveText(inventoryPrice);
      });
    });
  }
});