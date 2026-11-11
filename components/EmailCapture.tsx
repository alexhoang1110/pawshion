"use client";

import { useState, type FormEvent } from "react";
import styles from "./EmailCapture.module.css";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section className={styles.wrapper} aria-label="Email newsletter">
      <div className={styles.card}>
        <h2 className={styles.heading}>Stay in the loop 🐾</h2>
        <p className={styles.subtext}>
          Get 10% off your first pet fit! Plus early access to seasonal collections, sizing masterclasses, and secret drops.
        </p>
        {subscribed ? (
          <div className={styles.successMessage} role="status">
            🎉 Yay! You&apos;re on the list. Use code <strong>PAWFIRST10</strong> for 10% off your first checkout!
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for 10% off..."
              required
              aria-label="Email address"
            />
            <button className={styles.button} type="submit">
              Claim 10% Off
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
