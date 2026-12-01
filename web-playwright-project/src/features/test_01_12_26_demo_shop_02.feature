Feature: Demo Shop Authentication and Cart

  @dryrun @TS-39 @TC-TC1
  Scenario: Unauthenticated user is redirected to login from a protected page
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Sign in" button

  @dryrun @TS-40 @TC-TC1
  Scenario: User can successfully log in and log out from dashboard
    Given I sign in as the environment user
    Then the URL should contain "/dashboard"
    And I should see the text "Welcome back, Test"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link

  @dryrun @TS-40 @TC-TC2
  Scenario: Protected dashboard page is inaccessible after logout
    Given I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then the URL should contain "/login"
    When I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Login" link

  @dryrun @TS-40 @TC-TC3
  Scenario: User can successfully log out from a non-dashboard page
    Given I sign in as the environment user
    And I open the "http://localhost:3000/shop" page
    Then I should see the "Logout" button
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link

  @dryrun @TS-36 @TC-TC3
  Scenario: Add item to cart from shop page and verify feedback
    Given I open the "http://localhost:3000/shop" page
    Then I should see the "Cart, 0 items" link
    When I add "Wireless Headphones" to the cart
    Then the "Add to cart" button for "Wireless Headphones" should show "Added ✓"
    And I should see the "Cart, 1 item" link

  @dryrun @TS-37 @TC-TC1
  Scenario: Guest checkout redirects to login
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart
    When I click the "Cart, 1 item" link
    Then the URL should contain "/cart"
    # needs-review: No "Checkout" button on the captured /cart page. Assuming it appears with items.
    When I click the "Checkout" button
    Then the URL should contain "/login"
    And I should see the "Email" textbox

  @dryrun @TS-36 @TC-TC4
  Scenario: Sign in with OTP is required during checkout flow
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart
    When I click the "Cart, 1 item" link
    Then the URL should contain "/cart"
    # needs-review: No "Checkout" button on the captured /cart page. Assuming it appears with items.
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then the URL should contain "/dashboard"
