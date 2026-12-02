Feature: Demo Shop Authentication and Purchase Flow

  @dryrun @TS-39 @TC-TC1
  Scenario: Unauthenticated user is redirected to login from a protected page
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-45 @TC-TC1 @TC-TC2
  Scenario: Login fails with incorrect credentials
    Given I open the "http://localhost:3000/login" page
    When I fill "Email" with "test@test.com"
    And I fill "Password" with "wrong-password"
    And I click the "Sign in" button
    Then I should see the text "Invalid email or password"
    And the URL should contain "/login"

  @dryrun @TS-40 @TC-TC1 @TC-TC2 @TC-TC3 @TS-41 @TC-TC5
  Scenario: Successful logout invalidates session
    Given I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Logout" button in the header
    Then the URL should contain "/login"
    And I should see the "Login" link
    When I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"

  # needs-review: This flow involves pages/states not fully captured: product detail, non-empty cart, checkout success.
  # Steps are implemented with best-guess locators and marked as pending.
  @dryrun @needs-review @TS-36 @TC-TC1
  Scenario: E2E purchase flow for a guest signing in during checkout
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart from the shop page
    Then I should see the "Cart, 1 item" link
    When I go to the "Running Sneakers" product page
    And I set the quantity to "2"
    And I click the "Add to cart" button on the product page
    Then I should see the "Cart, 3 items" link
    When I click the "Cart, 3 items" link
    Then the URL should contain "/cart"
    And I should see "Wireless Headphones" in the cart with quantity "1"
    And I should see "Running Sneakers" in the cart with quantity "2"
    And the cart total should be "$279.97"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Cart, 3 items" link
    And I click the "Checkout" button
    Then I should see a success message with the order number and amount "$279.97"
    And I should see the "Cart, 0 items" link
    When I click the "Dashboard" link
    Then I should see my recent order in the dashboard with amount "$279.97" and status "Paid"
