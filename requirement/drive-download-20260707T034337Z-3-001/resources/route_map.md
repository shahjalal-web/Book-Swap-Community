# Route Map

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

Unknown routes must show a helpful not-found page with a link to Browse.
