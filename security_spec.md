# Security Specification: Fan Times Kitchen

## Data Invariants
- A `Ticket` cannot exist without a valid `Event`.
- Only `admins` can create/update `Events`, `Menus`, `Recipes`, `Sales`, and `BlogPosts`.
- Customers can create `Bookings` but only `admins` can confirm them.
- Customers can read `Events`, `Menus`, `Recipes`, and `BlogPosts`.
- A user can only see their own `Tickets` and `Bookings`.
- `Sales` data is strictly for `admins`.

## The "Dirty Dozen" Payloads (Red Team Test Cases)
1. **Identity Spoofing**: Attempt to create a `Ticket` for another user's `uid`.
2. **Privilege Escalation**: Attempt to update own user profile to set `role: "admin"`.
3. **Ghost Fields**: Attempt to add `verified: true` to a `User` profile.
4. **State Shortcutting**: Attempt to update a `Booking` status from `pending` directly to `completed` without admin.
5. **Resource Poisoning**: Attempt to create an `Event` with a 1MB string in the `title`.
6. **Orphaned Write**: Attempt to create a `Ticket` for a non-existent `eventId`.
7. **Negative Charge**: Attempt to create a `Sale` with a negative `amount`.
8. **PII Leak**: Attempt to list all `User` profiles (should only allow own or admin).
9. **History Tampering**: Attempt to backdate the `date` of a `Sale`.
10. **Admin Bypass**: Attempt to delete an `Event` as a customer.
11. **Shadow Menu**: Attempt to add a hidden menu item with negative price.
12. **Blog Defacement**: Attempt to update another author's `BlogPost`.

## Test Plan
- Verify that `isOwner()` works for Tickets.
- Verify that `isAdmin()` correctly gates financial data.
- Verify that `isValid[Entity]()` blocks malformed payloads.
