import { randomBytes } from "node:crypto";
import { AccountError, hash, passwordHash, rateLimit } from "./accounts";
import { database, transaction } from "./database";

export const RESET_MESSAGE = "If an account exists for this email, a password reset link will arrive shortly. Check your spam folder too.";

export async function requestPasswordReset(email: string) {
  (await rateLimit(`reset:${email}`));
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.PAWSHION_EMAIL_FROM;
  const appUrl = process.env.PAWSHION_APP_URL;
  if (!apiKey || !from || !appUrl) throw new AccountError("Password reset emails are currently unavailable. Please contact hello@pawshion.com for help.", 503);
  const url = new URL("/account", appUrl);
  if (url.protocol !== "https:" && !(process.env.NODE_ENV !== "production" && url.hostname === "localhost")) throw new AccountError("Password reset emails are currently unavailable. Please contact hello@pawshion.com for help.", 503);
  const db = database();
  (await db.prepare("DELETE FROM password_resets WHERE expires_at <= ?").run(Date.now()));
  const account = (await db.prepare("SELECT id FROM accounts WHERE email = ?").get(email)) as { id: string } | undefined;
  if (!account) return;
  const token = randomBytes(32).toString("hex");
  const tokenHash = hash(token);
  // A fragment keeps the secret out of HTTP request URLs and Referer headers.
  url.hash = `reset=${token}`;
  (await db.prepare("INSERT INTO password_resets (token_hash, account_id, expires_at) VALUES (?, ?, ?)").run(tokenHash, account.id, Date.now() + 30 * 60 * 1000));
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [email], subject: "Reset your Pawshion password", text: `Someone requested a password reset for your Pawshion account.\n\nOpen this link to choose a new password:\n${url.href}\n\nThis link expires in 30 minutes and can be used once. If you did not request this, you can ignore this email. Your password has not changed.` }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Email delivery failed");
  } catch {
    (await db.prepare("DELETE FROM password_resets WHERE token_hash = ?").run(tokenHash));
    throw new AccountError("We could not send your reset email. Please try again later or contact hello@pawshion.com.", 503);
  }
}

export async function resetPassword(token: unknown, password: unknown) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) throw new AccountError("This reset link is invalid or has expired. Please request a new link.");
  if (typeof password !== "string" || password.length < 8 || password.length > 128) throw new AccountError("Password must be between 8 and 128 characters.");
  (await rateLimit(`reset-token:${hash(token)}`));
  const db = database();
  const tokenHash = hash(token);
  const findReset = async () => (await db.prepare("SELECT account_id FROM password_resets WHERE token_hash = ? AND expires_at > ?").get(tokenHash, Date.now())) as { account_id: string } | undefined;
  if (!(await findReset())) throw new AccountError("This reset link is invalid or has expired. Please request a new link.");
  const salt = randomBytes(16).toString("hex");
  const derived = (await passwordHash(password, salt)).toString("hex");
  (await transaction(async () => {
    // DELETE RETURNING atomically consumes the token on both databases.
    const reset = (await db.prepare("DELETE FROM password_resets WHERE token_hash = ? AND expires_at > ? RETURNING account_id").get(tokenHash, Date.now())) as { account_id: string } | undefined;
    if (!reset) throw new AccountError("This reset link is invalid or has expired. Please request a new link.");
    (await db.prepare("UPDATE accounts SET salt = ?, password_hash = ? WHERE id = ?").run(salt, derived, reset.account_id));
    (await db.prepare("DELETE FROM sessions WHERE account_id = ?").run(reset.account_id));
    (await db.prepare("DELETE FROM password_resets WHERE account_id = ?").run(reset.account_id));
    const account = (await db.prepare("SELECT email FROM accounts WHERE id = ?").get(reset.account_id)) as { email: string };
    (await db.prepare("DELETE FROM auth_attempts WHERE key = ?").run(hash(account.email)));
  }));
}
