"use client";

import { useState, type FormEvent } from "react";
import { useAccount } from "./AccountProvider";
import styles from "../app/account/account.module.css";

export default function PasswordResetForm({ token, onComplete, onCancel }: { token: string; onComplete: () => void; onCancel: () => void }) {
  const { action } = useAccount();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    if (fields.get("password") !== fields.get("confirmPassword")) { setError("Passwords do not match. Please try again."); return; }
    setBusy(true); setError("");
    try { await action({ action: "resetPassword", token, password: fields.get("password") }); onComplete(); }
    catch (error) { setError(error instanceof Error ? error.message : "Unable to reset your password. Please try again."); }
    finally { setBusy(false); }
  }
  return <section className={styles.authCard} id="account-access">
    <form className={styles.form} onSubmit={submit}>
      <h2>Create a new password</h2>
      <p>Choose a new password for your account. You will need to sign in again on all devices.</p>
      <label>New password<input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={128} /></label>
      <label>Confirm new password<input name="confirmPassword" type="password" autoComplete="new-password" required minLength={8} maxLength={128} /></label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.primary} type="submit" disabled={busy}>{busy ? "Updating…" : "Update Password"}</button>
      <button className={styles.textButton} type="button" onClick={onCancel} disabled={busy}>Request a new reset link</button>
    </form>
  </section>;
}
