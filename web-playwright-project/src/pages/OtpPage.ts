import { BasePage } from './BasePage.js';

export class OtpPage extends BasePage {
  // Based on session discovery: '6 one-digit boxes (first box "Digit 1")'
  // and project memory: 'pasting a code into the first input box automatically spreads the digits'
  get firstOtpBox() {
    return this.page.getByRole('textbox', { name: 'Digit 1' });
  }

  // Based on session discovery: 'submit button "Submit"'
  get submitButton() {
    return this.page.getByRole('button', { name: 'Submit' });
  }

  async enterOtp(otp: string): Promise<void> {
    // Per project memory, pasting into the first box is sufficient.
    await this.fill(this.firstOtpBox, otp);

    // The form may auto-submit, but we click the button if it's visible for robustness.
    if (await this.submitButton.isVisible()) {
      await this.click(this.submitButton);
    }
  }
}
