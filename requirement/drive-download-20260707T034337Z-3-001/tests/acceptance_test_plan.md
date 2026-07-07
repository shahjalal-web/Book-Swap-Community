# Acceptance Test Plan

## Build and navigation
1. Install dependencies and run the production build.
2. Open every route listed in the route map.
3. Confirm protected routes redirect to Login when signed out.
4. Confirm an unknown route shows the not-found state.

## Authentication and profile
5. Log in with a supplied demo account.
6. Submit invalid registration and login values and verify visible errors.
7. Create a local account, sign out, and sign in again.
8. Update profile information and confirm the values remain after refresh.
9. Reset demo data and confirm supplied records return.

## Catalog and books
10. Confirm twelve supplied books appear before local changes.
11. Search by partial title and partial author.
12. Combine genre and availability filters.
13. Test every sorting option.
14. Trigger and clear the empty state.
15. Add, edit, and remove a personal listing.
16. Confirm removal requires a dialog.

## Requests
17. Send a request for an available book owned by another user.
18. Confirm personal, reserved, and exchanged books cannot be requested.
19. Accept, reject, cancel, and complete the allowed request states.
20. Confirm request history retains closed records.

## Interface quality
21. Test navigation and forms by keyboard.
22. Open and close each dialog while checking focus behavior.
23. Review loading, notification, empty, error, and success states.
24. Review the app at 320, 768, and 1440 pixels wide.
25. Confirm no horizontal page scrolling at supported widths.
