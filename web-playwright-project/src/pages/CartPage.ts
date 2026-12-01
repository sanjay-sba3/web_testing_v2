import { Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

// NOTE: This page was captured empty. Locators for items, quantities, and checkout are not available.
export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
}
