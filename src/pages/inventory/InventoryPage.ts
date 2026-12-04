import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

type InventorySortOption =
  | 'Name (A to Z)'
  | 'Name (Z to A)'
  | 'Price (low to high)'
  | 'Price (high to low)';

export class InventoryPage extends BasePage {
  readonly title = this.page.getByText('Products', { exact: true });
  readonly addToCartButtons = this.page.getByRole('button', { name: 'Add to cart' });
  readonly sortDropdown = this.page.getByRole('combobox', { name: 'Sort products' });
  readonly productCards = this.page.locator('.inventory_item');
  readonly cartBadge: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartButton = this.page.getByRole('button', { name: /^Cart,/ });
    this.cartBadge = this.cartButton.getByText(/^\d+$/);
  }

  async addProductToCart(productName: string): Promise<void> {
    const productCard = this.productCards.filter({ hasText: productName });
    await productCard.getByRole('button', { name: 'Add to cart', exact: true }).click();
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  async selectSort(option: InventorySortOption): Promise<void> {
    await this.sortDropdown.selectOption({ label: option });
  }

  async readProduct(productName: string): Promise<{ name: string; price: number }> {
    const card = this.productCards.filter({ hasText: productName });
    const name = (await card.getByText(productName, { exact: true }).innerText()).trim();
    const displayedPrice = (await card.getByText(/^\$\d+\.\d{2}$/).innerText()).trim();

    return { name, price: Number(displayedPrice.slice(1)) };
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.page
      .getByRole('button', { name: `View details for ${productName}`, exact: true })
      .filter({ hasText: productName })
      .click();
  }

  async readVisibleProducts(): Promise<Array<{ name: string; price: number }>> {
    const visibleCards = await this.productCards.filter({ visible: true }).all();

    return Promise.all(visibleCards.map(async card => {
      const name = (await card.getByText(/^(Sauce Labs .+|Test\.allTheThings\(\) T-Shirt \(Red\))$/).innerText()).trim();
      const displayedPrice = (await card.getByText(/^\$\d+\.\d{2}$/).innerText()).trim();

      return { name, price: Number(displayedPrice.slice(1)) };
    }));
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }
}
