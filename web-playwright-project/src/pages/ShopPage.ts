import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class ShopPage extends BasePage {
  addToCartButtonFor(productName: string): Locator {
    return this.page.getByRole('article').filter({ hasText: productName }).getByRole('button', { name: 'Add to cart' });
  }

  productHeadingLink(productName: string): Locator {
    return this.page.getByRole('heading', { name: productName, exact: true }).getByRole('link');
  }
}
