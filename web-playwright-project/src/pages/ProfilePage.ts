import { BasePage } from './BasePage.js';
import { Page } from '@playwright/test';

export class ProfilePage extends BasePage {
  get backToDashboardLink() { return this.page.getByRole('link', { name: '← Back to dashboard' }); }

  constructor(page: Page) {
    super(page);
  }
}
