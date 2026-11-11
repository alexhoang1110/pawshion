"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useAccount } from "./AccountProvider";
import PetProfileFields, { EMPTY_PET, petDraft, petPayload, type PetDraft } from "./PetProfileFields";
import { setCartQuantity, useCart } from "../data/cart";
import { products, effectivePrice, formatPrice } from "../data/products";
import styles from "../app/account/account.module.css";

export default function CheckoutForm() {
  const { account, loading, action } = useAccount();
  const items = useCart();
  const activePet = account?.pets.find(p => p.id === account.activePetId) ?? account?.pets[0];
  const [draft, setDraft] = useState<PetDraft | null>(null);
  const value = draft ?? (activePet ? petDraft(activePet) : EMPTY_PET);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const key = useRef("");
  const total = items.reduce((sum, item) => sum + effectivePrice(products.find(p => p.id === item.productId)!) * item.quantity, 0);

  if (loading) return <p role="status">Loading your account…</p>;
  if (!account) return <div className={styles.notice}>Please <Link href="/account?next=%2Fcheckout#account-access">create an account or sign in</Link> before sending your order. Your cart will stay here.</div>;
  if (orderId) return <section className={styles.card} role="status"><h2>Order request received.</h2><p>Reference #{orderId.slice(0, 8)}. We&apos;ve saved {value.name}&apos;s profile to your account.</p><p>Pawshion will need to confirm availability, garment size and the final delivery cost. No payment has been taken.</p><Link className={styles.primary} href="/account">See My Pet &amp; Order →</Link></section>;
  if (!items.length) return <div className={styles.notice}>Your cart is empty. <Link href="/shop">Explore the shop →</Link></div>;

  return <form className={`${styles.card} ${styles.form}`} onSubmit={async event => {
    event.preventDefault();
    setBusy(true); setError("");
    const fields = new FormData(event.currentTarget);
    key.current ||= crypto.randomUUID();
    try {
      const result = await action({ action: "order", requestKey: key.current, items, pet: petPayload(value), shipping: { address: fields.get("address"), phone: fields.get("phone") } });
      setOrderId(result.orderId!);
      // The server order succeeds independently of clearing browser storage.
      try { items.forEach(item => setCartQuantity(item.productId, 0)); } catch { /* Existing cart can be cleared manually. */ }
    } catch (error) { setError(error instanceof Error ? error.message : "Unable to send your order. Please try again."); }
    finally { setBusy(false); }
  }}>
    <h2>Who are we shopping for?</h2><p className={styles.muted}>We&apos;ll save these details with your first order so next time, their wardrobe is ready for them.</p>
    {!!account.pets.length && <label>Saved pet<select value={value.id ?? ""} onChange={event => { const pet = account.pets.find(p => p.id === event.target.value); setDraft(pet ? petDraft(pet) : EMPTY_PET); }}><option value="">Add a new pet with this order</option>{account.pets.map(pet => <option value={pet.id} key={pet.id}>{pet.name} · {pet.breed}</option>)}</select></label>}
    <PetProfileFields value={value} onChange={setDraft} />
    <h2>Delivery details</h2>
    <label>Phone number *<input name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={20} /></label>
    <label>Delivery address *<input name="address" autoComplete="street-address" required maxLength={500} /></label>
    <div className={styles.checkoutSummary}>{items.map(item => { const product = products.find(p => p.id === item.productId)!; return <p key={item.productId}><span>{item.quantity} × {product.name}</span><strong>{formatPrice(effectivePrice(product) * item.quantity)}</strong></p>; })}<p><strong>Product subtotal</strong><strong>{formatPrice(total)}</strong></p></div>
    <p className={styles.muted}>Submit an order request for staff confirmation. Shipping and garment sizing will be confirmed separately. No online payment is collected.</p>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    <button className={styles.primary} type="submit" disabled={busy}>{busy ? "Sending…" : "Send Order Request & Save Pet"}</button>
  </form>;
}
