import { Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class DashboardPage extends BasePage {
  get logoutButton() { return this.page.getByRole('button', { name: 'Logout' }); }
  get dashboardLink() { return this.page.getByRole('link', { name: 'Dashboard' }); }
  get recentOrdersTable() { return this.page.getByRole('table'); }

  constructor(page: Page) {
    super(page);
  }
}
