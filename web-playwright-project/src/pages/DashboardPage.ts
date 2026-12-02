import { BasePage } from './BasePage.js';

export class DashboardPage extends BasePage {
  get recentOrdersTable() {
    // The table itself has no accessible name, so we locate it relative to its heading.
    return this.page.locator('h2:has-text("Recent orders") + table');
  }
}
