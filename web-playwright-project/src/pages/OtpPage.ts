import { BasePage } from './BasePage.js';

export class OtpPage extends BasePage {
  get digitInputs() {
    return this.page.getByRole('group', { name: 'One-time password' }).getByRole('textbox');
  }

  get submitButton() {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  async enterOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    if (digits.length !== 6) {
      throw new Error('OTP must be 6 digits');
    }
    for (let i = 0; i < digits.length; i++) {
      await this.digitInputs.nth(i).fill(digits[i]);
    }
    await this.click(this.submitButton);
  }
}
