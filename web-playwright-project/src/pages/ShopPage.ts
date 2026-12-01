import { BasePage } from './BasePage.js';
import { Locator } from '@playwright/test';

export class ShopPage extends BasePage {
  productCard(name: string): Locator {
    return this.page.getByRole('article').filter({ has: this.page.getByRole('heading', { name }) });
  }

  addToCartButton(name: string): Locator {
    return this.productCard(name).getByRole('button', { name: 'Add to cart' });
  }

  async addToCart(name: string): Promise<void> {
    await this.addToCartButton(name).click();
  }
}
