import { randomBytes, randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { database, transaction } from "../../../lib/server/database";
import { AccountError, SESSION_COOKIE, SESSION_AGE, accountData, checkPassword, createSession, getAccount, hash, object, passwordHash, petInput, rateLimit, savePet, text, today, type AccountRow } from "../../../lib/server/accounts";
import { GOLD_PRICE, type OrderLine } from "../../../data/account";
import { products, effectivePrice } from "../../../data/products";
import { recommendProducts } from "../../../data/size-finder";

const json = (value: unknown, status = 200) => NextResponse.json(value, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request: NextRequest) {
  const account = getAccount(request.cookies.get(SESSION_COOKIE)?.value);
  return json({ account: account ? accountData(account) : null });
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
    let account = getAccount(token);
    if (action === "register" || action === "login" || action === "resetPassword") {
      const email = text(body.email, "email address", 254).toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AccountError("Vui lòng nhập địa chỉ email hợp lệ.");
      if (typeof body.password !== "string" || body.password.length < 8 || body.password.length > 128) throw new AccountError("Mật khẩu phải từ 8–128 ký tự.");
      rateLimit(email);
      const existing = db.prepare("SELECT * FROM accounts WHERE email = ?").get(email) as AccountRow | undefined;
      if (action === "register") {
        const name = text(body.name, "name", 80);
        if (existing) throw new AccountError("Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập.", 409);
        const salt = randomBytes(16).toString("hex");
        const password = (await passwordHash(body.password, salt)).toString("hex");
        const id = randomUUID();
        try { db.prepare("INSERT INTO accounts (id, name, email, salt, password_hash) VALUES (?, ?, ?, ?, ?)").run(id, name, email, salt, password); }
        catch { throw new AccountError("Không thể tạo tài khoản lúc này. Vui lòng thử lại.", 409); }
        account = db.prepare("SELECT * FROM accounts WHERE id = ?").get(id) as AccountRow;
      } else if (action === "login") {
        if (!existing) throw new AccountError("Tài khoản chưa tồn tại. Vui lòng chuyển sang Đăng ký.", 404);
        if (!(await checkPassword(body.password, existing))) throw new AccountError("Mật khẩu không chính xác. Vui lòng kiểm tra lại hoặc chọn Quên mật khẩu.", 401);
        account = existing;
      } else if (action === "resetPassword") {
        if (!existing) throw new AccountError("Không tìm thấy tài khoản với email này. Vui lòng kiểm tra lại hoặc Đăng ký mới.", 404);
        const salt = randomBytes(16).toString("hex");
        const password = (await passwordHash(body.password, salt)).toString("hex");
        db.prepare("UPDATE accounts SET salt = ?, password_hash = ? WHERE id = ?").run(salt, password, existing.id);
        account = db.prepare("SELECT * FROM accounts WHERE id = ?").get(existing.id) as AccountRow;
      }
      db.prepare("DELETE FROM auth_attempts WHERE key = ?").run(hash(email));
      if (token) db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hash(token));
      const response = json({ account: accountData(account!) });
      response.cookies.set(SESSION_COOKIE, createSession(account!.id), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: SESSION_AGE });
      return response;
    }
    if (!account) throw new AccountError("Please sign in first.", 401);
    if (action === "logout") {
      db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hash(token!));
      const response = json({ account: null }); response.cookies.delete(SESSION_COOKIE); return response;
    }
    const owner = account.id;
    let orderId: string | undefined;
    if (action === "savePet") transaction(() => savePet(owner, petInput(body.pet)));
    else if (action === "activePet") {
      const petId = text(body.petId, "pet ID", 60);
      if (!db.prepare("SELECT id FROM pets WHERE id = ? AND account_id = ?").get(petId, owner)) throw new AccountError("Pet profile not found.", 404);
      db.prepare("UPDATE accounts SET active_pet_id = ? WHERE id = ?").run(petId, owner);
    } else if (action === "order") {
      const key = text(body.requestKey, "request key", 80);
      const previous = db.prepare("SELECT id FROM orders WHERE account_id = ? AND request_key = ?").get(owner, key) as { id: string } | undefined;
      if (previous) orderId = previous.id;
      else {
        const pet = petInput(body.pet);
        const shipping = object(body.shipping);
        const address = text(shipping.address, "delivery address", 500);
        const phone = text(shipping.phone, "phone number", 20);
        if (!/^\+?[\d ()-]{8,20}$/.test(phone)) throw new AccountError("Please enter a valid phone number.");
        if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) throw new AccountError("Please add products to your cart.");
        const compatible = recommendProducts(pet);
        const ids = new Set<string>();
        const lines: OrderLine[] = body.items.map((item: unknown) => {
          const line = object(item); const product = products.find(p => p.id === line.productId);
          if (!product || !Number.isInteger(line.quantity) || typeof line.quantity !== "number" || line.quantity < 1 || line.quantity > 99 || ids.has(product.id)) throw new AccountError("Please check your cart quantities.");
          if (!compatible.some(p => p.id === product.id)) throw new AccountError(`${product.name} is not matched to ${pet.name}. Please check the pet or remove this item.`);
          ids.add(product.id);
          return { productId: product.id, name: product.name, quantity: line.quantity, price: effectivePrice(product) };
        });
        orderId = transaction(() => {
          const saved = savePet(owner, pet); const id = randomUUID();
          db.prepare("INSERT INTO orders (id, account_id, pet_id, pet_name, lines, total, shipping, status, created_at, request_key) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").run(id, owner, saved.id, saved.name, JSON.stringify(lines), lines.reduce((sum, p) => sum + p.price * p.quantity, 0), JSON.stringify({ address, phone }), "Awaiting confirmation", new Date().toISOString(), key);
          return id;
        });
      }
    } else if (action === "requestGold") {
      const petId = text(body.petId, "pet ID", 60);
      const row = db.prepare("SELECT profile FROM pets WHERE id = ? AND account_id = ?").get(petId, owner) as { profile: string } | undefined;
      if (!row) throw new AccountError("Save a pet profile first.");
      const pet = petInput(JSON.parse(row.profile));
      if (!pet.birthday) throw new AccountError("Add your pet's birthday before requesting Gold.");
      if (!recommendProducts(pet).length) throw new AccountError("Gold fashion boxes are not available for this pet type yet.");
      if (db.prepare("SELECT id FROM gold_memberships WHERE account_id = ? AND expires_at > ?").get(owner, today())) throw new AccountError("Your Gold plan is already active.");
      db.prepare("INSERT INTO gold_requests (account_id, pet_id, price, requested_at) VALUES (?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET pet_id = excluded.pet_id").run(owner, petId, GOLD_PRICE, new Date().toISOString());
    } else throw new AccountError("Unknown account action.");
    account = db.prepare("SELECT * FROM accounts WHERE id = ?").get(owner) as AccountRow;
    return json({ account: accountData(account), ...(orderId ? { orderId } : {}) });
  } catch (error) {
    if (error instanceof AccountError) return json({ error: error.message }, error.status);
    console.error("Account request failed", error);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
}
