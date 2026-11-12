"use client";

import Link from "next/link";
import { useState } from "react";
import type { AccountData } from "../data/account";
import { useAccount } from "./AccountProvider";
import styles from "../app/account/account.module.css";

export default function MembershipCancellation({ membership }: { membership: AccountData["membership"] }) {
  const { action } = useAccount();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const pending = membership.status === "pending";
  const active = membership.status === "active";

  async function submit() {
    if (busy) return;
    setBusy(true); setError(""); setMessage("");
    try {
      await action(pending ? { action: "cancelGoldRequest" } : { action: "requestGoldCancellation", membershipId: membership.id });
      setMessage(pending ? "Your Gold request has been cancelled. No payment was taken. Your free Member account is still available." : "Your cancellation request has been saved for review.");
      setConfirming(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (active && membership.cancellationRequestedAt) {
    return <div className={styles.cancelled} role="status">
      <p><strong>Gold cancellation requested</strong> on {new Date(membership.cancellationRequestedAt).toLocaleDateString("en-GB", { timeZone: "Asia/Ho_Chi_Minh" })}.</p>
      <p>Your request is awaiting review. Your Gold benefits and box calendar remain active until reviewed. No refund has been issued by this request.</p>
      <p>For an update, <Link href="/contact">contact Pawshion</Link>.</p>
    </div>;
  }

  if (!pending && !active) return message ? <p role="status" className={styles.notice}>{message}</p> : null;

  return <>
    {message && <p role="status" className={styles.notice}>{message}</p>}
    {!confirming ? <div className={styles.cancelRow}>
      <button type="button" className={styles.cancelButton} onClick={() => { setConfirming(true); setError(""); setMessage(""); }}>
        {pending ? "Cancel Gold request" : "Request Gold cancellation"}
      </button>
      <span>{pending ? "No payment has been taken." : "Benefits stay active while your request is reviewed."}</span>
    </div> : <div className={styles.cancelPanel} role="group" aria-labelledby="gold-cancellation-title">
      <h3 id="gold-cancellation-title">{pending ? "Cancel your Gold request?" : "Request to cancel Gold?"}</h3>
      <p>{pending ? "This withdraws your unpaid Gold request. No refund is needed, and you will keep your free Member account and pet profiles." : "Pawshion will review your cancellation request. Your Gold benefits and scheduled boxes remain active until reviewed. Submitting this request does not issue a refund."}</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.cancelActions}>
        <button type="button" className={styles.primary} disabled={busy} onClick={submit}>{busy ? "Please wait..." : pending ? "Yes, cancel Gold request" : "Submit cancellation request"}</button>
        <button type="button" className={styles.secondary} disabled={busy} onClick={() => { setConfirming(false); setError(""); }}>Keep Gold</button>
      </div>
    </div>}
  </>;
}
