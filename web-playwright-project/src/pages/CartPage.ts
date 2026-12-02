import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // No snapshot for cart page, assuming a generic list structure for items.
  cartItem(productName: string): Locator {
    return this.page.getByRole('listitem').filter({ hasText: productName });
  }

  increaseQuantityButton(productName: string): Locator {
    return this.cartItem(productName).getByRole('button', { name: '+' });
  }

  decreaseQuantityButton(productName: string): Locator {
    return this.cartItem(productName).getByRole('button', { name: '−' });
  }

  quantityInput(productName: string): Locator {
    return this.cartItem(productName).getByRole('spinbutton');
  }

  async increaseQuantity(productName: string): Promise<void> {
    await this.increaseQuantityButton(productName).click();
  }

  async decreaseQuantity(productName: string): Promise<void> {
    await this.decreaseQuantityButton(productName).click();
  }
}
