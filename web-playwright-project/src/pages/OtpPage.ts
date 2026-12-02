import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class OtpPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get digitInputs(): Locator {
    return this.page.getByRole('group', { name: 'One-time password' }).getByRole('textbox');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  async submitOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    const inputs = this.digitInputs;
    for (let i = 0; i < digits.length; i++) {
      await inputs.nth(i).fill(digits[i]);
    }
    await this.click(this.submitButton);
    await this.page.waitForURL('**/dashboard');
  }
}
