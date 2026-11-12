// Staff-only operation: run on the server after independently verifying payment.
// Node 24+ (native TypeScript stripping and node:sqlite).
import { randomUUID } from 'node:crypto';
import { transaction } from '../lib/server/database.ts';
import { GOLD_PRICE, nextBoxDates, annualEndDate } from '../data/account.ts';

const [email, reference, amount] = process.argv.slice(2);
if (!email || !reference || reference.length < 4 || Number(amount) !== GOLD_PRICE) {
  console.error(`Usage: node scripts/confirm-gold.mjs customer@example.com VERIFIED-PAYMENT-REFERENCE ${GOLD_PRICE}`);
  process.exit(1);
}

const start = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
const end = annualEndDate(start);
try {
  const result = (await transaction(async db => {
    const account = (await db.prepare('SELECT id FROM accounts WHERE email = ?').get(email.toLowerCase()));
    if (!account) throw new Error('Account not found.');
    if ((await db.prepare('SELECT id FROM gold_memberships WHERE account_id = ? AND expires_at > ?').get(account.id, start))) throw new Error('Gold is already active.');
    // Claim the request atomically so a simultaneous customer withdrawal cannot also succeed.
    // The surrounding transaction restores it if any activation step fails.
    const request = (await db.prepare('DELETE FROM gold_requests WHERE account_id = ? RETURNING *').get(account.id));
    if (!request || request.price !== GOLD_PRICE) throw new Error('No matching pending Gold request.');
    const pet = JSON.parse((await db.prepare('SELECT profile FROM pets WHERE id = ? AND account_id = ?').get(request.pet_id, account.id)).profile);
    if (!pet.birthday) throw new Error('A birthday is required.');
    const dates = nextBoxDates(pet.birthday, start, end);
    if (dates.length !== 3) throw new Error('Expected three annual occasions.');
    const id = randomUUID();
    (await db.prepare('INSERT INTO gold_memberships (id, account_id, pet_id, starts_at, expires_at, payment_reference) VALUES (?, ?, ?, ?, ?, ?)').run(id, account.id, pet.id, start, end, reference));
    for (const event of dates) (await db.prepare('INSERT INTO secret_boxes (id, membership_id, pet_id, occasion, due_date) VALUES (?, ?, ?, ?, ?)').run(randomUUID(), id, pet.id, event.occasion, event.date));
    return { pet: pet.name, starts: start, expires: end, boxes: dates };
  }));
  console.log(JSON.stringify(result, null, 2));
} catch (error) { console.error(error.message); process.exitCode = 1; }
