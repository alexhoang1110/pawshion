import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { database } from "../../../lib/server/database";
import { SESSION_COOKIE, getAccount } from "../../../lib/server/accounts";

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");
    if ((origin && origin !== request.nextUrl.origin) || request.headers.get("sec-fetch-site") === "cross-site") {
      return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body.email !== "string") {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const email = body.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email format. Please check and try again." }, { status: 400 });
    }

    const db = database();
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const account = await getAccount(token);

    // 1. Limit each account to one welcome discount claim
    if (account) {
      const existingAccount = (await db.prepare(
        "SELECT id FROM newsletter_subscribers WHERE account_id = ? OR email = ?"
      ).get(account.id, account.email.toLowerCase())) as { id: string } | undefined;

      if (existingAccount) {
        return NextResponse.json(
          { error: "Your account has already claimed the 10% welcome offer (limit 1 per account)." },
          { status: 400 }
        );
      }
    }

    // 2. Check if email already registered in newsletter subscribers
    const existingEmail = (await db.prepare(
      "SELECT id FROM newsletter_subscribers WHERE email = ?"
    ).get(email)) as { id: string } | undefined;

    if (existingEmail) {
      return NextResponse.json(
        { error: "This email is already registered for our welcome offer. Please try a different email!" },
        { status: 409 }
      );
    }

    // 3. Persist email subscriber to database
    const id = randomUUID();
    const discountCode = "PAWFIRST10";
    const now = new Date().toISOString();

    await db.prepare(
      "INSERT INTO newsletter_subscribers (id, email, account_id, created_at, discount_code) VALUES (?, ?, ?, ?, ?)"
    ).run(id, email, account?.id ?? null, now, discountCode);

    return NextResponse.json({
      success: true,
      discountCode,
      message: "Successfully subscribed! Use code PAWFIRST10 for 10% off your first order.",
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { error: "Unable to process subscription right now. Please try again later." },
      { status: 500 }
    );
  }
}
