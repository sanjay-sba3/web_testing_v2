import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class ProductDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // No snapshot available, assuming a spinbutton for quantity.
  get quantityInput(): Locator {
    return this.page.getByRole('spinbutton', { name: 'Quantity' });
  }

  get addToCartButton(): Locator {
    return this.page.getByRole('button', { name: 'Add to cart' });
  }
}
