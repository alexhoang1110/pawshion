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

## Order cancellation emails

Customers can cancel their own orders from Account → Order History until the order
ships (status `Awaiting confirmation` or `Processing`). The confirmation email uses the
same `RESEND_API_KEY` and `PAWSHION_EMAIL_FROM` settings. E-wallet orders get refund
details (full amount, same e-wallet, within the window in `data/order-policy.ts`); bank
transfers get conditional refund wording; COD orders state that nothing was charged.

The cancellation is saved even if the email cannot be sent. The outcome (`sent`,
`failed` or `unconfigured`) is stored in `order_cancellations.email_status` so the team
can follow up, and the customer is told the email was not sent. Run
`node scripts/check-order-cancellation.mjs` after `npm run build` to verify the flow.

## Database and Vercel

Set `DATABASE_URL` to a managed PostgreSQL connection string in Vercel's Production
environment. Use the provider's pooled endpoint and its TLS settings (for Neon, the
connection string includes `sslmode=require`). The application uses the `pg` driver,
with up to three connections per function instance. Transactions pin all queries to
one connection. On the first database request, tables are created in a transaction
under a PostgreSQL advisory lock to handle concurrent cold starts.

Without `DATABASE_URL`, local development uses `node:sqlite` in `PAWSHION_DATA_DIR`
(default `.data`). Vercel explicitly refuses that fallback and returns a configuration
error. Local accounts are not uploaded by Git or deployment. Provisioning a new
database creates an empty account store; existing local users are not migrated.

Vercel Functions do not provide a shared, persistent writable filesystem for a
SQLite file. Moving SQLite into `/tmp` does not solve persistence.
See [Vercel's SQLite guidance](https://vercel.com/kb/guide/is-sqlite-supported-in-vercel).

If database initialization fails, the account API returns HTTP 503 with an account
storage error instead of the generic HTTP 500 message. An error code is logged
server-side; credentials and database paths are not included in the response. Wrong passwords
continue to return HTTP 401 with their own message when account storage is available.

After setting `DATABASE_URL`, redeploy and verify account creation, sign-in, reload,
and sign-out on the production URL. Run `node scripts/check-database.mjs` in a trusted
environment with the connection configured to check schema setup and connectivity.
Never paste database credentials into chat or commit them. The supported cloud path
must still be verified against the provisioned database; local SQLite tests do not
validate remote connectivity or the provider's permissions.

## Verification

After `npm run build`, run `node scripts/check-auth.mjs`. It starts an isolated local
server, creates test-only accounts and a separate SQLite database, and mocks email
delivery. No email is sent to a real recipient. It checks sign-up, duplicate emails,
sign-in, sign-out, expiry, CSRF, reset delivery failures, token expiry and reuse,
concurrent resets, and session revocation. Test runtime files are under `.data`.
