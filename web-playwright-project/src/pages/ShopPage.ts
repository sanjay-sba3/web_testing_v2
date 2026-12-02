import { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class ShopPage extends BasePage {
  private getProductCard(name: string): Locator {
    return this.page.getByRole('article').filter({ has: this.page.getByRole('heading', { name }) });
  }

  getProductLinkInHeading(name: string): Locator {
    return this.getProductCard(name).getByRole('heading', { name }).getByRole('link');
  }

  getAddToCartButtonForProduct(name: string): Locator {
    return this.getProductCard(name).getByRole('button', { name: 'Add to cart' });
  }
}
