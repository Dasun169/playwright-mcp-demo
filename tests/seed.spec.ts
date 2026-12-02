import { test, expect } from '../src/fixtures/base';

test.describe('Seed — environment baseline @smoke', () => {
  test('SauceDemo login page loads', async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });
});