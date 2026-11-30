import { BasePage } from './BasePage.js';
import { generateValue } from '../support/testDataGenerator.js';

export class RegisterPage extends BasePage {
  get firstName() { return this.page.getByRole('textbox', { name: 'First name' }); }
  get lastName() { return this.page.getByRole('textbox', { name: 'Last name' }); }
  get emailAddress() { return this.page.getByRole('textbox', { name: 'Email address' }); }
  get mobileNumber() { return this.page.getByRole('textbox', { name: 'Mobile number' }); }
  get age() { return this.page.getByRole('spinbutton', { name: 'Age (years)' }); }
  get genderIdentity() { return this.page.getByRole('combobox', { name: 'Gender identity' }); }
  get accountPassword() { return this.page.getByRole('textbox', { name: 'Account password' }); }
  get confirmPassword() { return this.page.getByRole('textbox', { name: 'Confirm password' }); }
  get acceptTerms() { return this.page.getByRole('checkbox', { name: 'I accept the terms and conditions' }); }
  get createAccountButton() { return this.page.getByRole('button', { name: 'Create account' }); }

  async registerNewUser(firstName: string, email: string, pass: string): Promise<void> {
    await this.fill(this.firstName, firstName);
    await this.fill(this.lastName, generateValue('lastName'));
    await this.fill(this.emailAddress, email);
    await this.fill(this.age, '25');
    await this.select(this.genderIdentity, 'Male');
    await this.fill(this.accountPassword, pass);
    await this.fill(this.confirmPassword, pass);
    await this.check(this.acceptTerms);
    await this.click(this.createAccountButton);
  }

  async fillWithInvalidData(fieldToInvalidate: string): Promise<void> {
    const data = {
      firstName: 'ValidFirstName',
      lastName: 'ValidLastName',
      email: generateValue('email'),
      age: '30',
      gender: 'Male',
      password: 'ValidPassword123!',
      confirmPassword: 'ValidPassword123!',
      acceptTerms: true,
    };

    switch (fieldToInvalidate) {
      case 'empty_first_name': data.firstName = ''; break;
      case 'empty_last_name': data.lastName = ''; break;
      case 'empty_email': data.email = ''; break;
      case 'empty_age': data.age = ''; break;
      case 'empty_password': data.password = ''; data.confirmPassword = ''; break;
      case 'password_mismatch': data.confirmPassword = 'MismatchedPassword'; break;
      case 'age_below_min': data.age = '12'; break;
      case 'age_above_max': data.age = '121'; break;
      case 'terms_not_accepted': data.acceptTerms = false; break;
      default: throw new Error(`Unknown invalid field case: ${fieldToInvalidate}`);
    }

    if (data.firstName) await this.fill(this.firstName, data.firstName);
    if (data.lastName) await this.fill(this.lastName, data.lastName);
    if (data.email) await this.fill(this.emailAddress, data.email);
    if (data.age) await this.fill(this.age, data.age);
    await this.select(this.genderIdentity, data.gender);
    if (data.password) await this.fill(this.accountPassword, data.password);
    if (data.confirmPassword) await this.fill(this.confirmPassword, data.confirmPassword);
    if (data.acceptTerms) await this.check(this.acceptTerms);
  }
}
