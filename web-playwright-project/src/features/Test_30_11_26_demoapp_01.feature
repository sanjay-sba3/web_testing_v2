Feature: DemoApp User Registration and Authentication

  @dryrun @TS-123 @TC-TC1
  Scenario: Verify registration is blocked for age less than 13
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "12"
    And I select "Prefer not to say" from "Gender identity"
    And I fill "Account password" with "ValidPassword123"
    And I fill "Confirm password" with "ValidPassword123"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Age (years)" field should be invalid

  @dryrun @TS-120 @TC-TC1
  Scenario: Verify error message when registering with a duplicate email
    Given I open the "http://localhost:3000/register" page
    When I register a new user
    Then I should see the text "Registration successful"
    When I open the "http://localhost:3000/register" page
    And I attempt to register with the same user details
    Then I should see the text "Email already registered"

  @dryrun @TS-121 @TC-TC1
  Scenario: Unauthenticated user is redirected from dashboard to login
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the text "Email"

  @dryrun @TS-122 @TC-TC1
  Scenario: Verify registration is blocked with mismatched passwords
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "25"
    And I select "Male" from "Gender identity"
    And I fill "Account password" with "ValidPass123!"
    And I fill "Confirm password" with "DifferentPass456!"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Confirm password" field should be invalid

  @dryrun @TS-122 @TC-TC2
  Scenario: Verify registration is blocked with an empty confirm password field
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "25"
    And I select "Male" from "Gender identity"
    And I fill "Account password" with "ValidPass123!"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Confirm password" field should be invalid

  @dryrun @TS-119 @TC-TC1
  Scenario: E2E - Successful user registration, login, navigation, and logout
    Given I open the "http://localhost:3000/register" page
    When I register a new user
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    And I sign in as the new user
    Then the URL should contain "/otp"
    When I enter the OTP
    Then the URL should contain "/dashboard"
    And I should see the text "Hi,"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link
