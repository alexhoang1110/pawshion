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
      return NextResponse.json({ error: "Vui lòng nhập địa chỉ email hợp lệ." }, { status: 400 });
    }

    const email = body.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Định dạng email không hợp lệ. Vui lòng kiểm tra lại." }, { status: 400 });
    }

    const db = database();
    const token = request.cookies.get(SESSION_COOKIE)?.value;
    const account = await getAccount(token);

    // 1. Giới hạn mỗi account chỉ được điền email nhận 1 lần
    if (account) {
      const existingAccount = (await db.prepare(
        "SELECT id FROM newsletter_subscribers WHERE account_id = ? OR email = ?"
      ).get(account.id, account.email.toLowerCase())) as { id: string } | undefined;

      if (existingAccount) {
        return NextResponse.json(
          { error: "Tài khoản của bạn đã nhận mã giảm giá 10% trước đó (mỗi tài khoản chỉ được nhận 1 lần)." },
          { status: 400 }
        );
      }
    }

    // 2. Kiểm tra nếu email bị trùng trong database
    const existingEmail = (await db.prepare(
      "SELECT id FROM newsletter_subscribers WHERE email = ?"
    ).get(email)) as { id: string } | undefined;

    if (existingEmail) {
      return NextResponse.json(
        { error: "Email này đã tồn tại trong hệ thống ưu đãi. Vui lòng điền email khác!" },
        { status: 409 }
      );
    }

    // 3. Lưu email vào database
    const id = randomUUID();
    const discountCode = "PAWFIRST10";
    const now = new Date().toISOString();

    await db.prepare(
      "INSERT INTO newsletter_subscribers (id, email, account_id, created_at, discount_code) VALUES (?, ?, ?, ?, ?)"
    ).run(id, email, account?.id ?? null, now, discountCode);

    return NextResponse.json({
      success: true,
      discountCode,
      message: "Đăng ký thành công! Sử dụng mã PAWFIRST10 để nhận ưu đãi 10% cho đơn hàng đầu tiên.",
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { error: "Không thể lưu thông tin lúc này. Vui lòng thử lại sau." },
      { status: 500 }
    );
  }
}

