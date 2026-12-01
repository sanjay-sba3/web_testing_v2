import { BasePage } from './BasePage.js';

export class RegisterPage extends BasePage {
  get firstName() { return this.page.getByRole('textbox', { name: 'First name' }); }
  get lastName() { return this.page.getByRole('textbox', { name: 'Last name' }); }
  get emailAddress() { return this.page.getByRole('textbox', { name: 'Email address' }); }
  get age() { return this.page.getByRole('spinbutton', { name: 'Age (years)' }); }
  get gender() { return this.page.getByRole('combobox', { name: 'Gender identity' }); }
  get accountPassword() { return this.page.getByRole('textbox', { name: 'Account password' }); }
  get confirmPassword() { return this.page.getByRole('textbox', { name: 'Confirm password' }); }
  get acceptTerms() { return this.page.getByRole('checkbox', { name: 'I accept the terms and conditions' }); }
  get createAccountButton() { return this.page.getByRole('button', { name: 'Create account' }); }

  async register(
    firstName: string,
    lastName: string,
    email: string,
    age: string,
    gender: string,
    password: string
  ): Promise<void> {
    await this.fill(this.firstName, firstName);
    await this.fill(this.lastName, lastName);
    await this.fill(this.emailAddress, email);
    await this.fill(this.age, age);
    await this.select(this.gender, gender);
    await this.fill(this.accountPassword, password);
    await this.fill(this.confirmPassword, password);
    await this.check(this.acceptTerms);
    await this.click(this.createAccountButton);
  }
}
