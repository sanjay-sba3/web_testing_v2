import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class DashboardPage extends BasePage {
  get recentOrdersTable() {
    // The dashboard snapshot has only one table.
    return this.page.getByRole('table');
  }

  async expectOrderVisible(amount: string, status: string): Promise<void> {
    const orderRow = this.recentOrdersTable.getByRole('row').filter({ hasText: amount }).filter({ hasText: status });
    await expect(orderRow.first()).toBeVisible();
  }
}
