import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class ShopPage extends BasePage {
  getProductCard(productName: string): Locator {
    return this.page.locator('article').filter({ has: this.page.getByRole('heading', { name: productName, exact: true }) });
  }

  async addToCartOnShopPage(productName: string): Promise<void> {
    await this.getProductCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async openProductPage(productName: string): Promise<void> {
    await this.getProductCard(productName).getByRole('heading').getByRole('link', { name: productName }).click();
  }
}
