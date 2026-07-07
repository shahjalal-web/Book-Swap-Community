# Functional Rules

## Prototype state
- Load the supplied JSON records when the application starts for the first time.
- Keep interactive changes in localStorage so the demonstration survives a page refresh.
- Provide a Reset demo data action inside Profile settings.
- Do not make network requests to external services.

## Authentication demonstration
- Login accepts the supplied demo accounts.
- Registration creates a local account after validation and signs the new user in.
- Protected routes redirect a signed-out visitor to the login page.
- Sign out returns the visitor to the landing page.

## Books
- A signed-in user can add, edit, and remove only books connected to the active profile.
- Required fields are title, author, genre, condition, availability, description, and cover selection.
- Cover choices may use the supplied images or a local preview chosen in the browser.
- Removing a book requires a confirmation dialog.

## Catalog
- Search matches partial title or author text without case sensitivity.
- Genre and availability filters work alone and together.
- Sorting supports Newest, Title A to Z, and Author A to Z.
- Filter selections remain visible while results update.

## Requests
- A user cannot request a personal listing.
- A request can be started only for a book marked Available.
- A user cannot create a second active request for the same book.
- The owner can accept or reject a Pending request.
- The requester can cancel a Pending request.
- The owner can complete an Accepted request.
- Accepting changes the book to Reserved.
- Completing changes the book to Exchanged.
- Rejected, Cancelled, and Completed requests remain visible in history.

## Community activity
- Display the supplied activity records in reverse chronological order.
- Filters are All activity, New listings, Exchanges, and Milestones.
- Community activity is read-only for this milestone.
