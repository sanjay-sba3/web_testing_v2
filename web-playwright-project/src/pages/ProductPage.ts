import { Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

// NOTE: This page was not captured with a valid product. Locators for quantity, etc., are not available.
export class ProductPage extends BasePage {
  get addToCartButton() { return this.page.getByRole('button', { name: 'Add to cart' }); }

  constructor(page: Page) {
    super(page);
  }
}
