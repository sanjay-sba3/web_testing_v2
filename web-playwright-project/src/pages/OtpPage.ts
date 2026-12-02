import { BasePage } from './BasePage.js';
import { requireEnv } from '../support/config.js';

export class OtpPage extends BasePage {
  get digitInputs() {
    return this.page.getByRole('group', { name: 'One-time password' }).getByRole('textbox');
  }

  get submitButton() {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  async enterOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    const inputs = this.digitInputs;
    for (let i = 0; i < Math.min(digits.length, await inputs.count()); i++) {
      await this.fill(inputs.nth(i), digits[i]);
    }
    await this.click(this.submitButton);
  }

  async enterOtpFromEnv(): Promise<void> {
    await this.enterOtp(requireEnv('APP_OTP'));
    await this.page.waitForURL('**/dashboard');
  }
}
