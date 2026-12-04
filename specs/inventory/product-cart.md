# Inventory Product Cart

## Module Information
- Module: inventory
- Target URL: https://www.saucedemo.com/inventory.html
- Specification Status: APPROVED
- Last Updated: 2026-12-04

## Requirement Summary
Log in as the standard user, randomly choose a quantity from one to six inclusive, then randomly choose that many distinct products from the inventory and add each one using its own Add to cart control. Verify that the cart badge count equals the chosen quantity, open the cart, and verify that every selected product name is present. Do not assert product ordering.

## Application Exploration Findings
- The standard user reaches the inventory dashboard at `/inventory.html` after login.
- Each product card has its own button with the accessible name `Add to cart`. The name is repeated across products, so the control must be associated with the selected product card.
- The cart control is a button. It is named `Cart, empty` when empty and `Cart, <count> items` after products are added; the numeric badge is also exposed as text inside the button.
- Clicking the cart control opens `/cart.html`, headed `Your Cart`.
- Each cart product name is exposed as a button named `View details for <product name>` and as exact product-name text within the row.
- In an exploratory run, four distinct products were added individually: Sauce Labs Backpack, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, and Test.allTheThings() T-Shirt (Red). The badge displayed `4`, and all four names appeared in the cart.

## Preconditions
- The application is available and the standard-user credentials in `tests/data/auth/user.json` are valid.
- The authenticated inventory dashboard displays the six products in `tests/data/inventory/product-catalog.json`.
- The cart is empty at the start of the scenario so the badge count reflects only the products selected in this run.

## Test Scenarios

### Scenario 1.1 — Add a random selection of products and verify the cart
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The standard user is logged in on the inventory dashboard and the cart is empty.
- Required Test Data: `standard` credentials from `auth-user`; the six products from `inventory-product-catalog`.

#### Steps
1. Randomly choose a quantity from 1 through 6 inclusive, then randomly select that many distinct products from the inventory without replacement — expected: the selected quantity is within the allowed range and each selected product is unique.
2. Click the `Add to cart` button belonging to each selected product card once — expected: each selected product is added to the cart.
3. Read the cart badge — expected: its count equals the selected quantity.
4. Click the cart button — expected: navigation to `/cart.html` and display of the cart.
5. Read the cart product names — expected: every selected product name is present.

#### Assertions
- The selected quantity is an integer from 1 to 6 inclusive, and the selected product names are distinct.
- The cart badge count equals the selected quantity.
- Every selected product name exactly matches a product name shown in the cart.
- Do not assert the order of cart products.

## Test Data Requirements
| Data ID | Description | Existing | Required |
|---|---|---|---|
| auth-user | Standard-user username and password in `tests/data/auth/user.json` | Yes | Yes; reuse the `standard` entry |
| inventory-product-catalog | Six product names in `tests/data/inventory/product-catalog.json` | Yes | Yes; reuse as the selection pool without modifying the data file |

## Existing Coverage
- `tests/inventory/product-details.spec.ts` covers inventory product detail navigation and matching names and prices.
- `tests/inventory/product-filter.spec.ts` covers sorting inventory products by name and price.
- Existing inventory coverage does not add products to the cart or verify the cart badge and cart contents.

## New Coverage Proposed
- Scenario 1.1 covers randomized selection of one to six distinct products, adding each through its own product-card control, verifying the badge count, opening the cart, and checking selected product names without order assertions.

## Assumptions and Questions
- “Randomly select a distinct number of products in the inclusive range 1-6” means randomly choose both the quantity and that many products, with selection performed without replacement.
- A clean cart is available for each run; otherwise, pre-existing items would invalidate the badge-count comparison. The test setup must guarantee this precondition without changing the requested product behavior.
- Random selection is intentional, so selected products and quantity may vary between runs.

## Not Covered
- Removing products, checkout, purchase completion, cart persistence across sessions, or product ordering.
- Product detail behavior, sorting behavior, and changes to the inventory catalog.

## Approval History
| Date | Reviewer | Status | Notes |
|---|---|---|---|
| 2026-12-04 | User | DRAFT REQUESTED | Requested a new product-cart draft based on non-destructive staging/demo exploration. |

## Scenario-to-Test Mapping
| Scenario | Test File | Status |
|---|---|---|
| 1.1 | tests/inventory/product-cart.spec.ts | Not created; pending downstream workflow gates |