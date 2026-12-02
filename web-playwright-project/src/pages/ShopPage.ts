import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class ShopPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  productCard(productName: string): Locator {
    return this.page.getByRole('article').filter({ hasText: productName });
  }

  addToCartButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Add to cart' });
  }

  productHeadingLink(productName: string): Locator {
    // Per project memory, click the link inside the heading to be specific
    return this.page.getByRole('heading', { name: productName }).getByRole('link');
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.addToCartButton(productName).click();
  }
}
