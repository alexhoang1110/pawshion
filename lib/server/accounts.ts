import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { database } from "./database";
import type { AccountData, SavedPet } from "../../data/account";
import { isValidPetSelection } from "../../data/size-finder";
import { CANCELLABLE_STATUSES, methodOf, paymentInfo } from "../../data/order-policy";

export class AccountError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}
export type AccountRow = { id: string; name: string; email: string; salt: string; password_hash: string; active_pet_id: string | null };
export const SESSION_COOKIE = "pawshion-session";
export const SESSION_AGE = 60 * 60 * 24 * 14;
export function hash(value: string) { return createHash("sha256").update(value).digest("hex"); }
export function today() { return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date()); }

export function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new AccountError("Invalid request.");
  return value as Record<string, unknown>;
}
export function text(value: unknown, label: string, max: number) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max) throw new AccountError(`Please enter a valid ${label}.`);
  return value.trim();
}
export function petInput(value: unknown): Omit<SavedPet, "id"> & { id?: string } {
  const input = object(value);
  const name = text(input.name, "pet name", 60);
  const animal = text(input.animal, "pet type", 30);
  const breed = text(input.breed, "breed", 60);
  if (!isValidPetSelection(animal, breed)) throw new AccountError("Please select a valid pet type and breed.");
  const birthday = typeof input.birthday === "string" ? input.birthday : "";
  if (birthday && (!/^\d{4}-\d{2}-\d{2}$/.test(birthday) || Number.isNaN(Date.parse(birthday)) || new Date(birthday).toISOString().slice(0, 10) !== birthday || birthday > today() || birthday < "1950-01-01")) throw new AccountError("Please enter a valid birthday in the past or today.");
  const result: Omit<SavedPet, "id"> & { id?: string } = { name, animal, breed, birthday };
  if (input.id !== undefined) result.id = text(input.id, "pet ID", 60);
  for (const key of ["weight", "neck", "chest", "back"] as const) {
    if (input[key] === undefined || input[key] === "") continue;
    if (typeof input[key] !== "number" || !Number.isFinite(input[key]) || input[key] <= 0 || input[key] > (key === "weight" ? 150 : 300)) throw new AccountError("Please check your pet's measurements.");
    result[key] = input[key];
  }
  return result;
}

export async function savePet(accountId: string, input: ReturnType<typeof petInput>) {
  const db = database();
  let id = input.id;
  const existing = (await db.prepare("SELECT id, profile FROM pets WHERE account_id = ?").all(accountId)) as { id: string; profile: string }[];
  if (id && !existing.some(p => p.id === id)) throw new AccountError("Pet profile not found.", 404);
  if (!id) id = existing.find(p => { const pet = JSON.parse(p.profile) as SavedPet; return pet.name.toLowerCase() === input.name.toLowerCase() && pet.animal === input.animal && pet.breed === input.breed; })?.id;
  if (!id && existing.length >= 8) throw new AccountError("You can save up to eight pets.");
  const pet: SavedPet = { ...input, id: id || randomUUID() };
  // Once a paid Gold calendar exists, birthday changes need staff review to prevent duplicate gifts.
  if (id && (await db.prepare("SELECT id FROM gold_memberships WHERE pet_id = ? AND expires_at > ?").get(id, today()))) {
    const previous = JSON.parse(existing.find(p => p.id === id)!.profile) as SavedPet;
    if (previous.birthday !== pet.birthday) throw new AccountError("Contact Pawshion to change the birthday on an active Gold plan.");
  }
  (await db.prepare("INSERT INTO pets (id, account_id, profile) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET profile = excluded.profile").run(pet.id, accountId, JSON.stringify(pet)));
  (await db.prepare("UPDATE accounts SET active_pet_id = ? WHERE id = ?").run(pet.id, accountId));
  return pet;
}

export function passwordHash(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => scrypt(password, salt, 64, (error, value) => error ? reject(error) : resolve(value)));
}
export async function checkPassword(password: string, account: AccountRow | undefined) {
  const derived = await passwordHash(password, account?.salt ?? "pawshion-invalid-login");
  const expected = account ? Buffer.from(account.password_hash, "hex") : Buffer.alloc(64);
  return timingSafeEqual(derived, expected) && !!account;
}
export async function rateLimit(email: string) {
  const db = database(); const key = hash(email); const now = Date.now();
  (await db.prepare("DELETE FROM auth_attempts WHERE resets_at <= ?").run(now));
  const row = (await db.prepare("INSERT INTO auth_attempts (key, count, resets_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = auth_attempts.count + 1 RETURNING count").get(key, now + 15 * 60 * 1000)) as { count: number };
  if (row.count > 10) throw new AccountError("Too many attempts. Please try again in 15 minutes.", 429);
}
export async function createSession(accountId: string) {
  const db = database(); const token = randomBytes(32).toString("hex");
  (await db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(Date.now()));
  (await db.prepare("INSERT INTO sessions (token_hash, account_id, expires_at) VALUES (?, ?, ?)").run(hash(token), accountId, Date.now() + SESSION_AGE * 1000));
  return token;
}
export async function getAccount(token: string | undefined) {
  if (!token) return undefined;
  return (await database().prepare("SELECT accounts.* FROM accounts JOIN sessions ON accounts.id = sessions.account_id WHERE sessions.token_hash = ? AND sessions.expires_at > ?").get(hash(token), Date.now())) as AccountRow | undefined;
}

export async function accountData(account: AccountRow): Promise<AccountData> {
  const db = database(); const now = today();
  const pets = ((await db.prepare("SELECT profile FROM pets WHERE account_id = ? ORDER BY id").all(account.id)) as { profile: string }[]).map(p => JSON.parse(p.profile) as SavedPet);
  const orderRows = (await db.prepare("SELECT * FROM orders WHERE account_id = ? ORDER BY created_at DESC").all(account.id)) as { id: string; pet_name: string; total: number; created_at: string; status: string; lines: string; shipping: string }[];
  const gold = (await db.prepare("SELECT * FROM gold_memberships WHERE account_id = ? ORDER BY expires_at DESC LIMIT 1").get(account.id)) as { id: string; expires_at: string; pet_id: string } | undefined;
  const request = (await db.prepare("SELECT pet_id FROM gold_requests WHERE account_id = ?").get(account.id)) as { pet_id: string } | undefined;
  const active = !!gold && gold.expires_at > now;
  const goldCancellation = gold ? await db.prepare("SELECT requested_at FROM gold_cancellation_requests WHERE membership_id = ?").get(gold.id) as { requested_at: string } | undefined : undefined;
  const rows = (await db.prepare("SELECT secret_boxes.* FROM secret_boxes JOIN gold_memberships ON gold_memberships.id = secret_boxes.membership_id WHERE gold_memberships.account_id = ? ORDER BY due_date").all(account.id)) as { id: string; pet_id: string; occasion: string; due_date: string; status: string }[];

  const cancellations = new Map(((await db.prepare("SELECT order_id, cancelled_at, refund_status, refund_amount FROM order_cancellations WHERE account_id = ?").all(account.id)) as { order_id: string; cancelled_at: string; refund_status: string; refund_amount: number }[]).map(row => [row.order_id, row]));

  const orders = orderRows.map(o => {
    let shippingObj: { address?: string; phone?: string } = {};
    try { shippingObj = JSON.parse(o.shipping || "{}"); } catch {}
    const payment = paymentInfo(methodOf(o.shipping));
    const cancellation = cancellations.get(o.id);

    const statusLabel =
      o.status === "Awaiting confirmation" ? "Awaiting fit & size check" :
      o.status === "Processing" ? "In tailoring & packing" :
      o.status === "Shipping" ? "Out for delivery" :
      o.status === "Delivered" ? "Delivered" :
      o.status;

    return {
      id: o.id,
      petName: o.pet_name,
      total: o.total,
      createdAt: o.created_at,
      status: statusLabel,
      paymentMethod: payment.label,
      paymentStatus: cancellation ? cancellation.refund_status : payment.status,
      paymentState: payment.state,
      shippingAddress: shippingObj.address || "Standard shipping address",
      phone: shippingObj.phone || "",
      lines: JSON.parse(o.lines),
      cancellable: (CANCELLABLE_STATUSES as readonly string[]).includes(o.status),
      ...(cancellation ? { cancellation: { cancelledAt: cancellation.cancelled_at, refundStatus: cancellation.refund_status, refundAmount: Number(cancellation.refund_amount) } } : {}),
    };
  });

  return {
    id: account.id, name: account.name, email: account.email, activePetId: account.active_pet_id,
    pets, orders,
    membership: { tier: active ? "gold" : "member", status: active ? "active" : request ? "pending" : gold ? "expired" : "free", expiresAt: gold?.expires_at ?? null, petId: active ? gold!.pet_id : request?.pet_id ?? gold?.pet_id ?? null, id: gold?.id ?? null, cancellationRequestedAt: goldCancellation?.requested_at ?? null },
    boxes: rows.map(row => ({ id: row.id, occasion: row.occasion, date: row.due_date, petName: pets.find(p => p.id === row.pet_id)?.name ?? "Your pet", status: row.status === "scheduled" && row.due_date <= now ? "Ready to prepare" : row.status === "scheduled" ? "Scheduled" : row.status })),
  };
}
