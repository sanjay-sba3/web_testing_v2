Feature: User Authentication and Registration Flow

  @dryrun @TS-109 @TC-TC1
  Scenario: Successful E2E user journey: Register, Login, View Profile, Logout
    Given I open the "http://localhost:3000/register" page
    When I register a new user with first name "E2EUser"
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I sign in as the new user
    Then the URL should contain "/otp"
    When I enter the OTP
    Then the URL should contain "/dashboard"
    And I should see the welcome message for the new user
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    And I should see my details on the profile page
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link

  @dryrun @TS-110 @TC-TC1
  Scenario: Verify registration fails with an already registered email
    Given I open the "http://localhost:3000/register" page
    When I attempt to register with an existing email
    Then I should see the text "Email already registered"
    And the URL should contain "/register"

  @dryrun @TS-111 @TC-TC1
  Scenario: Unauthenticated access to dashboard redirects to login
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the text "Email"

  @dryrun @TS-29 @TC-TC1
  Scenario: Unauthenticated access to OTP page redirects to login
    Given I open the "http://localhost:3000/otp" page
    Then the URL should contain "/login"
    And I should see the text "Email"

  @dryrun @TS-112 @TC-TC1
  Scenario Outline: Verify registration is blocked for invalid or missing data
    Given I open the "http://localhost:3000/register" page
    When I fill the registration form with invalid data "<field_to_invalidate>"
    And I click the "Create account" button
    Then the "<invalid_field_label>" field should be invalid

    Examples:
      | field_to_invalidate  | invalid_field_label               |
      | empty_first_name     | First name                        |
      | empty_last_name      | Last name                         |
      | empty_email          | Email address                     |
      | empty_age            | Age (years)                       |
      | empty_password       | Account password                  |
      | password_mismatch    | Confirm password                  |
      | age_below_min        | Age (years)                       |
      | age_above_max        | Age (years)                       |
      | terms_not_accepted   | I accept the terms and conditions |
