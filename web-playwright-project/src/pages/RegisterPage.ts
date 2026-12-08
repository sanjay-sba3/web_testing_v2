import { BasePage } from './BasePage.js';
import { Locator } from '@playwright/test';

export class RegisterPage extends BasePage {
  get firstName(): Locator {
    return this.page.getByRole('textbox', { name: 'First name' });
  }

  get lastName(): Locator {
    return this.page.getByRole('textbox', { name: 'Last name' });
  }

  get emailAddress(): Locator {
    return this.page.getByRole('textbox', { name: 'Email address' });
  }

  get ageYears(): Locator {
    return this.page.getByRole('spinbutton', { name: 'Age (years)' });
  }

  get genderIdentity(): Locator {
    return this.page.getByRole('combobox', { name: 'Gender identity' });
  }

  get accountPassword(): Locator {
    return this.page.getByRole('textbox', { name: 'Account password' });
  }

  get confirmPassword(): Locator {
    return this.page.getByRole('textbox', { name: 'Confirm password' });
  }

  get termsCheckbox(): Locator {
    return this.page.getByRole('checkbox', { name: 'I accept the terms and conditions' });
  }

  get createAccountButton(): Locator {
    return this.page.getByRole('button', { name: 'Create account' });
  }

  get goToLoginLink(): Locator {
    return this.page.getByRole('link', { name: 'Go to login' });
  }

  async fillFirstName(value: string): Promise<void> {
    await this.fill(this.firstName, value);
  }

  async fillLastName(value: string): Promise<void> {
    await this.fill(this.lastName, value);
  }

  async fillEmail(value: string): Promise<void> {
    await this.fill(this.emailAddress, value);
  }

  async fillAge(value: string): Promise<void> {
    await this.fill(this.ageYears, value);
  }

  async selectGender(option: string): Promise<void> {
    await this.select(this.genderIdentity, option);
  }

  async fillPassword(value: string): Promise<void> {
    await this.fill(this.accountPassword, value);
  }

  async fillConfirmPassword(value: string): Promise<void> {
    await this.fill(this.confirmPassword, value);
  }

  async checkTerms(): Promise<void> {
    await this.check(this.termsCheckbox);
  }

  async clickCreateAccount(): Promise<void> {
    await this.click(this.createAccountButton);
  }
}
