import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class OtpPage extends BasePage {
  get digit1Input(): Locator {
    return this.page.getByRole('textbox', { name: 'Digit 1' });
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  async enterOtpAndSubmit(otp: string): Promise<void> {
    // Pasting into the first box fills the others
    await this.fill(this.digit1Input, otp);
    // Auto-submit is inconsistent in project memory, so click explicitly
    await this.click(this.submitButton);
  }
}
