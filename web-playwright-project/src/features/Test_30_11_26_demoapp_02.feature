Feature: User Registration and Authentication

  @dryrun @TS-51 @TC-1
  Scenario: E2E - Successful user registration, login, navigation, and logout
    Given I open the "http://localhost:3000/register" page
    When I register a new user with a valid password "S3cure!Password01"
    Then I should see the text "Registration successful"
    And I should see the "Go to login" link
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I sign in as the new user
    Then the URL should contain "/dashboard"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-52 @TC-1
  Scenario: Registration fails with an already registered email
    Given I open the "http://localhost:3000/register" page
    When I attempt to register with an existing email
    Then I should see the text "Email already registered"
    And the URL should contain "/register"

  @dryrun @TS-53 @TC-1
  Scenario Outline: Unauthenticated access to protected pages is redirected to login
    Given I open the "<page>" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

    Examples:
      | page                            |
      | http://localhost:3000/dashboard |
      | http://localhost:3000/profile   |
      | http://localhost:3000/otp       |

  @dryrun @TS-54 @TC-1
  Scenario: Registration is blocked for mismatched passwords
    Given I open the "http://localhost:3000/register" page
    When I fill the registration form with mismatched passwords
    And I click the "Create account" button
    Then the "Confirm password" field should be invalid
    And I should not see the text "Registration successful"

  @dryrun @TS-55 @TC-1
  Scenario Outline: Registration is blocked for invalid age
    Given I open the "http://localhost:3000/register" page
    When I fill the registration form with valid data except for age "<age>"
    And I click the "Create account" button
    Then the "Age (years)" field should be invalid

    Examples:
      | age |
      | 12  |
      | 121 |
      | 0   |

  @dryrun @TS-85 @TC-1
  Scenario: Registration is blocked for a password shorter than 6 characters
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Test"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "25"
    And I select "Male" from "Gender identity"
    And I fill "Account password" with "12345"
    And I fill "Confirm password" with "12345"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Account password" field should be invalid

  @dryrun @TS-88 @TC-1
  Scenario: A signed-in user can navigate between Dashboard and Profile
    Given I sign in as the environment user
    And I open the "http://localhost:3000/dashboard" page
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    And I should see the "← Back to dashboard" link
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"

  @dryrun @TS-77 @TC-1
  Scenario: A signed-in user can log out and cannot access protected pages
    Given I sign in as the environment user
    And I open the "http://localhost:3000/dashboard" page
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link
    When I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
