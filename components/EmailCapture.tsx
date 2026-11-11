"use client";

import { useState, type FormEvent } from "react";
import styles from "./EmailCapture.module.css";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [discountCode, setDiscountCode] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || "Unable to register right now. Please try again.");
        return;
      }

      setDiscountCode(data.discountCode || "PAWFIRST10");
    } catch {
      setError("Unable to connect to server. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!discountCode) return;
    navigator.clipboard.writeText(discountCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className={styles.wrapper} aria-label="Email newsletter">
      <div className={styles.card}>
        <h2 className={styles.heading}>Claim 10% Off Your First Fit 🐾</h2>
        <p className={styles.subtext}>
          Join the Pawshion family to receive 10% off your pet&apos;s first outfit, plus exclusive previews of seasonal collections and sizing masterclasses.
        </p>

        {error && (
          <div className={styles.errorMessage} role="alert">
            {error}
          </div>
        )}

        {discountCode ? (
          <div className={styles.successMessage} role="status">
            <p style={{ margin: "0 0 6px" }}>🎉 <strong>You&apos;re officially on the VIP list!</strong></p>
            <p style={{ margin: "0 0 10px", fontSize: "14px" }}>
              Here is your 10% welcome discount code for your first order:
            </p>
            <div>
              <span className={styles.voucherBadge}>{discountCode}</span>
            </div>
            <div>
              <button
                type="button"
                onClick={copyToClipboard}
                className={styles.secondaryButton}
              >
                {copied ? "✓ Copied to clipboard!" : "Copy Voucher Code"}
              </button>
            </div>
            <p style={{ margin: "12px 0 0", fontSize: "12px", opacity: 0.8 }}>
              Apply at checkout. Limited to 1 redemption per pet parent / email.
            </p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your email for 10% off..."
              required
              disabled={loading}
              aria-label="Email address"
            />
            <button className={styles.button} type="submit" disabled={loading}>
              {loading ? "Please wait…" : "Get 10% Off →"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
