Feature: DemoShop End-to-End User Journey

  As a user, I want to browse products, manage my cart, and complete a purchase, ensuring a seamless experience from guest to logged-in state.

  @dryrun @TS-107 @TC-TC1
  Scenario: E2E Guest to Logged-in Purchase, Verification, and Logout
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart
    Then I should see the "Cart, 1 item" link
    When I add 2 "Running Sneakers" to the cart via the product page
    Then I should see the "Cart, 3 items" link
    When I click the "Cart, 3 items" link
    Then the URL should contain "/cart"
    And I should see the text "Wireless Headphones"
    And I should see the text "Running Sneakers"
    And I should see the text "$279.97"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then I am on the dashboard page
    When I click the cart link in the header
    Then the URL should contain "/cart"
    And I should see the text "Wireless Headphones"
    And I should see the text "Running Sneakers"
    And I should see the text "$279.97"
    When I click the "Checkout" button
    Then I should see an order confirmation for "$279.97"
    And I should see the text "Your cart is empty"
    When I click the "Dashboard" link
    Then I should see the new order for "$279.97" in recent orders
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link
    When I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"