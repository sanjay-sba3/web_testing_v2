import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class DashboardPage extends BasePage {
  get recentOrdersTable(): Locator { return this.page.getByRole('table'); }

  async findOrderInTable(amount: string): Promise<Locator> {
    return this.recentOrdersTable.getByRole('row').filter({ hasText: amount });
  }
}
