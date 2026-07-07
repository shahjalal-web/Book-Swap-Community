# BookSwap - Community Book Exchange Platform Frontend Application

A responsive, multi-page React frontend for BookSwap, a local community book exchange service built for
ChapterBridge Technologies. This milestone is a complete, connected frontend prototype: static sample records,
localStorage state, and a simulated client-side JWT session demonstrate the full user journey without any backend
service.

## Overview

BookSwap lets visitors browse a shared catalog of books, and lets signed-in members list their own books, send and
respond to exchange requests, and follow community activity. Because exchanges happen in person, every book listing
and request carries an exchange location so members can agree on a realistic meeting point.

The app is built with React 18, Vite, and React Router. All data (users, books, requests, activity) is seeded from
the supplied JSON records on first load and then persisted in `localStorage`, so the demo survives a page refresh.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Setup

1. Run `npm install`.
2. Run `npm run dev` for local development (defaults to `http://localhost:5173`).
3. Run `npm run build` to create a production build in `dist/`.
4. Run `npm run preview` to review the production build.

## Demo accounts

Use any account below on the login screen. Passwords are case-sensitive.

| Name | Email | Password |
|---|---|---|
| Maya Verma | `maya@demo.local` | `ReadMore8` |
| Arjun Mehta | `arjun@demo.local` | `ShelfLife7` |
| Nisha Rao | `nisha@demo.local` | `BookTrail9` |
| Kabir Singh | `kabir@demo.local` | `PagesOpen6` |
| Tara Iyer | `tara@demo.local` | `QuietRead5` |
| Dev Shah | `dev@demo.local` | `StoryStack4` |

You can also register a new local account from `/register`; it is validated, stored in `localStorage`, and signed in
immediately. Demo account emails are read-only on the Profile page; locally created accounts are not.

## Routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing | Public |
| `/register` | Registration | Public |
| `/login` | Login | Public |
| `/dashboard` | Dashboard | Signed in |
| `/profile` | Profile management | Signed in |
| `/books` | Book catalog | Public |
| `/books/:bookId` | Book detail | Public |
| `/books/new` | Add book | Signed in |
| `/books/:bookId/edit` | Edit book | Owner only |
| `/requests` | Sent and received requests | Signed in |
| `/requests/history` | Request history | Signed in |
| `/community` | Community activity | Public |

Any unknown route renders a not-found state with a link back to Browse. Signed-in-only routes redirect a signed-out
visitor to `/login` and return them to the page they requested after signing in. `/books/:bookId/edit` additionally
checks ownership and redirects to the book detail page if the signed-in user does not own the listing.

## Data reset

The Profile page includes a **Reset demo data** action (behind a confirmation dialog). It restores the original
supplied `users`, `books`, `requests`, and `activity` records, discards any books or accounts created locally,
clears the stored session token, and signs the visitor out.

## Simulated JWT session

There is no backend, so authentication is simulated entirely in the browser:

- On successful login or registration, the app builds a three-segment token (`header.payload.signature`) modeled on
  JWT structure. The header and payload are base64url-encoded JSON; the "signature" is a lightweight client-side hash
  used only to detect tampering in this demo, **not real cryptographic signing**.
- The payload carries the user id (`sub`), email, name, an issued-at time (`iat`), and an expiry claim (`exp`) set to
  45 minutes from issue.
- The token is stored in `localStorage` under `bookswap:session-token`.
- On every load and every 15 seconds while the app is open, the token is decoded and validated. A missing,
  malformed, or expired token is treated as signed out: protected routes redirect to `/login`, and if a session
  expires while the visitor is using the app, a toast notification announces it.
- Refreshing the page while signed in restores the session by decoding the stored token — no server round trip.
- Signing out, or using Reset demo data, clears the stored token immediately.

## Location handling

Every book and every user record carries a `location` (neighborhood/area) field. The supplied `sample_books.json`
did not include a `location` field, so each book was assigned its owner's neighborhood as a sensible default; new or
edited listings require the owner to confirm/enter an exchange location explicitly. Locations are shown on book
cards, book detail pages, the exchange request dialog, and every request record, and the catalog includes a location
filter alongside genre and availability.

## Responsive behavior

The interface is designed and reviewed at 320px, 768px, and 1440px wide, with a 1200px max content width and no
horizontal page scrolling:

- The header collapses to a logo and a hamburger menu below ~860px, revealing a full-width mobile navigation panel.
- Card grids (books, dashboard summaries, value props) use `auto-fill`/`auto-fit` CSS grid and naturally reflow to a
  single column on narrow screens.
- The responsive request list renders as a labeled row on desktop and stacks into labeled key/value pairs on
  narrower screens instead of using a scrolling table.
- Forms and dialogs stack to a single column on mobile; dialog action buttons stack full-width below ~480px.
- All primary controls (buttons, inputs, selects) are at least 44px tall for touch use.

## Accessibility

- All interactive controls are reachable and operable by keyboard, with a visible focus outline on every focusable
  element (`:focus-visible`), and a "Skip to main content" link as the first tab stop.
- Every status (book availability, request status) is shown as text via a badge, never by color alone.
- Form fields use associated `<label>` elements, `aria-invalid`, and `aria-describedby` to connect errors and hints
  programmatically; validation errors are announced via `role="alert"`.
- Toast notifications live in an `aria-live="polite"` region so success/error feedback is announced without moving
  focus; error toasts additionally use `role="alert"`.
- Dialogs (confirmation and exchange request) trap focus, close on <kbd>Escape</kbd> or an explicit control, and
  return focus to the element that opened them when closed.
- Semantic headings, lists, and buttons/links are used throughout instead of generic clickable `div`s.
- Verified with an automated `axe-core` audit (WCAG 2 A/AA ruleset) across every route plus the exchange request
  dialog: zero violations. Two issues surfaced during that audit and were fixed rather than left as known gaps: the
  brand guide's muted text color (`#66757b`) was under the 4.5:1 AA contrast minimum on paper/white backgrounds and
  was darkened to `#52616b`; and redundant book cover thumbnail links (duplicating the adjacent title link) were
  marked `aria-hidden` so screen reader and keyboard users aren't forced through two links per book.

## Project structure

```
src/
  assets/        Supplied book covers, avatars, and brand logo
  components/    Reusable, prop-driven UI components (buttons, form fields, cards, badges,
                 dialogs, toasts, skeletons, empty states, the responsive request list, etc.)
  context/       AppContext (users/books/requests/activity + auth) and ToastContext
  data/          Supplied sample JSON records (seed data)
  hooks/         Small reusable hooks (e.g. simulated loading state)
  layouts/       AppShell (header, nav, mobile menu, footer)
  pages/         One component per route
  styles/        Global CSS (brand tokens, reset, layout utilities) and shared toast styles
  utils/         JWT simulation, localStorage helpers, seeding/reset, validators, formatting
```

Components are shared across pages and take their data through props rather than duplicating page-specific markup
(for example, `BookCard` and `RequestList` are each used from multiple pages). Styling uses plain CSS files
co-located with each component/page, built on a shared set of CSS custom properties defined in
`src/styles/global.css` (BookSwap's palette, spacing scale, and typography).

## Screenshots

`screenshots/desktop`, `screenshots/tablet`, and `screenshots/mobile` (1440px, 768px, and 320px viewports) each
cover the same set of screens: landing, catalog, community, registration, dashboard, book detail, add-book, requests,
request history, and profile. The mobile set also includes the open mobile navigation menu.

## Known limitations

This is a frontend-only milestone. There is no backend server, database, or external API — all data lives in
`localStorage` and resets are local to the browser it runs in. The JWT-style session token is generated and
validated entirely on the client for demonstration purposes; it is not a substitute for server-issued or
server-verified authentication. Payment processing, real-time chat, email/push notifications, social sign-in, native
apps, administrative moderation, delivery tracking, map-based geolocation, and ratings are out of scope for this
milestone.
