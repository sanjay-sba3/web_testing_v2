import { BasePage } from './BasePage.js';
import { Locator } from '@playwright/test';

export class RegisterPage extends BasePage {
  get firstNameInput(): Locator {
    return this.page.getByRole('textbox', { name: 'First name' });
  }
  get lastNameInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Last name' });
  }
  get emailAddressInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Email address' });
  }
  get ageYearsInput(): Locator {
    return this.page.getByRole('spinbutton', { name: 'Age (years)' });
  }
  get genderIdentitySelect(): Locator {
    return this.page.getByRole('combobox', { name: 'Gender identity' });
  }
  get accountPasswordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Account password' });
  }
  get confirmPasswordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Confirm password' });
  }
  get acceptTermsCheckbox(): Locator {
    return this.page.getByRole('checkbox', { name: 'I accept the terms and conditions' });
  }
  get createAccountButton(): Locator {
    return this.page.getByRole('button', { name: 'Create account' });
  }

  async register(details: {
    firstName: string;
    lastName: string;
    email: string;
    age: string;
    gender: string;
    password: string;
  }): Promise<void> {
    await this.fill(this.firstNameInput, details.firstName);
    await this.fill(this.lastNameInput, details.lastName);
    await this.fill(this.emailAddressInput, details.email);
    await this.fill(this.ageYearsInput, details.age);
    await this.select(this.genderIdentitySelect, details.gender);
    await this.fill(this.accountPasswordInput, details.password);
    await this.fill(this.confirmPasswordInput, details.password);
    await this.check(this.acceptTermsCheckbox);
    await this.click(this.createAccountButton);
  }
}
