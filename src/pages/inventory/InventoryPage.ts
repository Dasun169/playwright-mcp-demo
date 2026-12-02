import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class InventoryPage extends BasePage {
  readonly title = this.page.getByText('Products', { exact: true });
  readonly addToCartButtons = this.page.getByRole('button', { name: 'Add to cart' });

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }
}
