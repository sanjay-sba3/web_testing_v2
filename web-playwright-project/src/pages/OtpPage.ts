import { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class OtpPage extends BasePage {
  // The OTP page has 6 textboxes for the code.
  get otpBoxes(): Locator { return this.page.getByRole('textbox'); }
  // SESSION discovery: "submit button \"Submit\""
  get submitButton(): Locator { return this.page.getByRole('button', { name: 'Submit' }); }
}
