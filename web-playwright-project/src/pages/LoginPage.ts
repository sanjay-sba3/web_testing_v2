import { BasePage } from './BasePage.js';
import { Page } from '@playwright/test';
import { requireEnv } from '../support/config.js';
import { OtpPage } from './OtpPage.js';

export class LoginPage extends BasePage {
  get email() { return this.page.getByRole('textbox', { name: 'Email' }); }
  get password() { return this.page.getByRole('textbox', { name: 'Password' }); }
  get signIn() { return this.page.getByRole('button', { name: 'Sign in' }); }

  constructor(page: Page) {
    super(page);
  }

  async login(user: string, pass: string): Promise<void> {
    await this.fill(this.email, user);
    await this.fill(this.password, pass);
    await this.click(this.signIn);
  }

  async loginWithOtp(user: string, pass: string): Promise<void> {
    await this.login(user, pass);
    await this.page.waitForURL('**/otp');
    const otpPage = new OtpPage(this.page);
    await otpPage.enterOtp(requireEnv('APP_OTP'));
    await this.click(otpPage.submit);
  }
}
