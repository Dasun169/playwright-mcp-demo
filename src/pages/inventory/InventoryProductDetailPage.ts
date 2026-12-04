import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class InventoryProductDetailPage extends BasePage {
  readonly productName = this.page.getByText(/^(Sauce Labs .+|Test\.allTheThings\(\) T-Shirt \(Red\))$/);
  readonly productPrice = this.page.getByText(/^\$\d+\.\d{2}$/);
  readonly backToProductsButton = this.page.getByRole('button', { name: 'Back to products' });

  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.waitForURL(/\/inventory-item\.html(?:\?.*)?$/);
    await this.backToProductsButton.waitFor({ state: 'visible' });
  }
}