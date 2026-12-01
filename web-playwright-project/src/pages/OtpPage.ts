import { Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class OtpPage extends BasePage {
  get digitInputs() { return this.page.getByRole('textbox', { name: /Digit \d/ }); }
  get submitButton() { return this.page.getByRole('button', { name: 'Submit' }); }

  constructor(page: Page) {
    super(page);
  }

  async enterOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    for (let i = 0; i < digits.length; i++) {
      await this.digitInputs.nth(i).fill(digits[i]);
    }
    await this.click(this.submitButton);
  }
}
