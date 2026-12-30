import { BasePage } from './BasePage.js';

export class OtpPage extends BasePage {
  digit(n: number) { return this.page.getByRole('textbox', { name: `Digit ${n}` }); }
  get submit() { return this.page.getByRole('button', { name: 'Submit' }); }

  async enterOtp(code: string): Promise<void> {
    const digits = code.split('');
    for (let i = 0; i < digits.length; i++) {
      await this.fill(this.digit(i + 1), digits[i]);
    }
    await this.click(this.submit);
  }
}
