import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get recentOrdersTable(): Locator {
    // Project memory: table has no accessible name, locate relative to heading.
    return this.page.locator('h2:has-text("Recent orders") + table');
  }

  orderRow(customer: string, amount: string, status: string): Locator {
    // Find a row in the table that contains all three pieces of information.
    return this.recentOrdersTable
      .getByRole('row')
      .filter({ hasText: customer })
      .filter({ hasText: amount })
      .filter({ hasText: status });
  }
}
