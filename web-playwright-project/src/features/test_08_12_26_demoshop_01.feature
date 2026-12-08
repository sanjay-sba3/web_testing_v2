Feature: DemoShop User Journeys

  @dryrun @TS-91 @TC-TC1
  Scenario: E2E journey from guest to placing an order
    Given I open the "http://localhost:3000/shop" page
    When I click the "Add to cart" button for "Wireless Headphones"
    Then I should see the "Cart, 1 item" link
    When I click the "Running Sneakers" product link
    # needs-review: No quantity field on product page snapshot. Assuming a textbox/spinbutton labelled 'quantity'.
    And I fill "quantity" with "2"
    And I click the "Add to cart" button
    Then I should see the "Cart, 3 items" link
    When I click the "Cart, 3 items" link
    Then the URL should contain "/cart"
    And I should see the text "Wireless Headphones"
    And I should see the text "Running Sneakers"
    And I should see the text "$279.97"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Cart, 3 items" link
    Then the URL should contain "/cart"
    When I click the "Checkout" button
    # needs-review: The exact success message text after checkout is not specified. Assuming a role=alert with 'order' and the total.
    Then I should see a confirmation for an order with total "$279.97"
    And I should see the text "Your cart is empty."
    When I click the "Dashboard" link
    Then I should see the new order in the recent orders list with amount "$279.97"

  @dryrun @TS-96 @TC-TC1
  Scenario: Logout and access control for protected pages
    Given I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link
    When I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"

  @dryrun @TS-101 @TC-TC1
  Scenario: Paste full OTP code and submit
    Given I open the "http://localhost:3000/login" page
    When I fill "Email" with the value of env "APP_USERNAME"
    And I fill "Password" with the value of env "APP_PASSWORD"
    And I click the "Sign in" button
    Then the URL should contain "/otp"
    When I paste the environment OTP into the first OTP input box and submit
    Then the URL should contain "/dashboard"
    And I should see the text "Recent orders"
  @dryrun @needs-review @TS-104 @TC-TC3
  Scenario: Verify Caps Lock hint is displayed on the login page
    Given I open the "http://localhost:3000/login" page
    Then I should not see the text "Caps Lock is on"
    When I press the "CapsLock" key
    And I click the "Password" textbox
    Then I should see the text "Caps Lock is on"

  @dryrun @TS-102 @TC-TC1
  Scenario: Verify 'Add to cart' button feedback
    Given I open the "http://localhost:3000/shop" page
    Then I should see the "Cart, 0 items" link
    When I click the "Add to cart" button for "Wireless Headphones"
    Then I should see the text "Added ✓"
    And I should see the "Cart, 1 item" link
