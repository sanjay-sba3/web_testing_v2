import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class ProductDetailPage extends BasePage {
  get quantityInput(): Locator { return this.page.getByLabel('Quantity'); }
  get addToCartButton(): Locator { return this.page.getByRole('button', { name: 'Add to cart' }); }

  async setQuantity(quantity: number): Promise<void> {
    await this.fill(this.quantityInput, String(quantity));
  }

  async addToCart(): Promise<void> {
    await this.click(this.addToCartButton);
  }
}
