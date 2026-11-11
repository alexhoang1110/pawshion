import { AccountError } from "./accounts";
import { database, transaction } from "./database";
import { sendEmail, type EmailStatus } from "./email";
import { CANCELLABLE_STATUSES, CANCELLED_STATUS, REFUND_WINDOW, methodOf, paymentInfo, refundStatusFor, type PaymentState } from "../../data/order-policy";
import { formatPrice } from "../../data/products";
import type { OrderLine } from "../../data/account";


type OrderRow = { id: string; account_id: string; pet_name: string; lines: string; total: number; shipping: string; status: string; created_at: string };

const reference = (id: string) => id.slice(0, 8).toUpperCase();
const vietnamTime = (iso: string) => new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" }).format(new Date(iso));

function refundParagraph(state: PaymentState, method: string, total: number) {
  const amount = formatPrice(total);
  if (state === "paid") {
    return `Refund information\nYou paid ${amount} by ${method}. We will refund the full ${amount} to the same e-wallet account within ${REFUND_WINDOW}. You do not need to do anything. If the money has not arrived after ${REFUND_WINDOW}, reply to this email or contact hello@pawshion.com with your order reference.`;
  }
  if (state === "unverified") {
    return `Refund information\nYou chose ${method}. If your transfer of ${amount} has already reached us, we will refund the full amount to the bank account it came from within ${REFUND_WINDOW}. If you did not make the transfer, there is nothing more to do.`;
  }
  return `Payment\nThis order was Cash on Delivery, so no payment was taken and there is nothing to refund.`;
}

export function cancellationEmail(input: { name: string; order: OrderRow; cancelledAt: string; state: PaymentState; method: string }) {
  const { name, order, cancelledAt, state, method } = input;
  const lines = (JSON.parse(order.lines) as OrderLine[])
    .map(line => `- ${line.quantity} × ${line.name}${line.size ? ` · Size ${line.size}` : ""}: ${formatPrice(line.price * line.quantity)}`)
    .join("\n");
  const subject = `Your Pawshion order #${reference(order.id)} has been cancelled`;
  const text = [
    `Hi ${name},`,
    `As you requested, we have cancelled your Pawshion order #${reference(order.id)} for ${order.pet_name}.`,
    `Order placed: ${vietnamTime(order.created_at)}\nCancelled: ${vietnamTime(cancelledAt)}`,
    `Items\n${lines}\nOrder total: ${formatPrice(order.total)}`,
    refundParagraph(state, method, order.total),
    `If you did not cancel this order, please contact us right away at hello@pawshion.com.`,
    `With love,\nThe Pawshion team`,
  ].join("\n\n");
  return { subject, text };
}

export type CancellationResult = { orderId: string; emailStatus: EmailStatus; refundStatus: string; paymentState: PaymentState };

export async function cancelOrder(account: { id: string; name: string; email: string }, orderId: string): Promise<CancellationResult> {
  const db = database();
  const cancelledAt = new Date().toISOString();
  const order = await transaction(async () => {
    // The status condition makes the update atomic: a second, concurrent
    // request finds no row and is rejected below.
    const updated = (await db.prepare(`UPDATE orders SET status = ? WHERE id = ? AND account_id = ? AND status IN (${CANCELLABLE_STATUSES.map(() => "?").join(", ")}) RETURNING *`)
      .get(CANCELLED_STATUS, orderId, account.id, ...CANCELLABLE_STATUSES)) as OrderRow | undefined;
    if (!updated) {
      const existing = (await db.prepare("SELECT status FROM orders WHERE id = ? AND account_id = ?").get(orderId, account.id)) as { status: string } | undefined;
      if (!existing) throw new AccountError("Order not found.", 404);
      if (existing.status === CANCELLED_STATUS) throw new AccountError("This order has already been cancelled.", 409);
      throw new AccountError("This order has already left our studio and can no longer be cancelled. Please see our Return Policy or contact hello@pawshion.com.", 409);
    }
    const state = paymentInfo(methodOf(updated.shipping)).state;
    await db.prepare("INSERT INTO order_cancellations (order_id, account_id, cancelled_at, refund_amount, refund_status, email_status) VALUES (?, ?, ?, ?, ?, ?)")
      .run(updated.id, account.id, cancelledAt, state === "unpaid" ? 0 : updated.total, refundStatusFor(state), "pending");
    return updated;
  });

  const payment = paymentInfo(methodOf(order.shipping));
  const message = cancellationEmail({ name: account.name, order, cancelledAt, state: payment.state, method: payment.label });
  const emailStatus = await sendEmail({ to: account.email, ...message });
  // Recorded so the team can follow up on confirmations that were not delivered.
  await db.prepare("UPDATE order_cancellations SET email_status = ? WHERE order_id = ?").run(emailStatus, order.id);
  return { orderId: order.id, emailStatus, refundStatus: refundStatusFor(payment.state), paymentState: payment.state };
}
