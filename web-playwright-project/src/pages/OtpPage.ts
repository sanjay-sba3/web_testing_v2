import { Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class OtpPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  digit(n: number) { return this.page.getByRole('textbox', { name: `Digit ${n}` }); }
  get submitButton() { return this.page.getByRole('button', { name: 'Submit' }); }

  async submitOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    for (let i = 0; i < digits.length; i++) {
      await this.fill(this.digit(i + 1), digits[i]);
    }
    await this.click(this.submitButton);
  }
}
