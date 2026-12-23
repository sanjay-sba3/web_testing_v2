import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world.js';
import { generateValue } from '../support/testDataGenerator.js';
import { requireEnv } from '../support/config.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { OtpPage } from '../pages/OtpPage.js';

type JourneyWorld = CustomWorld & { email?: string; password?: string };

When('I register a new user', async function (this: JourneyWorld) {
  const registerPage = new RegisterPage(this.page);
  this.email = generateValue('email');
  this.password = 'ValidPassword123'; // Must be >= 6 chars

  await registerPage.fill(registerPage.firstName, 'John');
  await registerPage.fill(registerPage.lastName, 'Doe');
  await registerPage.fill(registerPage.emailAddress, this.email);
  await registerPage.fill(registerPage.ageYears, '30');
  await registerPage.select(registerPage.genderIdentity, 'Male');
  await registerPage.fill(registerPage.accountPassword, this.password);
  await registerPage.fill(registerPage.confirmPassword, this.password);
  await registerPage.check(registerPage.acceptTerms);
  await registerPage.click(registerPage.createAccountButton);
});

When('I sign in as the new user with OTP', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('User credentials not found. "I register a new user" must be called first.');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.fill(loginPage.email, this.email);
  await loginPage.fill(loginPage.password, this.password);
  await loginPage.click(loginPage.signInButton);

  await this.page.waitForURL('**/otp');

  const otpPage = new OtpPage(this.page);
  const otp = requireEnv('APP_OTP');
  const otpDigits = otp.split('');
  const boxesLocator = otpPage.otpBoxes;
  const boxCount = await boxesLocator.count();

  if (boxCount < otpDigits.length) {
    throw new Error(`Expected at least ${otpDigits.length} OTP boxes, but found ${boxCount}.`);
  }

  for (let i = 0; i < otpDigits.length; i++) {
    await boxesLocator.nth(i).fill(otpDigits[i]);
  }

  // The submit button might not exist if auto-submit is enabled
  if (await otpPage.submitButton.isVisible()) {
    await otpPage.click(otpPage.submitButton);
  }
});
