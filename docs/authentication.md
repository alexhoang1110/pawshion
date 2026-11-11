# Account flows

Account creation and sign-in use server-side password hashing and database-backed,
HttpOnly session cookies. Signing out revokes the current session, including when
the browser submits an expired cookie. Account changes refresh other open tabs.

Password recovery requires a link sent to the account's email address. Links expire
after 30 minutes and are single-use. Only a hash of each token is stored in the
database. The secret is carried in a URL fragment and removed from the address bar
when the form opens. Completing a reset revokes all of that account's sessions and
outstanding reset links; the customer then signs in with the new password.

## Email configuration

Set these server-side environment variables locally or in the hosting dashboard:

- `RESEND_API_KEY`: Resend API key with permission to send emails.
- `PAWSHION_EMAIL_FROM`: sender on a verified domain, e.g. `Pawshion <accounts@example.com>`.
- `PAWSHION_APP_URL`: canonical HTTPS storefront origin, e.g. `https://shop.example.com`.

The integration uses the [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email).
Without these variables, password recovery displays an explicit service-unavailable
message and the support email. It never changes a password or claims an email was sent.
An unknown email receives the same accepted response as a known email when sending
is configured. Never return reset tokens from the account API or log reset emails.

## Database and Vercel

The current database layer uses `node:sqlite` in `PAWSHION_DATA_DIR` (default `.data`).
Use Node 22.13+ and durable writable storage. Local accounts are not uploaded by Git
or deployment, and local verification does not establish that production accounts work.

Vercel Functions do not provide a shared, persistent writable filesystem for this
SQLite file. A production Vercel deployment needs a persistent database integration
and a corresponding database adapter before account creation, sessions, orders,
and reset tokens can be relied on. Moving SQLite into `/tmp` does not solve persistence.
See [Vercel's SQLite guidance](https://vercel.com/kb/guide/is-sqlite-supported-in-vercel).

## Verification

After `npm run build`, run `node scripts/check-auth.mjs`. It starts an isolated local
server, creates test-only accounts and a separate SQLite database, and mocks email
delivery. No email is sent to a real recipient. It checks sign-up, duplicate emails,
sign-in, sign-out, expiry, CSRF, reset delivery failures, token expiry and reuse,
concurrent resets, and session revocation. Test runtime files are under `.data`.
