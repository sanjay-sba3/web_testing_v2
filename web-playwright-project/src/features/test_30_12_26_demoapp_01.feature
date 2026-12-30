Feature: User Authentication and Management

  @dryrun @TS-195 @TC-TC1
  Scenario: Verify registration is blocked with mismatched passwords
    Given I am on the registration page
    When I fill the registration form with mismatched passwords
    And I click the "Create account" button
    Then the "Confirm password" field should be invalid

  @dryrun @TS-194 @TC-TC1 @TC-TC2 @TC-TC3
  Scenario Outline: Verify unauthenticated user is redirected to login from protected pages
    Given I open the "<pagePath>" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

    Examples:
      | pagePath                      |
      | http://localhost:3000/dashboard |
      | http://localhost:3000/profile   |
      | http://localhost:3000/otp       |

  @dryrun @TS-193 @TC-TC1
  Scenario: Verify success message after successful registration
    Given I am on the registration page
    When I submit a valid registration form
    Then I should see the text "Registration successful"
    And I should see the "Go to login" link

  # needs-review: The requirement expects an "Email already registered" message, but UI discovery for a successful registration (form=dummy) shows a success panel. The duplicate submission (form=dummy-again) was not discovered, so the error message is unconfirmed on the real page.
  @dryrun @TS-192 @TC-TC1 @needs-review
  Scenario: Attempt to register with an existing email address
    Given I am on the registration page
    When I attempt to register with the environment user's email
    Then I should see the text "Email already registered"
    And the URL should not contain "/dashboard"

  @dryrun @TS-191 @TC-TC1
  Scenario: E2E user registration, login, navigation, and logout
    Given I register a new user
    When I log in as the new user
    Then I should be on the dashboard page
    When I navigate to my profile and back
    And I log out
    Then I should see the "Login" link
