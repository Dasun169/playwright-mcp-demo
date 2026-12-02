import { test, expect } from '../../src/fixtures/base';
import users from '../data/auth/users.json';

test.describe('SauceDemo login', () => {
  test('standard_user successfully logs in @smoke @critical', async ({ page, loginPage, inventoryPage }) => {
    await test.step('Open the login page', async () => {
      await loginPage.goto();
    });

    await test.step('Log in with the standard user', async () => {
      await loginPage.loginAs(users.standard);
    });

    await test.step('Verify the inventory page', async () => {
      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(inventoryPage.title).toBeVisible();
      await expect(inventoryPage.addToCartButtons).toHaveCount(6);
    });
  });

  test('locked_out_user shows the locked error @critical @regression', async ({ page, loginPage }) => {
    await test.step('Open the login page', async () => {
      await loginPage.goto();
    });

    await test.step('Submit the locked user credentials', async () => {
      await loginPage.loginAs(users.locked);
    });

    await test.step('Verify the locked-out error', async () => {
      await expect(loginPage.errorAlert).toBeVisible();
      await expect(loginPage.errorAlert).toHaveText('Epic sadface: Sorry, this user has been locked out.');
      await expect(page).not.toHaveURL(/\/inventory\.html$/);
    });
  });
});
