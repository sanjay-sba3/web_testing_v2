Feature: User Registration and Authentication

  @dryrun @TS-148 @TC-TC1
  Scenario: Register with a password shorter than 6 characters
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "25"
    And I select "Prefer not to say" from "Gender identity"
    And I fill "Account password" with "pass"
    And I fill "Confirm password" with "pass"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Account password" field should be invalid

  @dryrun @TS-145 @TC-TC1
  Scenario: Register with an existing email address
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "John"
    And I fill "Last name" with "Doe"
    And I fill "Email address" with "test@test.com"
    And I fill "Age (years)" with "35"
    And I select "Male" from "Gender identity"
    And I fill "Account password" with "password123"
    And I fill "Confirm password" with "password123"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then I should see the text "Email already registered"

  @dryrun @TS-147 @TC-TC1
  Scenario: Register with mismatched passwords
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "25"
    And I select "Prefer not to say" from "Gender identity"
    And I fill "Account password" with "ValidPass123"
    And I fill "Confirm password" with "DifferentPass456"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Confirm password" field should be invalid

  @dryrun @TS-147 @TC-TC2
  Scenario: Register with case-sensitive password mismatch
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Case"
    And I fill "Last name" with "Sensitive"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "30"
    And I select "Female" from "Gender identity"
    And I fill "Account password" with "Password123"
    And I fill "Confirm password" with "password123"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Confirm password" field should be invalid

  @dryrun @TS-146 @TC-TC1
  Scenario: Verify unauthenticated user is redirected from /dashboard to /login
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-146 @TC-TC2
  Scenario: Verify unauthenticated user is redirected from /profile to /login
    Given I open the "http://localhost:3000/profile" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-146 @TC-TC3
  Scenario: Verify user without OTP token is redirected from /otp to /login
    Given I open the "http://localhost:3000/otp" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-144 @TC-TC1
  Scenario: E2E User Registration, Login, Navigation, and Logout
    Given I open the "http://localhost:3000/register" page
    When I register a new user
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I sign in as the new user with OTP
    Then the URL should contain "/dashboard"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then I should see the "Login" link
    And the URL should contain "/login"