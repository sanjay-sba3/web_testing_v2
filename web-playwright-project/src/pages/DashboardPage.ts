import { BasePage } from './BasePage.js';
import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage extends BasePage {
  get logoutButton(): Locator {
    return this.page.getByRole('button', { name: 'Logout' });
  }

  get recentOrdersTable(): Locator {
    return this.page.getByRole('table');
  }

  get ordersCardValue(): Locator {
    return this.page.locator('p:text-is("Orders") + h3');
  }

  get revenueCardValue(): Locator {
    return this.page.locator('p:text-is("Revenue") + h3');
  }

  async getOrdersCount(): Promise<number> {
    const text = await this.ordersCardValue.textContent();
    return parseInt(text || '0', 10);
  }

  async getRevenueValue(): Promise<number> {
    const text = await this.revenueCardValue.textContent();
    return parseFloat(text?.replace(/[$,]/g, '') || '0');
  }

  async verifyOrderExists(customer: string, amount: string, status: string): Promise<void> {
    const row = this.recentOrdersTable.getByRole('row').filter({ hasText: customer }).filter({ hasText: amount }).filter({ hasText: status });
    await expect(row).toBeVisible();
  }
}
