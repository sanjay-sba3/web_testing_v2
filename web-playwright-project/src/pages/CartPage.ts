import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class CartPage extends BasePage {
  get checkoutButton(): Locator { return this.page.getByRole('button', { name: 'Checkout' }); }
}
