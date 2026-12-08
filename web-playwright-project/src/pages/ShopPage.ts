import { BasePage } from './BasePage.js';
import { Locator } from '@playwright/test';

export class ShopPage extends BasePage {
  buttonForProduct(buttonName: string, productName: string): Locator {
    return this.page.getByRole('article').filter({ hasText: productName }).getByRole('button', { name: buttonName });
  }

  productLink(productName: string): Locator {
    return this.page.getByRole('heading', { name: productName }).getByRole('link');
  }
}
