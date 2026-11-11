"use client";

import { useState } from "react";
import cta from "./Cta.module.css";
import styles from "../app/membership/membership.module.css";

export default function MembershipForm() {
  const [message, setMessage] = useState("");
  return <form className={styles.form} onSubmit={(event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = `Hello Pawshion,\n\nI'd like to register my interest in the Secret Paw Box membership.\n\nName: ${fields.get("name")}\nEmail: ${fields.get("email")}\nPet: ${fields.get("pet") || "Not specified"}\n\nPlease send me the membership details, availability and pricing.\nThank you!`;
    window.location.href = `mailto:hello@pawshion.com?subject=${encodeURIComponent("Secret Paw Box membership registration")}&body=${encodeURIComponent(body)}`;
    setMessage("Your email draft has been requested. Send it from your email app to complete your request. Membership is subject to confirmation from Pawshion.");
  }}>
    <h2>Join the membership</h2>
    <label>Your name <span aria-hidden="true">*</span><input name="name" autoComplete="name" required maxLength={100} /></label>
    <label>Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label>Tell us about your pet <span className={styles.optional}>(optional)</span><input name="pet" placeholder="e.g. Mochi, a Pomeranian" maxLength={200} /></label>
    <p className={styles.note}>This form opens your email app with a registration request to hello@pawshion.com. No payment is taken and membership is confirmed separately.</p>
    <button className={cta.primary} type="submit">Request Membership by Email →</button>
    <p role="status">{message}</p>
    <p className={styles.note}>Email app not opening? Contact <a href="mailto:hello@pawshion.com?subject=Secret%20Paw%20Box%20membership">hello@pawshion.com</a> with your name and pet details.</p>
  </form>;
}
