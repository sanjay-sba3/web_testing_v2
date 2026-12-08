import { BasePage } from './BasePage.js';
import { Locator } from '@playwright/test';

export class DashboardPage extends BasePage {
  get recentOrdersTable(): Locator {
    return this.page.getByRole('table');
  }

  get lastOrderRow(): Locator {
    return this.recentOrdersTable.getByRole('row').last();
  }
}
