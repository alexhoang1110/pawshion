import { randomBytes, randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { AccountStorageError, database, transaction } from "../../../lib/server/database";
import { AccountError, SESSION_COOKIE, SESSION_AGE, accountData, checkPassword, createSession, getAccount, hash, object, passwordHash, petInput, rateLimit, savePet, text, today, type AccountRow } from "../../../lib/server/accounts";
import { GOLD_PRICE, type OrderLine } from "../../../data/account";
import { products, effectivePrice } from "../../../data/products";
import { recommendProducts } from "../../../data/size-finder";
import { isProductSize } from "../../../data/sizes";
import { cancelOrder, type CancellationResult } from "../../../lib/server/order-cancellation";
import { isPaymentMethod } from "../../../data/order-policy";
import { requestPasswordReset, resetPassword, RESET_MESSAGE } from "../../../lib/server/password-reset";
import { cancelGoldRequest, requestGoldCancellation } from "../../../lib/server/membership-cancellation";

const json = (value: unknown, status = 200) => NextResponse.json(value, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request: NextRequest) {
  try {
    const account = (await getAccount(request.cookies.get(SESSION_COOKIE)?.value));
    return json({ account: account ? (await accountData(account)) : null });
  } catch (error) {
    if (error instanceof AccountStorageError) return json({ error: error.message }, 503);
    return json({ error: "Account services are unavailable. Please try again shortly." }, 503);
  }
}

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");
    if ((origin && origin !== request.nextUrl.origin) || request.headers.get("sec-fetch-site") === "cross-site") throw new AccountError("Invalid request origin.", 403);
    const raw = await request.text();
    if (Buffer.byteLength(raw) > 30000) throw new AccountError("Request too large.", 413);
    let parsed: unknown;
    try { parsed = JSON.parse(raw); } catch { throw new AccountError("Invalid request."); }
    const body = object(parsed);
    const action = text(body.action, "action", 30);
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const db = database();
    let account = (await getAccount(token));
    if (action === "requestPasswordReset") {
      const email = text(body.email, "email address", 254).toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AccountError("Please enter a valid email address.");
      await requestPasswordReset(email);
      return json({ message: RESET_MESSAGE }, 202);
    }
    if (action === "resetPassword") {
      await resetPassword(body.token, body.password);
      // Other accounts in this browser retain their own session.
      if (account && !(await getAccount(token))) {
        const response = json({ account: null });
        response.cookies.delete(SESSION_COOKIE);
        return response;
      }
      return json({ message: "Password updated. Please sign in with your new password." });
    }
    if (action === "register" || action === "login") {
      const email = text(body.email, "email address", 254).toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AccountError("Please enter a valid email address.");
      if (typeof body.password !== "string" || body.password.length < 8 || body.password.length > 128) throw new AccountError("Password must be between 8 and 128 characters.");
      (await rateLimit(email));
      const existing = (await db.prepare("SELECT * FROM accounts WHERE email = ?").get(email)) as AccountRow | undefined;
      if (action === "register") {
        const name = text(body.name, "name", 80);
        if (existing) throw new AccountError("This email is already registered. Please sign in.", 409);
        const salt = randomBytes(16).toString("hex");
        const password = (await passwordHash(body.password, salt)).toString("hex");
        const id = randomUUID();
        try { (await db.prepare("INSERT INTO accounts (id, name, email, salt, password_hash) VALUES (?, ?, ?, ?, ?)").run(id, name, email, salt, password)); }
        catch { throw new AccountError("Unable to create an account right now. Please try again.", 409); }
        account = (await db.prepare("SELECT * FROM accounts WHERE id = ?").get(id)) as AccountRow;
      } else if (action === "login") {
        if (!existing) throw new AccountError("This account does not exist. Please create an account.", 404);
        if (!(await checkPassword(body.password, existing))) throw new AccountError("Incorrect password. Please try again or select Forgot password.", 401);
        account = existing;
      }
      (await db.prepare("DELETE FROM auth_attempts WHERE key = ?").run(hash(email)));
      if (token) (await db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hash(token)));
      const response = json({ account: (await accountData(account!)) });
      response.cookies.set(SESSION_COOKIE, (await createSession(account!.id)), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: SESSION_AGE });
      return response;
    }
    if (action === "logout") {
      if (token) (await db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hash(token)));
      const response = json({ account: null }); response.cookies.delete(SESSION_COOKIE); return response;
    }
    if (!account) throw new AccountError("Please sign in first.", 401);
    const owner = account.id;
    let orderId: string | undefined;
    let cancellation: CancellationResult | undefined;
    if (action === "savePet") (await transaction(async () => (await savePet(owner, petInput(body.pet)))));
    else if (action === "activePet") {
      const petId = text(body.petId, "pet ID", 60);
      if (!(await db.prepare("SELECT id FROM pets WHERE id = ? AND account_id = ?").get(petId, owner))) throw new AccountError("Pet profile not found.", 404);
      (await db.prepare("UPDATE accounts SET active_pet_id = ? WHERE id = ?").run(petId, owner));
    } else if (action === "order") {
      const key = text(body.requestKey, "request key", 80);
      const previous = (await db.prepare("SELECT id FROM orders WHERE account_id = ? AND request_key = ?").get(owner, key)) as { id: string } | undefined;
      if (previous) orderId = previous.id;
      else {
        const pet = petInput(body.pet);
        const shipping = object(body.shipping);
        const address = text(shipping.address, "delivery address", 500);
        const phone = text(shipping.phone, "phone number", 20);
        if (!/^\+?[\d ()-]{8,20}$/.test(phone)) throw new AccountError("Please enter a valid phone number.");
        const paymentMethod = shipping.paymentMethod ?? "cod";
        if (!isPaymentMethod(paymentMethod)) throw new AccountError("Please choose a payment method.");
        if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) throw new AccountError("Please add products to your cart.");
        const compatible = recommendProducts(pet);
        const keys = new Set<string>();
        const lines: OrderLine[] = body.items.map((item: unknown) => {
          const line = object(item); const product = products.find(p => p.id === line.productId);
          if (!product || !Number.isInteger(line.quantity) || typeof line.quantity !== "number" || line.quantity < 1 || line.quantity > 99) throw new AccountError("Please check your cart quantities.");
          const size = line.size;
          if (!isProductSize(product, size)) throw new AccountError(`Please choose an available size for ${product.name}.`);
          const lineKey = `${product.id}|${size}`;
          if (keys.has(lineKey)) throw new AccountError("Please check your cart quantities.");
          if (!compatible.some(p => p.id === product.id)) throw new AccountError(`${product.name} is not matched to ${pet.name}. Please check the pet or remove this item.`);
          keys.add(lineKey);
          return { productId: product.id, name: product.name, size, quantity: line.quantity, price: effectivePrice(product) };
        });
        orderId = (await transaction(async () => {
          const saved = (await savePet(owner, pet)); const id = randomUUID();
          (await db.prepare("INSERT INTO orders (id, account_id, pet_id, pet_name, lines, total, shipping, status, created_at, request_key) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").run(id, owner, saved.id, saved.name, JSON.stringify(lines), lines.reduce((sum, p) => sum + p.price * p.quantity, 0), JSON.stringify({ address, phone, paymentMethod }), "Awaiting confirmation", new Date().toISOString(), key));
          return id;
        }));
      }
    } else if (action === "requestGold") {
      const petId = text(body.petId, "pet ID", 60);
      const row = (await db.prepare("SELECT profile FROM pets WHERE id = ? AND account_id = ?").get(petId, owner)) as { profile: string } | undefined;
      if (!row) throw new AccountError("Save a pet profile first.");
      const pet = petInput(JSON.parse(row.profile));
      if (!pet.birthday) throw new AccountError("Add your pet's birthday before requesting Gold.");
      if (!recommendProducts(pet).length) throw new AccountError("Gold fashion boxes are not available for this pet type yet.");
      if ((await db.prepare("SELECT id FROM gold_memberships WHERE account_id = ? AND expires_at > ?").get(owner, today()))) throw new AccountError("Your Gold plan is already active.");
      (await db.prepare("INSERT INTO gold_requests (account_id, pet_id, price, requested_at) VALUES (?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET pet_id = excluded.pet_id").run(owner, petId, GOLD_PRICE, new Date().toISOString()));
    } else if (action === "cancelGoldRequest") {
      await cancelGoldRequest(owner);
    } else if (action === "requestGoldCancellation") {
      await requestGoldCancellation(owner, text(body.membershipId, "membership ID", 60));
    } else if (action === "cancelOrder") {
      cancellation = await cancelOrder(account, text(body.orderId, "order ID", 60));
    } else throw new AccountError("Unknown account action.");
    account = (await db.prepare("SELECT * FROM accounts WHERE id = ?").get(owner)) as AccountRow;
    return json({ account: (await accountData(account)), ...(orderId ? { orderId } : {}), ...(cancellation ? { cancellation } : {}) });
  } catch (error) {
    if (error instanceof AccountStorageError) return json({ error: error.message }, 503);
    if (error instanceof AccountError) return json({ error: error.message }, error.status);
    console.error("Account request failed", error);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
}
