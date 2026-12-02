import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { InventoryPage } from '../inventory/InventoryPage';

interface LoginCredentials {
  username: string;
  password: string;
}

export class LoginPage extends BasePage {
  readonly usernameInput = this.page.getByRole('textbox', { name: 'Username' });
  readonly passwordInput = this.page.getByRole('textbox', { name: 'Password' });
  readonly loginButton = this.page.getByRole('button', { name: 'Login' });
  readonly errorAlert = this.page.getByRole('alert');

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async loginAs(credentials: LoginCredentials): Promise<InventoryPage> {
    await this.usernameInput.fill(credentials.username);
    await this.passwordInput.fill(credentials.password);
    await this.loginButton.click();

    return new InventoryPage(this.page);
  }
}
