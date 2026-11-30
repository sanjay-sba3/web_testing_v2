import { BasePage } from './BasePage.js';

export class OtpPage extends BasePage {
  digitBox(n: number) { return this.page.getByRole('textbox', { name: `Digit ${n}` }); }
  get submitButton() { return this.page.getByRole('button', { name: 'Submit' }); }

  async enterOtp(otp: string): Promise<void> {
    const digits = otp.split('');
    for (let i = 0; i < digits.length; i++) {
      await this.fill(this.digitBox(i + 1), digits[i]);
    }
    await this.click(this.submitButton);
  }
}
