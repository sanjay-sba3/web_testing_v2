Feature: User Registration and Application Flow

  @dryrun @TS-10 @TC-TC1
  Scenario: Verify registration fails with a duplicate email address
    # needs-review: The requirement states an "Email already registered" message, but UI discovery for a duplicate submission is not available to confirm the exact text.
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    When I fill "Last name" with "User"
    When I fill "Email address" with the value of env "APP_USERNAME"
    When I fill "Age (years)" with "30"
    When I select "Male" from "Gender identity"
    When I fill "Account password" with "ValidPass123!"
    When I fill "Confirm password" with "ValidPass123!"
    When I check "I accept the terms and conditions"
    When I click the "Create account" button
    Then I should see the text "Email already registered"

  @dryrun @TS-11 @TC-TC1
  Scenario: Verify redirect to login page when accessing dashboard URL while not logged in
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    Then I should see the "Sign in" button

  @dryrun @TS-13 @TC-TC1 @TC-TC2
  Scenario Outline: Verify registration is blocked for age outside the boundaries
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Boundary"
    When I fill "Last name" with "Test"
    When I fill "Email address" with "{{random.email}}"
    When I fill "Age (years)" with "<age>"
    When I select "Female" from "Gender identity"
    When I fill "Account password" with "ValidPass123!"
    When I fill "Confirm password" with "ValidPass123!"
    When I check "I accept the terms and conditions"
    When I click the "Create account" button
    Then the "Age (years)" field should be invalid

    Examples:
      | age |
      | 12  |
      | 121 |

  @dryrun @TS-12 @TC-TC1
  Scenario: Verify navigation from Dashboard to Profile and back
    Given I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"

  @dryrun @TS-9 @TC-TC1
  Scenario: E2E: Successful user registration, login, and logout
    Given I register a new user
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    When I sign in as the new user with OTP
    Then the URL should contain "/dashboard"
    When I navigate from dashboard to profile and back
    Then the URL should contain "/dashboard"
    When I logout from the application
    Then I should see the "Login" link
