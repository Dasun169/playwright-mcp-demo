# Inventory Product Filter

## Module Information
- Module: inventory
- Target URL: https://www.saucedemo.com/inventory.html
- Specification Status: APPROVED
- Last Updated: 2026-12-03

## Requirement Summary
Verify all four options in the inventory product sorting dropdown. For name sorts, validate the exact ordered sequence of full product names. For price sorts, validate the displayed prices in numeric ascending or descending order and associate each displayed value with its exact product name. Do not assert a tie-breaking rule for products with equal prices.

## Application Exploration Findings
- The inventory dashboard displays six products and provides these four sorting options: `Name (A to Z)`, `Name (Z to A)`, `Price (low to high)`, and `Price (high to low)`.
- `Name (A to Z)` displayed, in order: Sauce Labs Backpack; Sauce Labs Bike Light; Sauce Labs Bolt T-Shirt; Sauce Labs Fleece Jacket; Sauce Labs Onesie; Test.allTheThings() T-Shirt (Red).
- `Name (Z to A)` displayed, in order: Test.allTheThings() T-Shirt (Red); Sauce Labs Onesie; Sauce Labs Fleece Jacket; Sauce Labs Bolt T-Shirt; Sauce Labs Bike Light; Sauce Labs Backpack.
- `Price (low to high)` displayed these name-price pairs in order: Sauce Labs Onesie — $7.99; Sauce Labs Bike Light — $9.99; Sauce Labs Bolt T-Shirt — $15.99; Test.allTheThings() T-Shirt (Red) — $15.99; Sauce Labs Backpack — $29.99; Sauce Labs Fleece Jacket — $49.99.
- `Price (high to low)` displayed these name-price pairs in order: Sauce Labs Fleece Jacket — $49.99; Sauce Labs Backpack — $29.99; Sauce Labs Bolt T-Shirt — $15.99; Test.allTheThings() T-Shirt (Red) — $15.99; Sauce Labs Bike Light — $9.99; Sauce Labs Onesie — $7.99.
- The two `$15.99` products appeared in the same relative order in both price sorts. The observations do not establish a general tie-breaking rule.

## Preconditions
- The application is available and the user is authenticated on the inventory dashboard.
- All six inventory products and the product sorting dropdown are visible.
- Each scenario starts from the inventory dashboard and selects the named sorting option.

## Test Scenarios

### Scenario 1.1 — Sort products by name A to Z
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with all six products.
- Required Test Data: The six observed product names listed below; no user-supplied data.

#### Steps
1. Select `Name (A to Z)` from the product sorting dropdown — expected: the option is selected and the inventory is sorted by product name ascending.

#### Assertions
- The exact full product-name sequence is: Sauce Labs Backpack; Sauce Labs Bike Light; Sauce Labs Bolt T-Shirt; Sauce Labs Fleece Jacket; Sauce Labs Onesie; Test.allTheThings() T-Shirt (Red).

### Scenario 1.2 — Sort products by name Z to A
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with all six products.
- Required Test Data: The six observed product names listed below; no user-supplied data.

#### Steps
1. Select `Name (Z to A)` from the product sorting dropdown — expected: the option is selected and the inventory is sorted by product name descending.

#### Assertions
- The exact full product-name sequence is: Test.allTheThings() T-Shirt (Red); Sauce Labs Onesie; Sauce Labs Fleece Jacket; Sauce Labs Bolt T-Shirt; Sauce Labs Bike Light; Sauce Labs Backpack.

### Scenario 1.3 — Sort displayed prices low to high
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with all six products and their prices.
- Required Test Data: The six observed product-name-to-price mappings below; no user-supplied data.

#### Steps
1. Select `Price (low to high)` from the product sorting dropdown — expected: the option is selected and product cards are ordered by their displayed numeric prices ascending.

#### Assertions
- Read the displayed price for each displayed product and associate it with that product's exact full name.
- The observed product-price associations are Sauce Labs Onesie — $7.99; Sauce Labs Bike Light — $9.99; Sauce Labs Bolt T-Shirt — $15.99; Test.allTheThings() T-Shirt (Red) — $15.99; Sauce Labs Backpack — $29.99; Sauce Labs Fleece Jacket — $49.99. This list records the observation; do not assert relative order for the two equal-priced products.
- The displayed numeric prices are ascending: 7.99, 9.99, 15.99, 15.99, 29.99, 49.99. Do not assert relative order between the two products priced $15.99.

### Scenario 1.4 — Sort displayed prices high to low
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with all six products and their prices.
- Required Test Data: The six observed product-name-to-price mappings below; no user-supplied data.

#### Steps
1. Select `Price (high to low)` from the product sorting dropdown — expected: the option is selected and product cards are ordered by their displayed numeric prices descending.

#### Assertions
- Read the displayed price for each displayed product and associate it with that product's exact full name.
- The observed product-price associations are Sauce Labs Fleece Jacket — $49.99; Sauce Labs Backpack — $29.99; Sauce Labs Bolt T-Shirt — $15.99; Test.allTheThings() T-Shirt (Red) — $15.99; Sauce Labs Bike Light — $9.99; Sauce Labs Onesie — $7.99. This list records the observation; do not assert relative order for the two equal-priced products.
- The displayed numeric prices are descending: 49.99, 29.99, 15.99, 15.99, 9.99, 7.99. Do not assert relative order between the two products priced $15.99.

## Test Data Requirements
| Data ID | Description | Existing | Required |
|---|---|---|---|
| inventory-product-catalog | Six displayed product names and prices recorded in Application Exploration Findings | Available in the application; no inventory data file exists | Yes, for name and price assertions; test-data format to be reviewed at the test-data checkpoint |

## Existing Coverage
- No inventory feature spec or inventory test file was present during framework review.

## New Coverage Proposed
- Scenario 1.1: exact full product-name sequence for `Name (A to Z)`.
- Scenario 1.2: exact full product-name sequence for `Name (Z to A)`.
- Scenario 1.3: displayed numeric price ordering and exact product-name-to-price mapping for `Price (low to high)`.
- Scenario 1.4: displayed numeric price ordering and exact product-name-to-price mapping for `Price (high to low)`.

## Assumptions and Questions
- The approved browser observations represent the expected inventory catalog for this workflow.
- The inventory dashboard is reached through an authenticated session; credentials and session setup are outside this spec.
- The equal-priced products have no asserted relative order because the observed behavior does not establish a general tie-break rule.

## Not Covered
- Product details, cart behavior, other inventory controls, and catalog changes.
- A general tie-breaking rule for equal-priced products.

## Approval History
| Date | Reviewer | Status | Notes |
|---|---|---|---|
| 2026-12-03 | User | APPROVED | Explicit workflow approval. |

## Scenario-to-Test Mapping
| Scenario | Test File | Status |
|---|---|---|
| 1.1 | tests/inventory/product-filter.spec.ts | Not created; pending downstream data/test gates |
| 1.2 | tests/inventory/product-filter.spec.ts | Not created; pending downstream data/test gates |
| 1.3 | tests/inventory/product-filter.spec.ts | Not created; pending downstream data/test gates |
| 1.4 | tests/inventory/product-filter.spec.ts | Not created; pending downstream data/test gates |