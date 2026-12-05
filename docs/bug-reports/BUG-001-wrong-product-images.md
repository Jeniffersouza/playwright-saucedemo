# BUG-001: All products show the same wrong image

| Field | Value |
| --- | --- |
| **Severity** | Major: customers cannot see what they are buying |
| **Priority** | High |
| **Status** | Open (intentional bug in the SauceDemo demo site) |
| **Area** | Products page (inventory) |
| **User** | `problem_user` |
| **Environment** | https://www.saucedemo.com · Chromium (Playwright 1.65) · Windows 11 · 1280×720 |
| **Found on** | 2026-12-05 |

## Summary

When logged in as `problem_user`, every product on the products page shows the same placeholder image (a dog holding a ball) instead of its own product photo.

## Steps to reproduce

1. Open https://www.saucedemo.com.
2. Log in with username `problem_user` and the password shown on the login page.
3. Look at the product images on the products page.

## Expected result

Each product shows its own photo, as it does for `standard_user`: a backpack for "Sauce Labs Backpack", a bike light for "Sauce Labs Bike Light", and so on.

## Actual result

All 6 products show the same image. Every image points to the same file, `/assets/sl-404-*.jpg`, while `standard_user` gets 6 different files.

| User | Images on the page | Different image files |
| --- | --- | --- |
| `standard_user` | 6 | 6 |
| `problem_user` | 6 | 1 (`sl-404`) |

## Evidence

**problem_user** (wrong):

![All products with the same dog image](images/bug-001-problem-user.png)

**standard_user** (expected):

![Each product with its own image](images/bug-001-standard-user.png)

## Notes

- The file name `sl-404` suggests the page falls back to a "not found" image, so the product image path is probably built wrongly for this user.
- Reproduced on every attempt (3 of 3).
