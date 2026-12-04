import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class CartPage extends BasePage {
  readonly heading: Locator;
  readonly productNameButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = this.page.getByText('Your Cart', { exact: true });
    this.productNameButtons = this.page.getByRole('button', { name: /^View details for .+$/ });
  }

  productNameButton(productName: string): Locator {
    return this.page.getByRole('button', { name: `View details for ${productName}`, exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart.html');
  }
}