import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/inventory/CartPage';
import { InventoryPage } from '../pages/inventory/InventoryPage';
import { InventoryProductDetailPage } from '../pages/inventory/InventoryProductDetailPage';
import { LoginPage } from '../pages/auth/LoginPage';

type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  inventoryProductDetailPage: InventoryProductDetailPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  inventoryProductDetailPage: async ({ page }, use) => {
    await use(new InventoryProductDetailPage(page));
  },
});

export { expect };