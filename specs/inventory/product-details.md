# Inventory Product Details

## Module Information
- Module: inventory
- Target URL: https://www.saucedemo.com/inventory.html
- Specification Status: APPROVED
- Last Updated: 2026-12-04

## Requirement Summary
For each of the six inventory products, open its detail view by clicking the product name. Confirm navigation to the distinct product-detail route and compare the inventory product name and displayed price with the detail-page name and price. Detail-page locators and behavior belong in a separate `InventoryProductDetailPage` object, not `InventoryPage`.

## Application Exploration Findings
- The standard user reaches the inventory dashboard at `/inventory.html`.
- Clicking each product-name control opened a distinct `/inventory-item.html?id=<id>` view. The observed item IDs below are exploratory findings only and are not asserted. Observed routes and displayed values:
  - Sauce Labs Backpack — `/inventory-item.html?id=4` — $29.99.
  - Sauce Labs Bike Light — `/inventory-item.html?id=0` — $9.99.
  - Sauce Labs Bolt T-Shirt — `/inventory-item.html?id=1` — $15.99.
  - Sauce Labs Fleece Jacket — `/inventory-item.html?id=5` — $49.99.
  - Sauce Labs Onesie — `/inventory-item.html?id=2` — $7.99.
  - Test.allTheThings() T-Shirt (Red) — `/inventory-item.html?id=3` — $15.99.
- All six detail views displayed the same product name and price as their inventory cards.
- Detail title and price are static text in the accessibility tree. Exact-text locators are unique on the detail view: `getByText(productName, { exact: true })` for the title and `getByText(displayedPrice, { exact: true })` for the price.
- The inventory product-name action is a button with accessible name `View details for <product name>`. The image action has the same accessible name, so role/name alone is ambiguous. A unique accessible locator for the name action is `getByRole('button', { name: 'View details for <product name>', exact: true }).filter({ hasText: productName })`; clicking it opened the corresponding detail view. The product-name button is not exposed as a link.
- A separate `InventoryProductDetailPage` object is required to own detail-view locators and behavior. `InventoryPage` remains responsible for inventory-card values and the inventory-side navigation action.

## Preconditions
- The application is available and the standard user is authenticated.
- The inventory dashboard displays all six products with their names and prices.
- The product catalog is unchanged from `tests/data/inventory/product-catalog.json`.
- Each scenario begins from the inventory dashboard with the cart left unchanged.

## Test Scenarios

### Scenario 1.1 — Open Sauce Labs Backpack details
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with Sauce Labs Backpack.
- Required Test Data: `inventory-product-catalog`, Sauce Labs Backpack — $29.99.

#### Steps
1. Read the Sauce Labs Backpack name and price on its inventory card — expected: Sauce Labs Backpack and $29.99.
2. Click the Sauce Labs Backpack product-name control — expected: navigation to the product-detail route at `/inventory-item.html`.
3. Read the detail-page title and price — expected: the title matches Sauce Labs Backpack and the price matches the inventory displayed price of $29.99.

#### Assertions
- The detail title exactly matches the inventory product name.
- The detail price exactly matches the inventory displayed price and catalog value of $29.99.
- The page is the product-detail view, distinct from `/inventory.html`.

### Scenario 1.2 — Open Sauce Labs Bike Light details
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with Sauce Labs Bike Light.
- Required Test Data: `inventory-product-catalog`, Sauce Labs Bike Light — $9.99.

#### Steps
1. Read the Sauce Labs Bike Light name and price on its inventory card — expected: Sauce Labs Bike Light and $9.99.
2. Click the Sauce Labs Bike Light product-name control — expected: navigation to the product-detail route at `/inventory-item.html`.
3. Read the detail-page title and price — expected: the title matches Sauce Labs Bike Light and the price matches the inventory displayed price of $9.99.

#### Assertions
- The detail title exactly matches the inventory product name.
- The detail price exactly matches the inventory displayed price and catalog value of $9.99.
- The page is the product-detail view, distinct from `/inventory.html`.

### Scenario 1.3 — Open Sauce Labs Bolt T-Shirt details
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with Sauce Labs Bolt T-Shirt.
- Required Test Data: `inventory-product-catalog`, Sauce Labs Bolt T-Shirt — $15.99.

#### Steps
1. Read the Sauce Labs Bolt T-Shirt name and price on its inventory card — expected: Sauce Labs Bolt T-Shirt and $15.99.
2. Click the Sauce Labs Bolt T-Shirt product-name control — expected: navigation to the product-detail route at `/inventory-item.html`.
3. Read the detail-page title and price — expected: the title matches Sauce Labs Bolt T-Shirt and the price matches the inventory displayed price of $15.99.

#### Assertions
- The detail title exactly matches the inventory product name.
- The detail price exactly matches the inventory displayed price and catalog value of $15.99.
- The page is the product-detail view, distinct from `/inventory.html`.

### Scenario 1.4 — Open Sauce Labs Fleece Jacket details
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with Sauce Labs Fleece Jacket.
- Required Test Data: `inventory-product-catalog`, Sauce Labs Fleece Jacket — $49.99.

#### Steps
1. Read the Sauce Labs Fleece Jacket name and price on its inventory card — expected: Sauce Labs Fleece Jacket and $49.99.
2. Click the Sauce Labs Fleece Jacket product-name control — expected: navigation to the product-detail route at `/inventory-item.html`.
3. Read the detail-page title and price — expected: the title matches Sauce Labs Fleece Jacket and the price matches the inventory displayed price of $49.99.

#### Assertions
- The detail title exactly matches the inventory product name.
- The detail price exactly matches the inventory displayed price and catalog value of $49.99.
- The page is the product-detail view, distinct from `/inventory.html`.

### Scenario 1.5 — Open Sauce Labs Onesie details
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with Sauce Labs Onesie.
- Required Test Data: `inventory-product-catalog`, Sauce Labs Onesie — $7.99.

#### Steps
1. Read the Sauce Labs Onesie name and price on its inventory card — expected: Sauce Labs Onesie and $7.99.
2. Click the Sauce Labs Onesie product-name control — expected: navigation to the product-detail route at `/inventory-item.html`.
3. Read the detail-page title and price — expected: the title matches Sauce Labs Onesie and the price matches the inventory displayed price of $7.99.

#### Assertions
- The detail title exactly matches the inventory product name.
- The detail price exactly matches the inventory displayed price and catalog value of $7.99.
- The page is the product-detail view, distinct from `/inventory.html`.

### Scenario 1.6 — Open Test.allTheThings() T-Shirt (Red) details
- Status: APPROVED
- Priority: P1
- Tags: @regression
- Preconditions: The inventory dashboard is displayed with Test.allTheThings() T-Shirt (Red).
- Required Test Data: `inventory-product-catalog`, Test.allTheThings() T-Shirt (Red) — $15.99.

#### Steps
1. Read the Test.allTheThings() T-Shirt (Red) name and price on its inventory card — expected: Test.allTheThings() T-Shirt (Red) and $15.99.
2. Click the Test.allTheThings() T-Shirt (Red) product-name control — expected: navigation to the product-detail route at `/inventory-item.html`.
3. Read the detail-page title and price — expected: the title matches Test.allTheThings() T-Shirt (Red) and the price matches the inventory displayed price of $15.99.

#### Assertions
- The detail title exactly matches the inventory product name.
- The detail price exactly matches the inventory displayed price and catalog value of $15.99.
- The page is the product-detail view, distinct from `/inventory.html`.

## Test Data Requirements
| Data ID | Description | Existing | Required |
|---|---|---|---|
| inventory-product-catalog | Six product names and numeric prices in `tests/data/inventory/product-catalog.json` | Yes | Yes; reuse without modifying the data file |

## Existing Coverage
- `tests/inventory/product-filter.spec.ts` covers inventory product sorting and uses the existing six-product catalog.
- No product-detail scenario or `InventoryProductDetailPage` object currently exists.

## New Coverage Proposed
- Scenarios 1.1–1.6 cover clicking each product name, opening its detail view, and comparing inventory and detail names and prices.
- Keep detail-page locators and behavior in `InventoryProductDetailPage`; do not add them to `InventoryPage`.

## Assumptions and Questions
- The observed product names and prices are the expected values for this workflow and match the existing catalog.
- Observed item IDs are exploratory findings only and are not asserted; navigation to the product-detail route plus matching title and price is sufficient.
- The standard-user authentication setup is outside the product-detail scenarios.

## Not Covered
- Adding/removing items from the cart or changing cart state.
- Product descriptions, images, sorting behavior, menu navigation, or other inventory controls.
- Authentication behavior, account state, catalog changes, and responsive or visual-layout checks.

## Approval History
| Date | Reviewer | Status | Notes |
|---|---|---|---|
| 2026-12-04 | User | DRAFT REQUESTED | Authorized non-destructive exploration and requested a separate product-details draft spec. |
| 2026-12-04 | User | APPROVED | Approved reuse of the existing product catalog as-is and no item-ID assertions. |

## Scenario-to-Test Mapping
| Scenario | Test File | Status |
|---|---|---|
| 1.1 | tests/inventory/product-details.spec.ts | Not created; pending downstream workflow gates |
| 1.2 | tests/inventory/product-details.spec.ts | Not created; pending downstream workflow gates |
| 1.3 | tests/inventory/product-details.spec.ts | Not created; pending downstream workflow gates |
| 1.4 | tests/inventory/product-details.spec.ts | Not created; pending downstream workflow gates |
| 1.5 | tests/inventory/product-details.spec.ts | Not created; pending downstream workflow gates |
| 1.6 | tests/inventory/product-details.spec.ts | Not created; pending downstream workflow gates |