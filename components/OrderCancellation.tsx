"use client";

import { useState } from "react";
import Link from "next/link";
import { useAccount } from "./AccountProvider";
import type { AccountOrder } from "../data/account";
import { formatPrice } from "../data/products";
import { REFUND_WINDOW } from "../data/order-policy";
import styles from "../app/account/account.module.css";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });

function refundNote(order: AccountOrder) {
  if (order.paymentState === "paid") return `You paid ${formatPrice(order.total)} by ${order.paymentMethod}. We will refund the full amount to the same e-wallet within ${REFUND_WINDOW}.`;
  if (order.paymentState === "unverified") return `If your bank transfer of ${formatPrice(order.total)} has already reached us, we will refund it to the same bank account within ${REFUND_WINDOW}.`;
  return "No payment has been taken for this Cash on Delivery order, so there is nothing to refund.";
}

export default function OrderCancellation({ order, email }: { order: AccountOrder; email: string }) {
  const { action } = useAccount();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const reference = order.id.slice(0, 8).toUpperCase();

  if (order.cancellation) {
    return (
      <div className={styles.cancelled} role="status">
        <p><strong>Order cancelled</strong> on {formatDate(order.cancellation.cancelledAt)}.</p>
        <p>Refund: {order.cancellation.refundStatus}{order.cancellation.refundAmount > 0 ? ` · ${formatPrice(order.cancellation.refundAmount)} to your original payment method within ${REFUND_WINDOW}` : ""}.</p>
        {result && <p>{result}</p>}
      </div>
    );
  }
  if (!order.cancellable) return null;

  async function cancel() {
    if (busy) return;
    setBusy(true); setError("");
    try {
      const response = await action({ action: "cancelOrder", orderId: order.id });
      const status = response.cancellation?.emailStatus;
      setResult(status === "sent"
        ? `A confirmation email has been sent to ${email}.`
        : `We could not send the confirmation email to ${email} right now. Your order is still cancelled. Contact hello@pawshion.com if you need a written confirmation.`);
      setConfirming(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not cancel this order. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!confirming) {
    return (
      <div className={styles.cancelRow}>
        <button type="button" className={styles.cancelButton} onClick={() => { setConfirming(true); setError(""); }}>Cancel order</button>
        <span>You can cancel until your order ships.</span>
      </div>
    );
  }

  return (
    <div className={styles.cancelPanel} role="group" aria-labelledby={`cancel-title-${order.id}`}>
      <h3 id={`cancel-title-${order.id}`}>Cancel order #{reference}?</h3>
      <p>This cannot be undone. {refundNote(order)}</p>
      <p>We will send a confirmation to <strong>{email}</strong>.</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.cancelActions}>
        <button type="button" className={styles.primary} onClick={cancel} disabled={busy}>{busy ? "Cancelling…" : "Yes, cancel this order"}</button>
        <button type="button" className={styles.secondary} onClick={() => { setConfirming(false); setError(""); }} disabled={busy}>Keep my order</button>
      </div>
      <p className={styles.muted}>Need a different size instead? <Link href="/returns">See our exchange policy</Link>.</p>
    </div>
  );
}
