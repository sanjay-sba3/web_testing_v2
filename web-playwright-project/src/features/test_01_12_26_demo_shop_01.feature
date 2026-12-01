Feature: Demo Shop User Flow

  @dryrun @TS-23 @TC-TC1
  Scenario: Unauthenticated user is redirected from Dashboard to Login page
    Given I open the "http://localhost:3000/dashboard" page
    Then the URL should contain "/login"
    And I should see the "Login" link

  @dryrun @TS-24 @TC-TC1
  Scenario: Login with valid email and incorrect password
    Given I open the "http://localhost:3000/login" page
    When I fill "Email" with the value of env "APP_USERNAME"
    And I fill "Password" with "wrongpassword123"
    And I click the "Sign in" button
    Then I should see the text "Invalid email or password"
    And the URL should contain "/login"

  @dryrun @TS-24 @TC-TC2
  Scenario: Login with non-existent email address
    Given I open the "http://localhost:3000/login" page
    When I fill "Email" with "{{random.email}}"
    And I fill "Password" with "anypassword"
    And I click the "Sign in" button
    Then I should see the text "Invalid email or password"
    And the URL should contain "/login"

  @dryrun @TS-24 @TC-TC3
  Scenario: Login with valid email and empty password
    Given I open the "http://localhost:3000/login" page
    When I fill "Email" with the value of env "APP_USERNAME"
    And I click the "Sign in" button
    Then I should see the text "Please enter a valid email and password"
    And the URL should contain "/login"

  @dryrun @TS-24 @TC-TC4
  Scenario: Login with empty email field
    Given I open the "http://localhost:3000/login" page
    When I fill "Password" with "anypassword"
    And I click the "Sign in" button
    Then I should see the text "Please enter a valid email and password"
    And the URL should contain "/login"

  @dryrun @TS-24 @TC-TC5
  Scenario: Login with both email and password fields empty
    Given I open the "http://localhost:3000/login" page
    When I click the "Sign in" button
    Then I should see the text "Please enter a valid email and password"
    And the URL should contain "/login"

  # needs-review: Assumes backend state where 'Wireless Headphones' stock is 0. 'Sold out' button is not in captures.
  @dryrun @needs-review @TS-25 @TC-TC1
  Scenario: Zero-stock product shows 'Sold out' button on Shop page
    Given I sign in as the environment user
    And I open the "http://localhost:3000/shop" page
    Then I should see a "Sold out" button for "Wireless Headphones"
    And the "Sold out" button for "Wireless Headphones" should be disabled

  # needs-review: Assumes backend state where 'Running Sneakers' stock is 0. Product detail page not fully captured.
  @dryrun @needs-review @TS-25 @TC-TC2
  Scenario: Zero-stock product is not addable from its product detail page
    Given I sign in as the environment user
    And I open the "http://localhost:3000/shop" page
    When I click the "Running Sneakers" product link
    Then the "Add to cart" button should be disabled

  # needs-review: Assumes backend state where 'Wireless Headphones' stock is 1. Product detail page quantity field and cart checkout not captured.
  @dryrun @needs-review @TS-22 @TC-TC1
  Scenario: Checkout fails when requested quantity exceeds available stock
    Given I sign in as the environment user
    And I open the "http://localhost:3000/products/1" page
    When I set the product quantity to "2"
    And I click the "Add to cart" button
    And I open the cart page
    When I click the checkout button
    Then I should see the text "Only 1 left of Wireless Headphones"

  # needs-review: E2E flow involves elements and pages not in captures (e.g., cart with items, checkout button, quantity fields).
  @dryrun @needs-review @TS-21 @TC-TC1
  Scenario: E2E - Signed-out user completes checkout and verifies order
    Given I open the "http://localhost:3000/shop" page
    When I click the "Add to cart" button for "Wireless Headphones"
    And I click the "Running Sneakers" product link
    And I set the product quantity to "2"
    And I click the "Add to cart" button
    And I open the cart page
    Then I should see "Wireless Headphones" with quantity "1" in the cart
    And I should see "Running Sneakers" with quantity "2" in the cart
    When I click the checkout button
    Then the URL should contain "/login"
    When I sign in as the environment user
    And I open the cart page
    And I click the checkout button
    Then I should see the text "Order #"
    And the cart icon should show "0" items
    When I click the "Dashboard" link
    Then the "Recent orders" table should contain the new order
    When I click the "Logout" button
    Then I should see the "Login" link

  # needs-review: Cart page with items and quantity controls not captured.
  @dryrun @needs-review @TS-21 @TC-TC2
  Scenario: Cart quantity and totals update correctly
    Given I open the "http://localhost:3000/shop" page
    When I click the "Add to cart" button for "Wireless Headphones"
    And I open the cart page
    Then I should see "Wireless Headphones" with quantity "1" in the cart
    And the cart icon should show "1" items
    When I increase the quantity for "Wireless Headphones"
    Then I should see "Wireless Headphones" with quantity "2" in the cart
    And the cart icon should show "2" items
    When I decrease the quantity for "Wireless Headphones"
    Then I should see "Wireless Headphones" with quantity "1" in the cart
    And the cart icon should show "1" items

  # needs-review: Cart page with items and checkout button not captured.
  @dryrun @needs-review @TS-21 @TC-TC3
  Scenario: Checkout redirects a signed-out user to login and preserves cart
    Given I open the "http://localhost:3000/shop" page
    When I click the "Add to cart" button for "Wireless Headphones"
    And I open the cart page
    When I click the checkout button
    Then the URL should contain "/login"
    When I sign in as the environment user
    And I open the cart page
    Then I should see "Wireless Headphones" in the cart

  # needs-review: Product detail page not fully captured; 'Added. Go to cart →' message is not in any capture.
  @dryrun @needs-review @TS-21 @TC-TC4
  Scenario: Feedback message after adding an item from product page
    Given I open the "http://localhost:3000/products/3" page
    When I click the "Add to cart" button
    Then I should see the text "Added. Go to cart →"
    And the cart icon should show "1" items

  @dryrun @TS-21 @TC-TC5
  Scenario: Feedback on 'Add to cart' button from shop page
    Given I open the "http://localhost:3000/shop" page
    When I click the "Add to cart" button for "Wireless Headphones"
    Then the button for "Wireless Headphones" should show "Added ✓"
    And the cart icon should show "1" items
