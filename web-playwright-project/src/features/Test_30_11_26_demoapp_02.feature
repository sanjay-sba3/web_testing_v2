Feature: User Authentication and Profile Management

  Background:
    Given I open the "http://localhost:3000/register" page

  @dryrun @TS-51 @TC-TC1
  Scenario: Successful end-to-end user journey: Register, Login, OTP, Navigate, Logout
    When I register a new user with valid details
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I log in as the newly registered user
    Then the URL should contain "/dashboard"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  # needs-review: UI discovery for duplicate registration is missing; asserting "Email already registered" based on requirement.
  @dryrun @needs-review @TS-52 @TC-TC1
  Scenario: Verify registration fails when using an already registered email
    When I attempt to register using the environment user's email
    Then I should see the text "Email already registered"
    And the URL should contain "/register"

  @dryrun @TS-54 @TC-TC1
  Scenario: Verify registration fails with mismatched passwords
    When I attempt to register with mismatched passwords
    Then the "Confirm password" field should be invalid
    And I should not see the text "Registration successful"

  @dryrun @TS-55 @TC-TC1 @TC-TC2 @TC-TC3 @TC-TC4
  Scenario Outline: Verify registration is blocked for invalid age values
    When I attempt to register with an age of "<age>"
    Then the "Age (years)" field should be invalid
    And I should not see the text "Registration successful"

    Examples:
      | age   | description        |
      | 12    | Below minimum      |
      | 121   | Above maximum      |
      | 0     | Zero               |
      |       | Empty              |

  @dryrun @TS-53 @TC-TC1
  Scenario: Verify unauthenticated user is redirected from dashboard to login page
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-12 @TC-TC1
  Scenario: Verify navigation from Dashboard to Profile and back
    Given I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"