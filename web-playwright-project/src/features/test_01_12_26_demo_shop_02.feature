Feature: Demo Shop End-to-End User Flows

  @dryrun @TS-41 @TC-TC1
  Scenario: Guest to authenticated user full purchase flow
    # needs-review: No snapshot for home page ('/'). Assuming a 'Shop now' button exists.
    Given I open the "http://localhost:3000/" page
    When I click the "Shop now" button
    Then the URL should contain "/shop"
    When I add "Wireless Headphones" to the cart from the shop page
    Then I should see the "Cart, 1 item" link
    # needs-review: No snapshot for product detail page. Assuming a 'Quantity' spinbutton and 'Add to cart' button.
    When I click the "Running Sneakers" product link
    Then the URL should contain "/products/"
    When I fill "Quantity" with "2"
    When I click the "Add to cart" button
    Then I should see the text "Added"
    And I should see the "Cart, 3 items" link
    When I click the "Cart, 3 items" link
    Then the URL should contain "/cart"
    # needs-review: No snapshot for cart page with items. Assuming specific text formats and button names.
    And I should see the text "Wireless Headphones × 1"
    And I should see the text "Running Sneakers × 2"
    And I should see the text "Total: $279.97"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Cart, 3 items" link
    Then the URL should contain "/cart"
    When I click the "Checkout" button
    # needs-review: No snapshot for order confirmation. Assuming a success message in an alert role.
    Then I should see a success message containing "Order" and "$279.97"
    And I should see the "Cart, 0 items" link
    When I click the "Dashboard" link
    Then the URL should contain "/dashboard"
    And I should see the order for "Test User" with amount "$279.97" and status "Paid"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link
    When I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"

  @dryrun @TS-44 @TC-TC3
  Scenario: Verify cart quantity and total update dynamically
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart from the shop page
    When I click the "Cart, 1 item" link
    Then the URL should contain "/cart"
    # needs-review: No snapshot for cart page with items. Assuming specific text formats and button names.
    And I should see the text "Total: $129.99"
    When I increase the quantity for "Wireless Headphones"
    Then I should see the quantity for "Wireless Headphones" is "2"
    And I should see the text "Total: $259.98"
    And I should see the "Cart, 2 items" link
    When I decrease the quantity for "Wireless Headphones"
    Then I should see the quantity for "Wireless Headphones" is "1"
    And I should see the text "Total: $129.99"
    And I should see the "Cart, 1 item" link

  @dryrun @TS-45 @TC-TC1
  Scenario: Verify login fails with an incorrect password
    Given I open the "http://localhost:3000/login" page
    When I fill "Email" with "test@test.com"
    And I fill "Password" with "{{random.password}}"
    And I click the "Sign in" button
    Then I should see the text "Invalid email or password"
    And the URL should contain "/login"
