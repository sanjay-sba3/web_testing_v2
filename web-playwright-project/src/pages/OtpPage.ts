import { BasePage } from './BasePage.js';
import { Page } from '@playwright/test';

export class OtpPage extends BasePage {
  get submit() { return this.page.getByRole('button', { name: 'Submit' }); }

  constructor(page: Page) {
    super(page);
  }

  async enterOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    for (let i = 0; i < digits.length; i++) {
      await this.page.getByRole('textbox', { name: `Digit ${i + 1}` }).fill(digits[i]);
    }
  }
}
