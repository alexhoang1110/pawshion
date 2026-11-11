// Run daily (e.g. via Task Scheduler). Lists work for staff; does not claim shipment.
import { database } from '../lib/server/database.ts';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
const rows = (await database().prepare(`SELECT secret_boxes.id, secret_boxes.occasion, secret_boxes.due_date,
  accounts.email, accounts.name AS customer, pets.profile
  FROM secret_boxes JOIN gold_memberships ON gold_memberships.id = secret_boxes.membership_id
  JOIN accounts ON accounts.id = gold_memberships.account_id JOIN pets ON pets.id = secret_boxes.pet_id
  WHERE secret_boxes.due_date <= ? AND secret_boxes.status = 'scheduled' ORDER BY secret_boxes.due_date`).all(today));
console.log(JSON.stringify(rows.map(({ profile, ...row }) => ({ ...row, pet: JSON.parse(profile) })), null, 2));
