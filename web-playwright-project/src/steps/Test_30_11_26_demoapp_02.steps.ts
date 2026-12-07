import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world.js';
import { config, requireEnv } from '../support/config.js';
import { generateValue } from '../support/testDataGenerator.js';
import { loadTestData } from '../support/testData.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { LoginPage } from '../pages/LoginPage.js';

type JourneyWorld = CustomWorld & { email?: string; password?: string };

const testData = await loadTestData('Test_30_11_26_demoapp_02');

async function fillAndSubmitRegistration(world: CustomWorld, overrides: { [key: string]: string }) {
  const registerPage = new RegisterPage(world.page);
  const data = {
    firstName: generateValue('firstName'),
    lastName: generateValue('lastName'),
    email: generateValue('email'),
    mobile: '555-123-4567',
    age: '25',
    gender: 'Male',
    password: testData.password,
    confirmPassword: testData.password,
    ...overrides,
  };

  await registerPage.register(data);
  await registerPage.click(registerPage.createAccount);
}

Given('I sign in as the environment user', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.open('http://localhost:3000/login');
  await loginPage.loginWithOtp(config.username, config.password);
});

When('I register a new user with valid details', async function (this: JourneyWorld) {
  this.email = generateValue('email');
  this.password = testData.password;
  await fillAndSubmitRegistration(this, { email: this.email, password: this.password, confirmPassword: this.password });
});

When('I log in as the newly registered user', async function (this: JourneyWorld) {
  if (!this.email || !this.password) {
    throw new Error('User credentials not found. Did you register a new user in a previous step?');
  }
  const loginPage = new LoginPage(this.page);
  await loginPage.loginWithOtp(this.email, this.password);
});

When('I attempt to register using the environment user\'s email', async function (this: CustomWorld) {
  await fillAndSubmitRegistration(this, { email: requireEnv('APP_USERNAME') });
});

When('I attempt to register with mismatched passwords', async function (this: CustomWorld) {
  await fillAndSubmitRegistration(this, { confirmPassword: 'a-different-password' });
});

When('I attempt to register with an age of {string}', async function (this: CustomWorld, age: string) {
  await fillAndSubmitRegistration(this, { age });
});
