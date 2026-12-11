import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

// NOTE: This page object is a placeholder as the product detail page was not snapshotted.
export class ProductDetailPage extends BasePage {
  get quantityInput(): Locator {
    // This is a guess based on the test case.
    return this.page.getByRole('spinbutton', { name: 'Quantity' });
  }

  get addToCartButton(): Locator {
    return this.page.getByRole('button', { name: 'Add to cart' });
  }
}
