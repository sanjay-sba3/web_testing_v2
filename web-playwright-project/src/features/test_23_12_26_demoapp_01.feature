Feature: User Authentication and Profile Management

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
    # needs-review: The exact error message 'Email already registered' is from requirements, not observed in UI discovery.
    Then I should see the text "Email already registered"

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
  Scenario: Verify user without OTP token is redirected from /opt to /login
    Given I open the "http://localhost:3000/opt" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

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

  @dryrun @TS-144 @TC-TC1
  Scenario: E2E User Registration, Login, Navigation, and Logout
    Given I open the "http://localhost:3000/register" page
    When I register a new user for the E2E test
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    Then the URL should contain "/login"
    When I log in as the new user
    Then the URL should contain "/otp"
    When I complete the OTP verification
    Then the URL should contain "/dashboard"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then I should see the "Login" link

  @dryrun @TS-153 @TC-TC1
  Scenario: Navigate from Profile to Dashboard via 'Back to Dashboard' link
    When I sign in as the environment user
    Given I open the "http://localhost:3000/profile" page
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    And I should see the text "Recent orders"

  @dryrun @TS-152 @TC-TC1
  Scenario: Verify success message and 'Go to Login' button after successful registration
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "{{random.firstName}}"
    And I fill "Last name" with "{{random.lastName}}"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "25"
    And I select "Male" from "Gender identity"
    And I fill "Account password" with "ValidPass123"
    And I fill "Confirm password" with "ValidPass123"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then I should see the text "Registration successful"
    And I should see the "Go to login" link

  @dryrun @TS-150 @TC-TC1
  Scenario: Verify registration fails with an already registered email
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Jane"
    And I fill "Last name" with "Doe"
    And I fill "Email address" with "test@test.com"
    And I fill "Age (years)" with "35"
    And I select "Female" from "Gender identity"
    And I fill "Account password" with "aValidP@ssw0rd"
    And I fill "Confirm password" with "aValidP@ssw0rd"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    # needs-review: The exact error message 'Email already registered' is from requirements, not observed in UI discovery.
    Then I should see the text "Email already registered"

  @dryrun @TS-151 @TC-TC1
  Scenario: Verify unauthenticated access to /dashboard redirects to /login
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"

  @dryrun @TS-151 @TC-TC2
  Scenario: Verify unauthenticated access to /profile redirects to /login
    Given I open the "http://localhost:3000/profile" page
    Then the URL should contain "/login"

  @dryrun @TS-151 @TC-TC3
  Scenario: Verify unauthenticated access to /otp page redirects to /login
    Given I open the "http://localhost:3000/opt" page
    Then the URL should contain "/login"

  @dryrun @TS-149 @TC-TC1
  Scenario: Successful E2E user journey: Register, Login, Navigate, Logout
    Given I open the "http://localhost:3000/register" page
    When I register a new user for the E2E test
    Then I should see the text "Registration successful"
    When I click the "Go to login" link
    And I log in as the new user
    Then the URL should contain "/otp"
    When I complete the OTP verification
    Then the URL should contain "/dashboard"
    When I click the "View profile →" link
    Then the URL should contain "/profile"
    When I click the "← Back to dashboard" link
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then I should see the "Login" link

  @dryrun @TS-149 @TC-TC2
  Scenario: Registration fails with password less than 6 characters
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Short"
    And I fill "Last name" with "Pass"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "25"
    And I select "Prefer not to say" from "Gender identity"
    And I fill "Account password" with "p1234"
    And I fill "Confirm password" with "p1234"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Account password" field should be invalid

  @dryrun @TS-149 @TC-TC3
  Scenario: Registration fails with age below the minimum boundary
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Young"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "12"
    And I select "Prefer not to say" from "Gender identity"
    And I fill "Account password" with "Password12345"
    And I fill "Confirm password" with "Password12345"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Age (years)" field should be invalid

  @dryrun @TS-149 @TC-TC4
  Scenario: Registration fails with mismatched passwords
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Mismatch"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Age (years)" with "33"
    And I select "Prefer not to say" from "Gender identity"
    And I fill "Account password" with "Password12345"
    And I fill "Confirm password" with "Password54321"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then the "Confirm password" field should be invalid

  @dryrun @TS-149 @TC-TC5
  Scenario: Successful registration including optional mobile number
    Given I open the "http://localhost:3000/register" page
    When I fill "First name" with "Mobile"
    And I fill "Last name" with "User"
    And I fill "Email address" with "{{random.email}}"
    And I fill "Mobile number" with "+1 555-123-4567"
    And I fill "Age (years)" with "40"
    And I select "Prefer not to say" from "Gender identity"
    And I fill "Account password" with "Password12345"
    And I fill "Confirm password" with "Password12345"
    And I check "I accept the terms and conditions"
    And I click the "Create account" button
    Then I should see the text "Registration successful"
