# BUG-002: Typing the last name overwrites the first name at checkout

| Field | Value |
| --- | --- |
| **Severity** | Critical: the purchase cannot be completed |
| **Priority** | High |
| **Status** | Open (intentional bug in the SauceDemo demo site) |
| **Area** | Checkout: Your Information form |
| **User** | `problem_user` |
| **Environment** | https://www.saucedemo.com · Chromium (Playwright 1.65) · Windows 11 · 1280×720 |
| **Found on** | 2026-12-05 |

## Summary

On the checkout form, text typed into the **Last Name** field goes into the **First Name** field instead, replacing what was there. Last Name stays empty, so the form always fails with "Last Name is required" and the user cannot finish the purchase.

## Steps to reproduce

1. Open https://www.saucedemo.com.
2. Log in with username `problem_user` and the password shown on the login page.
3. Add "Sauce Labs Backpack" to the cart.
4. Open the cart and click **Checkout**.
5. Type `Jane` in **First Name**.
6. Type `Doe` in **Last Name**.

## Expected result

First Name = `Jane` and Last Name = `Doe`, as it works for `standard_user`.

## Actual result

First Name = `Doe` and Last Name is empty.

| User | First Name | Last Name |
| --- | --- | --- |
| `standard_user` | Jane | Doe |
| `problem_user` | **Doe** | **(empty)** |

## Evidence

![First Name shows "Doe" and Last Name is empty](images/bug-002-problem-user.png)

## Impact

Every `problem_user` checkout is blocked at the information step. Continuing shows the "Last Name is required" error, and there is no workaround in the UI.

## Notes

- Reproduced on every attempt (3 of 3).
- The same steps with `standard_user` work. This matches the automated test `should complete a purchase with valid information`.
