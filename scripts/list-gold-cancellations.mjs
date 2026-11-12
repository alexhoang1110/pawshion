// Staff-only review queue. Reading requests does not end benefits or issue refunds.
import { database } from '../lib/server/database.ts';

const rows = await database().prepare(`SELECT gold_cancellation_requests.membership_id,
  gold_cancellation_requests.requested_at, accounts.email, accounts.name AS customer,
  gold_memberships.starts_at, gold_memberships.expires_at, pets.profile
  FROM gold_cancellation_requests
  JOIN gold_memberships ON gold_memberships.id = gold_cancellation_requests.membership_id
  JOIN accounts ON accounts.id = gold_memberships.account_id
  JOIN pets ON pets.id = gold_memberships.pet_id
  ORDER BY gold_cancellation_requests.requested_at`).all();
console.log(JSON.stringify(rows.map(({ profile, ...row }) => ({ ...row, pet: JSON.parse(profile).name })), null, 2));
