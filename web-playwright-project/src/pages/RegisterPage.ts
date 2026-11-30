import { BasePage } from './BasePage.js';
import { Locator } from '@playwright/test';
import { generateValue } from '../support/testDataGenerator.js';

export class RegisterPage extends BasePage {
  get firstName(): Locator { return this.page.getByRole('textbox', { name: 'First name' }); }
  get lastName(): Locator { return this.page.getByRole('textbox', { name: 'Last name' }); }
  get emailAddress(): Locator { return this.page.getByRole('textbox', { name: 'Email address' }); }
  get ageYears(): Locator { return this.page.getByRole('spinbutton', { name: 'Age (years)' }); }
  get genderIdentity(): Locator { return this.page.getByRole('combobox', { name: 'Gender identity' }); }
  get accountPassword(): Locator { return this.page.getByRole('textbox', { name: 'Account password' }); }
  get confirmPassword(): Locator { return this.page.getByRole('textbox', { name: 'Confirm password' }); }
  get acceptTerms(): Locator { return this.page.getByRole('checkbox', { name: 'I accept the terms and conditions' }); }
  get createAccountButton(): Locator { return this.page.getByRole('button', { name: 'Create account' }); }

  async registerNewUser(email: string, password: string): Promise<void> {
    await this.fill(this.firstName, generateValue('firstName'));
    await this.fill(this.lastName, generateValue('lastName'));
    await this.fill(this.emailAddress, email);
    await this.fill(this.ageYears, '25');
    await this.select(this.genderIdentity, 'Male');
    await this.fill(this.accountPassword, password);
    await this.fill(this.confirmPassword, password);
    await this.check(this.acceptTerms);
    await this.click(this.createAccountButton);
  }
}
