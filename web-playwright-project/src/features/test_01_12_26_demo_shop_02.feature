Feature: Demo Shop Purchase Flow

  # needs-review: The cart page is not captured. Locators are best guesses based on the requirement.
  @dryrun @needs-review @TS-41 @TC-TC1
  Scenario: Guest to authenticated user full purchase flow
    Given I open the "http://localhost:3000/shop" page
    When I add "Wireless Headphones" to the cart
    Then I should see the "Cart, 1 item" link
    When I go to the "Running Sneakers" product page
    And I set the quantity to "2"
    And I click the "Add to cart" button
    Then I should see the "Cart, 3 items" link
    When I click the "Cart, 3 items" link
    Then the URL should contain "/cart"
    And I should see "Wireless Headphones" in the cart with quantity 1
    And I should see "Running Sneakers" in the cart with quantity 2
    And I should see the text "Total: $279.97"
    When I click the "Checkout" button
    Then the URL should contain "/login"
    When I sign in as the environment user
    Then the URL should contain "/dashboard"
    When I click the "Cart, 3 items" link
    And I click the "Checkout" button
    Then I should see a success message for an order of "$279.97"
    And I should see the "Cart, 0 items" link
    When I click the "Dashboard" link
    Then I should see a recent order for "$279.97" with status "Paid"
    When I click the "Logout" button
    Then the URL should contain "/login"
    And I should see the "Login" link
