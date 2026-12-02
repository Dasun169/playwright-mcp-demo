import { test as base, expect } from '@playwright/test';
import { InventoryPage } from '../pages/inventory/InventoryPage';
import { LoginPage } from '../pages/auth/LoginPage';

type PageFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});

export { expect };