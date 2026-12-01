import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class OtpPage extends BasePage {
  get submitButton() {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  async submitOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    for (let i = 0; i < digits.length; i++) {
      await this.page.getByRole('textbox', { name: `Digit ${i + 1}` }).fill(digits[i]);
    }
    await this.click(this.submitButton);
    await this.page.waitForURL('**/dashboard');
  }
}
