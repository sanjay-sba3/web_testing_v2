Feature: E2E User Journey

  @dryrun @TS-109 @TC-TC1
  Scenario: Successful E2E user journey: Register, Login, View Profile, Logout
    Given I open the "http://localhost:3000/register" page
    When I register a new user with valid details
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I sign in as the newly registered user
    Then the URL should contain "/otp"
    When I submit the OTP code
    Then the URL should contain "/dashboard"
    And I should see a personalized welcome message
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link