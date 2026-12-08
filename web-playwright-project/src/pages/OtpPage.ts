import { BasePage } from './BasePage.js';
import { Page, Locator } from '@playwright/test';

export class OtpPage extends BasePage {
  get digitOneInput(): Locator { return this.page.getByRole('textbox', { name: 'Digit 1' }); }
  get submitButton(): Locator { return this.page.getByRole('button', { name: 'Submit' }); }

  async submitOtp(otp: string): Promise<void> {
    await this.fill(this.digitOneInput, otp);
    // Pasting the full code auto-submits, but we click to be certain and handle manual entry cases.
    if (await this.submitButton.isVisible()) {
      await this.click(this.submitButton);
    }
    await this.page.waitForURL('**/dashboard');
  }
}
