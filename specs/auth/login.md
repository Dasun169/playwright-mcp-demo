# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** tests/seed.spec.ts
**Date:** 2026-12-02

## Overview
This plan covers the primary authentication outcomes on the SauceDemo login page. It verifies successful access for a valid standard user and the visible validation or authentication errors for locked, missing-field, and invalid credential submissions.

## Preconditions
- The application is available at https://www.saucedemo.com.
- Each scenario starts with a fresh browser session or a browser without an authenticated SauceDemo session.
- All passwords are `secret_sauce` unless the scenario explicitly describes an invalid password submission.

## Scenarios

### Scenario 1.1 — Standard user successfully logs in
- **Priority:** P0
- **Tags:** @smoke @critical
- **Preconditions:** The login page is visible and no user is authenticated.
- **Steps:**
  1. Enter `standard_user` in the Username field — expected: the username value is accepted in the field.
  2. Enter `secret_sauce` in the Password field — expected: the password value is accepted in the field.
  3. Submit the login form — expected: the page navigates to the inventory page.
- **Assertions:**
  - The inventory page heading is visible.
  - The inventory page URL is visible in the address bar and ends in `/inventory.html`.
  - Inventory product items are displayed.
- **Edge cases considered:** Valid credentials entered in the opposite field, extra whitespace, browser password autofill, and already-authenticated sessions are not part of this scenario.

### Scenario 1.2 — Locked out user displays a locked error
- **Priority:** P0
- **Tags:** @critical @regression
- **Preconditions:** The login page is visible and no user is authenticated.
- **Steps:**
  1. Enter `locked_out_user` in the Username field — expected: the username value is accepted in the field.
  2. Enter `secret_sauce` in the Password field — expected: the password value is accepted in the field.
  3. Submit the login form — expected: the login page remains visible and an error alert appears.
- **Assertions:**
  - The error message `Epic sadface: Sorry, this user has been locked out.` is visible.
  - The inventory page is not displayed.
  - The username and password fields remain available for correction or retry.
- **Edge cases considered:** A locked account with an incorrect password would be invalid-credentials behavior rather than a locked-account error and is not combined into this scenario.

### Scenario 1.3 — Empty username submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The login page is visible and no user is authenticated.
- **Steps:**
  1. Leave the Username field empty — expected: no username value is entered.
  2. Enter `secret_sauce` in the Password field — expected: the password value is accepted in the field.
  3. Submit the login form — expected: the login page remains visible and a validation alert appears.
- **Assertions:**
  - The error message `Epic sadface: Username is required` is visible.
  - The inventory page is not displayed.
- **Edge cases considered:** Submission with both fields empty is covered separately through the field-specific scenarios; username is not filled accidentally from a previous browser session.

### Scenario 1.4 — Empty password submission
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The login page is visible and no user is authenticated.
- **Steps:**
  1. Enter `standard_user` in the Username field — expected: the username value is accepted in the field.
  2. Leave the Password field empty — expected: no password value is entered.
  3. Submit the login form — expected: the login page remains visible and a validation alert appears.
- **Assertions:**
  - The error message `Epic sadface: Password is required` is visible.
  - The inventory page is not displayed.
- **Edge cases considered:** Submission with both fields empty is not combined into this scenario; browser password managers must not populate the password field.

### Scenario 1.5 — Invalid credentials
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The login page is visible and no user is authenticated.
- **Steps:**
  1. Enter `standard_user` in the Username field — expected: the username value is accepted in the field.
  2. Enter an incorrect password — expected: the password field accepts the invalid value for submission.
  3. Submit the login form — expected: the login page remains visible and an authentication error appears.
- **Assertions:**
  - The error message `Epic sadface: Username and password do not match any user in this service` is visible.
  - The inventory page is not displayed.
  - The submitted credential fields remain accessible for correction.
- **Edge cases considered:** Unknown usernames, invalid password-only submissions, and SQL-style or special-character inputs are not included because they would require separate security-focused coverage.

## Not covered (and why)
- Post-login inventory behaviors, including sorting and cart operations, are outside the requested login scope.
- Logout and session persistence are outside the requested login flow.
- The live-browser interactions could not be executed because the browser automation session was unavailable.
