import { BasePage } from './BasePage.js';

export class ProfilePage extends BasePage {
  get backToDashboardLink() { return this.page.getByRole('link', { name: '← Back to dashboard' }); }

  // Locators for verifying user data
  get firstNameValue() { return this.page.locator('dt:text-is("First name") + dd'); }
  get emailValue() { return this.page.locator('dt:text-is("Email") + dd'); }
}
