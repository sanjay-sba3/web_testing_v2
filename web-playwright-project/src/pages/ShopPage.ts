import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class ShopPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  productContainer(name: string): Locator {
    return this.page.locator('article').filter({ has: this.page.getByRole('heading', { name }) });
  }

  productButton(name: string, buttonText: string): Locator {
    return this.productContainer(name).getByRole('button', { name: buttonText });
  }
}
