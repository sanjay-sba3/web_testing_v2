Feature: User Authentication and Registration

  @dryrun @TS-195 @TC-TC1
  Scenario: Verify registration is blocked with mismatched passwords
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    When I fill "Last name" with "User"
    When I fill "Email address" with "{{random.email}}"
    When I fill "Age (years)" with "25"
    When I select "Male" from "Gender identity"
    When I fill "Account password" with "ValidPass123"
    When I fill "Confirm password" with "MismatchedPass456"
    When I check "I accept the terms and conditions"
    When I click the "Create account" button
    Then the "Confirm password" field should be invalid

  @dryrun @TS-194 @TC-TC1
  Scenario: Verify unauthenticated user is redirected from /dashboard to /login
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the text "test@test.com"

  @dryrun @TS-194 @TC-TC2
  Scenario: Verify unauthenticated user is redirected from /profile to /login
    Given I open the "http://localhost:3000/profile" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-194 @TC-TC3
  Scenario: Verify user without OTP token is redirected from /otp to /login
    Given I open the "http://localhost:3000/otp" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-193 @TC-TC1
  Scenario: Verify success message after registration
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    When I fill "Last name" with "User"
    When I fill "Email address" with "{{random.email}}"
    When I fill "Age (years)" with "25"
    When I select "Prefer not to say" from "Gender identity"
    When I fill "Account password" with "ValidPass123"
    When I fill "Confirm password" with "ValidPass123"
    When I check "I accept the terms and conditions"
    When I click the "Create account" button
    Then I should see the text "Registration successful"
    And I should see the "Go to login" link

  @dryrun @TS-192 @TC-TC1
  Scenario: Attempt to register with an existing email address
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    When I fill "Last name" with "User"
    When I fill "Email address" with the value of env "APP_USERNAME"
    When I fill "Age (years)" with "25"
    When I select "Prefer not to say" from "Gender identity"
    When I fill "Account password" with "ValidPass123!"
    When I fill "Confirm password" with "ValidPass123!"
    When I check "I accept the terms and conditions"
    When I click the "Create account" button
    Then I should see the text "Email already registered"

  @dryrun @TS-191 @TC-TC1
  Scenario: E2E user registration, login, navigation, and logout
    Given I register a new user
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I sign in as the new user
    Then the URL should contain "/otp"
    When I enter the OTP
    Then the URL should contain "/dashboard"
    When I navigate to my profile
    Then the URL should contain "/profile"
    When I navigate back to the dashboard
    Then the URL should contain "/dashboard"
    When I log out
    Then I should see the "Login" link
