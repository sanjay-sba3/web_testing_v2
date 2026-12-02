import { BasePage } from './BasePage.js';

// NOTE: Locators are based on the product detail page snapshot from the failed run.
export class ProductDetailPage extends BasePage {
  get quantityInput() {
    return this.page.getByRole('spinbutton', { name: 'Quantity' });
  }

  async setQuantity(quantity: string): Promise<void> {
    await this.fill(this.quantityInput, quantity);
  }
}
