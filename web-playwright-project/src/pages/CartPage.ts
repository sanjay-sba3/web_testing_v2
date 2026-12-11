import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

// NOTE: This page object is a placeholder as the cart page with items was not snapshotted.
export class CartPage extends BasePage {
  get checkoutButton(): Locator {
    return this.page.getByRole('button', { name: 'Checkout' });
  }
}
