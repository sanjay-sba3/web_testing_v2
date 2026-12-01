Feature: DemoApp User Flows

  Background:
    Given I open the "http://localhost:3000/" page

  @dryrun @TS-10 @TC-TC1
  Scenario: Verify registration fails with a duplicate email address
    Given I open the "http://localhost:3000/register" page
    When I perform a registration with the environment user's email
    Then I should see the text "Email already registered"

  @dryrun @TS-11 @TC-TC1
  Scenario: Verify redirect to login page when accessing dashboard URL while not logged in
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-13 @TC-TC1 @TC-TC2
  Scenario Outline: Verify registration is blocked for age outside the boundaries
    Given I open the "http://localhost:3000/register" page
    When I attempt to register with age "<age>"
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
    Given I register a new user and land on the success page
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I sign in as the new user
    Then the URL should contain "/dashboard"
    When I navigate from dashboard to profile and back
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then I should see the "Sign in" button
    And the URL should contain "/login"
