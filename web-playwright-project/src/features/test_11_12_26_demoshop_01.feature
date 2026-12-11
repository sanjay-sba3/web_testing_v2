Feature: DemoShop E2E User Journeys

  @dryrun @TS-141 @TC-TC1
  Scenario: Verify unauthenticated user is redirected from Dashboard to Login
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Login" link

  @dryrun @TS-143 @TC-TC1
  Scenario: Verify direct navigation to OTP page without a session token redirects to Login
    Given I open the "http://localhost:3000/otp" page
    Then the URL should contain "/login"
    And I should see the text "Email"

  # needs-review: Cart page with items, quantity, total, and checkout button is not snapshotted.
  # needs-review: Checkout success message/page is not snapshotted.
  @dryrun @needs-review @TS-142 @TC-TC1
  Scenario: Successful Checkout Shows Confirmation, Empties Cart, and Adds Order to Dashboard
    Given I sign in as the environment user
    And I have "Wireless Headphones" with quantity 1 and "Running Sneakers" with quantity 2 in my cart
    When I open the "http://localhost:3000/cart" page
    Then I should see the text "Wireless Headphones"
    And I should see the text "Running Sneakers"
    And I should see the text "Total: $279.97"
    When I click the "Checkout" button
    Then I should see a success message containing "Order" and "$279.97"
    And I should see the text "Your cart is empty."
    When I click the "Dashboard" link
    Then I should see an order for "Test User" with amount "$279.97" and status "Paid" in recent orders

  # needs-review: Cart page with items and checkout button is not snapshotted.
  # needs-review: Checkout success message/page is not snapshotted.
  @dryrun @needs-review @TS-142 @TC-TC2
  Scenario: Dashboard Summary Cards Update After a Successful Checkout
    Given I sign in as the environment user
    When I open the "http://localhost:3000/dashboard" page
    And I record the current order and revenue counts
    And I add "Wireless Headphones" to the cart from the shop page
    And I check out the items in my cart
    And I click the "Dashboard" link
    Then the order count should be increased by 1
    And the revenue should be increased by the price of "Wireless Headphones"

  # needs-review: Cart page with items and checkout button is not snapshotted.
  # needs-review: Checkout success message/page is not snapshotted.
  @dryrun @needs-review @TS-142 @TC-TC3
  Scenario: Cart Remains Empty After Navigating Away and Back
    Given I sign in as the environment user
    And I add "Wireless Headphones" to the cart from the shop page
    When I open the "http://localhost:3000/cart" page
    And I click the "Checkout" button
    Then I should see a success message with order number
    And I should see the text "Your cart is empty."
    When I click the "Shop" link
    And I click the "Cart, 0 items" link
    Then I should see the text "Your cart is empty."

  # needs-review: Product detail page with stock level is not snapshotted.
  # needs-review: Cart page with items and checkout button is not snapshotted.
  # needs-review: Checkout success message/page is not snapshotted.
  @dryrun @needs-review @TS-142 @TC-TC4 @TS-139 @TC-TC5
  Scenario: Stock Level is Reduced After Purchase
    Given I sign in as the environment user
    When I navigate to the "Wireless Headphones" product page
    And I record the current stock level
    And I add the item to the cart from the product page
    And I open the "http://localhost:3000/cart" page
    And I click the "Checkout" button
    Then I should see a success message with order number
    When I navigate to the "Wireless Headphones" product page
    Then the stock level should be reduced by 1

  @dryrun @TS-140 @TC-TC1
  Scenario: Guest checkout redirects to login and preserves cart after sign-in
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart from the shop page
    Then I should see the "Cart, 1 item" link
    When I click the "Cart, 1 item" link
    # needs-review: Cart page with items is not snapshotted.
    Then I should see the text "Wireless Headphones"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I fill "Email" with the value of env "APP_USERNAME"
    And I fill "Password" with the value of env "APP_PASSWORD"
    And I click the "Sign in" button
    Then the URL should contain "/otp"
    When I fill "Digit 1" with the value of env "APP_OTP"
    And I click the "Submit" button
    Then the URL should contain "/dashboard"
    When I open the "http://localhost:3000/cart" page
    # needs-review: Cart page with items is not snapshotted.
    Then I should see the text "Wireless Headphones"
    And I should see the text "Total: $99.99"

  # needs-review: Product detail page with quantity input is not snapshotted.
  # needs-review: Cart page with items is not snapshotted.
  @dryrun @needs-review @TS-140 @TC-TC2
  Scenario: Guest checkout with multiple items preserves entire cart after sign-in
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart from the shop page
    And I navigate to the "Running Sneakers" product page
    And I set the quantity to "2"
    And I add the item to the cart from the product page
    Then I should see the "Cart, 3 items" link
    When I click the "Cart, 3 items" link
    Then I should see the text "Total: $279.97"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I open the "http://localhost:3000/cart" page
    Then I should see the text "Wireless Headphones"
    And I should see the text "Running Sneakers"
    And I should see quantity "2" for "Running Sneakers" in the cart
    And I should see the text "Total: $279.97"

  # needs-review: Product detail page with quantity input is not snapshotted.
  # needs-review: Cart page with items, quantities, and total is not snapshotted.
  # needs-review: Checkout success message/page is not snapshotted.
  @dryrun @needs-review @TS-139 @TC-TC1
  Scenario: E2E Guest Checkout with Login and Order Verification
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart from the shop page
    Then I should see the "Cart, 1 item" link
    When I navigate to the "Running Sneakers" product page
    And I set the quantity to "2"
    And I add the item to the cart from the product page
    Then I should see the "Cart, 3 items" link
    When I click the "Cart, 3 items" link
    Then I should see "Wireless Headphones" with quantity "1" in the cart
    And I should see "Running Sneakers" with quantity "2" in the cart
    And I should see the text "Total: $279.97"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Cart, 3 items" link
    And I click the "Checkout" button
    Then I should see a success message containing "order number" and "$279.97"
    And I should see the text "Your cart is empty."
    When I click the "Dashboard" link
    Then I should see an order for "Test User" with amount "$279.97" and status "Paid" in recent orders
    When I click the "Logout" button
    Then I should see the "Login" link
    When I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"

  # needs-review: Cart page with items and quantity controls (+/-) is not snapshotted.
  @dryrun @needs-review @TS-139 @TC-TC2
  Scenario: Verify Cart Quantity and Total Update Dynamically
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart from the shop page
    Then I should see the "Cart, 1 item" link
    When I open the "http://localhost:3000/cart" page
    Then I should see "Wireless Headphones" with quantity "1" in the cart
    And I should see the text "Total: $99.99"
    When I increase the quantity for "Wireless Headphones"
    Then I should see "Wireless Headphones" with quantity "2" in the cart
    And I should see the "Cart, 2 items" link
    And I should see the text "Total: $199.98"
    When I decrease the quantity for "Wireless Headphones"
    Then I should see "Wireless Headphones" with quantity "1" in the cart
    And I should see the "Cart, 1 item" link
    And I should see the text "Total: $99.99"

  # needs-review: Product detail page with quantity input is not snapshotted.
  # needs-review: Checkout success message/page is not snapshotted.
  @dryrun @needs-review @TS-139 @TC-TC3
  Scenario: Add Product with Specific Quantity from Product Detail Page
    Given I open the "http://localhost:3000/shop" page
    When I navigate to the "Running Sneakers" product page
    Then the URL should contain "/products/"
    When I set the quantity to "2"
    And I add the item to the cart from the product page
    Then I should see a success message containing "Added"
    And I should see the "Cart, 2 items" link
    When I click the "Cart, 2 items" link
    Then I should see "Running Sneakers" with quantity "2" in the cart
    And I should see the text "Total: $149.98"

  @dryrun @TS-139 @TC-TC4
  Scenario: Verify 'Add to cart' Button Feedback on Shop Page
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart from the shop page
    Then I should see the text "Added ✓"
    And I should see the "Cart, 1 item" link
