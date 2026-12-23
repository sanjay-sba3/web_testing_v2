import { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  get email(): Locator { return this.page.getByRole('textbox', { name: 'Email' }); }
  get password(): Locator { return this.page.getByRole('textbox', { name: 'Password' }); }
  get signInButton(): Locator { return this.page.getByRole('button', { name: 'Sign in' }); }
}
