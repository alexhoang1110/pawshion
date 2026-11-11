# Accounts, pet profiles and Gold membership

The root layout renders one mint membership ribbon on every page. `/account` supports real server-side registration/login, pet profiles, automatic recommendations and order history. `/membership` describes both plans and links to Account.

## Local operation

Use Node 24+ and a persistent writable filesystem. Data lives in `.data/pawshion.sqlite` (gitignored), with WAL enabled. `PAWSHION_DATA_DIR` can point to another persistent folder. Back up the database and its WAL consistently. This local SQLite deployment is not suitable for stateless serverless instances without a persistent database adapter.

Passwords use salted scrypt hashes; session tokens are hashed in the database and sent only in HttpOnly, SameSite=Lax cookies (Secure in production), expiring in 14 days. Login attempts are limited per email. Protected actions enforce ownership and reject cross-site origins. Use HTTPS in production. Email verification, password recovery and payment/delivery integrations are not implemented.

## First-order behaviour

Product detail pages offer **Buy Now** alongside Add to Cart. Buy Now saves the selected quantity to the existing browser cart, then sends signed-in customers to `/checkout`. Guests go to `/account?next=%2Fcheckout#account-access`, with registration selected by default. Successful registration or sign-in returns them to checkout with the cart preserved. The checkout sign-in link uses the same return path. Account only accepts the exact `/checkout` return destination; ordinary account visits keep the dashboard flow.

Cart → `/checkout` → sign in → select/add a pet → enter delivery details → send order request. The server validates product IDs, current prices, quantities, pet compatibility and ownership. It atomically creates the order and saves/activates the pet. A request key prevents duplicate orders on retry. Invalid orders do not create pet profiles. Orders remain **Awaiting confirmation**, with no payment or delivery claim. This is the current first-purchase entry point; there is no automated payment confirmation.

On later logins, Account and Shop immediately recommend products for the active pet, without Size Finder. Home also shows recommendations below its hero. Profiles can be switched and edited. Birthdays attached to active Gold plans require staff review before changes, preserving gift entitlements. Beagle was added to the catalog's medium/large outfit compatibility group; measurements still determine final garment fit.

## Proposed pricing and scope

Member: free. Gold: **699,000 VND / 12 months / one nominated pet**. Three fashion-focused boxes: birthday, Christmas (December 25) and Gregorian New Year (January 1). No recurring charge or automatic renewal. Standard Vietnam delivery is included in the proposed annual budget; lunar Tet is not an additional entitlement. Each occasion has a separate box even when dates coincide. A Feb 29 birthday uses Feb 28 in non-leap years. Each activation schedules exactly three events in a half-open annual interval [activation, expiry).

This is Pawshion's proposed price, inferred from retail item prices and its own catalog, not a competitor's published subscription quote. Checked 2026-11-10:

- https://paddy.vn/thuong-hieu/paddy — low-cost small pet extras around 15,000–70,000 VND (different item types; price context only).
- https://paddy.vn/products/non-len-tet-cho-cho-meo-de-thuong — an example of seasonal pet fashion.
- https://shopee.vn/search?keyword=kh%C4%83n+qu%C3%A0ng+c%E1%BB%95+cho+ch%C3%B3+m%C3%A8o — fashion bandanas observed around 76,000–82,000 VND in search results; prices vary.
- Pawshion's current fashion catalog: accessories 59,000–89,000 VND; clothing roughly 79,000–199,000 VND.

Suggested internal annual budget: contents 3 × 130,000 = 390,000; packaging 3 × 15,000 = 45,000; delivery allowance 3 × 30,000 = 90,000; remaining 174,000 for curation, operations and margin. These are planning assumptions, not supplier/courier quotes. Confirm costs before commercial launch.

## Gold activation and fulfilment

Customer requests are saved server-side as pending and do not grant Gold or charge money. After staff independently verify the 699,000 VND annual fee, run on the server:

```
node scripts/confirm-gold.mjs customer@example.com VERIFIED-PAYMENT-REFERENCE 699000
```

This creates the annual paid membership and three unique scheduled box records in one transaction. Payment references are unique; repeated activation is rejected. There is no public endpoint that upgrades membership or marks payments paid.

Account automatically displays scheduled events as **Ready to prepare** when their dates arrive in Vietnam time. Staff can run the following daily via Task Scheduler/cron for a due-box worklist:

```
node scripts/list-due-boxes.mjs
```

This provides a persistent calendar and work queue. It does not send emails, charge a card, contact couriers or dispatch parcels. Those integrations and staff processing must be connected before boxes can be delivered automatically.
