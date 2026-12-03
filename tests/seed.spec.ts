import { test, expect } from '@playwright/test';

test('seed', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  // Login if needed to reach inventory
  await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(/inventory\.html$/);
  // Verify inventory page is ready
  await expect(page.getByText('Products')).toBeVisible();
});