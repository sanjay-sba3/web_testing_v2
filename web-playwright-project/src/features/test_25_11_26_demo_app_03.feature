Feature: Demo App E2E User Journey

  Background:
    Given I open the "http://localhost:3000/register" page

  @dryrun @TS-109 @TC-TC1
  Scenario: Successful E2E user journey: Register, Login, View Profile, Logout
    When I register a new user
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I log in as the new user
    Then the URL should contain "/dashboard"
    When I navigate to the profile page
    Then the URL should contain "/profile"
    When I navigate back to the dashboard
    Then the URL should contain "/dashboard"
    When I log out
    Then the URL should contain "/login"
    And I should see the "Login" link