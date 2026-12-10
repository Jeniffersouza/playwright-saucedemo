# BUG-003: An order can be placed with an empty cart

| Field | Value |
| --- | --- |
| **Severity** | Major: the store confirms an order that contains nothing |
| **Priority** | Medium |
| **Status** | Open |
| **Area** | Cart and checkout |
| **User** | `standard_user` |
| **Environment** | https://www.saucedemo.com · Chromium (Playwright 1.65) · Windows 11 · 1280×720 |
| **Found on** | 2026-12-05 · reproduced 3 of 3 on 2026-12-10 |
| **Automated test** | `should not allow checkout with an empty cart` in [`tests/checkout.spec.ts`](../../tests/checkout.spec.ts) (marked `test.fail`) |

## Summary

With nothing in the cart, the **Checkout** button still works. The user can go through the whole checkout: the overview shows no items and a total of **$0.00**, and **Finish** shows "Thank you for your order!".

## Steps to reproduce

1. Open https://www.saucedemo.com.
2. Log in with username `standard_user` and the password shown on the login page.
3. Without adding any product, open the cart (cart icon, top right).
4. Click **Checkout**.
5. Fill in First Name `Jane`, Last Name `Doe`, Postal Code `12345`, and click **Continue**.
6. Click **Finish**.

## Expected result

The store does not let an empty cart be checked out. For example, the **Checkout** button is disabled, or a message says the cart is empty.

## Actual result

Every step works, and the order is confirmed:

| Step | What the page shows |
| --- | --- |
| Cart | No items, **Checkout** button enabled |
| Checkout: Overview | No items · Item total: $0 · Tax: $0.00 · **Total: $0.00** |
| Checkout: Complete | **"Thank you for your order!"** and "Your order has been dispatched" |

## Evidence

The cart is empty, but **Checkout** is enabled:

![Empty cart with the Checkout button enabled](images/bug-003-empty-cart.png)

The overview has no items and a total of $0.00:

![Checkout overview with no items and Total: $0.00](images/bug-003-overview-total-zero.png)

The order is confirmed anyway:

![Checkout complete page: "Thank you for your order!"](images/bug-003-order-complete.png)

## Impact

- In a real store, this would create empty orders, which could reach shipping, invoices and sales reports.
- The confirmation says the order "has been dispatched", which is misleading.

## Notes

- Found during exploratory testing of the cart. It happens with `standard_user`, the account that works normally, so it is not one of the bugs SauceDemo adds on purpose to `problem_user`.
- Reproduced on every attempt (3 of 3).
