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
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "ewallet" | "transfer">("cod");
  const key = useRef("");
  const total = items.reduce((sum, item) => sum + effectivePrice(products.find(p => p.id === item.productId)!) * item.quantity, 0);

  if (loading) return <p role="status">Loading your account…</p>;
  if (!account) return <div className={styles.notice}>Please <Link href="/account?next=%2Fcheckout#account-access">create an account or sign in</Link> before sending your order. Your cart will stay here.</div>;
  
  if (orderId) return (
    <section className={styles.card} role="status">
      <h2>🎉 Order Request Confirmed!</h2>
      <p>Reference <strong>#{orderId.slice(0, 8).toUpperCase()}</strong>. We&apos;ve saved <strong>{value.name}</strong>&apos;s sizing profile to your account.</p>
      
      {/* Order Tracking Progress */}
      <div style={{ margin: "24px 0", padding: "20px", background: "#FFFBEB", borderRadius: "16px", border: "2px solid #1e1e1e" }}>
        <h3 style={{ margin: "0 0 12px", fontSize: "16px", fontWeight: "bold" }}>📦 Order Tracking Status</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#1e1e1e", fontWeight: "bold" }}>
            <span>✓</span> <span>1. Order Placed · Payment: {paymentMethod === "cod" ? "Cash on Delivery (COD)" : paymentMethod === "ewallet" ? "E-Wallet (MoMo/ZaloPay)" : "VietQR Transfer"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#1e1e1e" }}>
            <span>●</span> <span>2. Breed &amp; Size Check · Verifying {value.name}&apos;s profile for perfect fit</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#1e1e1e66" }}>
            <span>○</span> <span>3. Tailored Packing · Eco-friendly pet-safe parcel</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#1e1e1e66" }}>
            <span>○</span> <span>4. Dispatch &amp; Doorstep Delivery</span>
          </div>
        </div>
      </div>

      {/* Review Request */}
      <div style={{ margin: "20px 0", padding: "16px", background: "rgb(0 200 150 / 12%)", borderRadius: "12px", border: "1px solid #00c896" }}>
        <p style={{ margin: 0, fontSize: "14px", color: "#1e1e1e" }}>
          📸 <strong>Review &amp; Share Request:</strong> Snap a photo of {value.name} in their new fit when delivered! Tag <strong>@pawshion</strong> or leave a review to receive <strong>50,000 VND</strong> off your next order.
        </p>
      </div>

      <p className={styles.muted}>Our team will contact your phone to confirm size availability and schedule delivery. No charge before confirmation.</p>
      <Link className={styles.primary} href="/account">See My Pet &amp; Orders →</Link>
    </section>
  );

  if (!items.length) return <div className={styles.notice}>Your cart is empty. <Link href="/shop">Explore the shop →</Link></div>;
  if (items.some(item => !item.size)) return <div className={styles.notice}>Please <Link href="/cart">choose a size for every item in your cart</Link> before sending your order.</div>;

  return (
    <form className={`${styles.card} ${styles.form}`} onSubmit={async event => {
      event.preventDefault();
      setBusy(true); setError("");
      const fields = new FormData(event.currentTarget);
      key.current ||= crypto.randomUUID();
      try {
        const result = await action({ 
          action: "order", 
          requestKey: key.current, 
          items, 
          pet: petPayload(value), 
          shipping: { 
            address: fields.get("address"), 
            phone: fields.get("phone"),
            paymentMethod 
          } 
        });
        setOrderId(result.orderId!);
        try { items.forEach(item => setCartQuantity(item.productId, item.size, 0)); } catch { /* cleared */ }
      } catch (error) { 
        setError(error instanceof Error ? error.message : "Unable to send your order. Please try again."); 
      } finally { 
        setBusy(false); 
      }
    }}>
      <h2>Who are we shopping for?</h2>
      <p className={styles.muted}>We&apos;ll save these details with your first order so next time, their wardrobe is ready for them.</p>
      
      {!!account.pets.length && (
        <label>Saved pet
          <select value={value.id ?? ""} onChange={event => { 
            const pet = account.pets.find(p => p.id === event.target.value); 
            setDraft(pet ? petDraft(pet) : EMPTY_PET); 
          }}>
            <option value="">Add a new pet with this order</option>
            {account.pets.map(pet => <option value={pet.id} key={pet.id}>{pet.name} · {pet.breed}</option>)}
          </select>
        </label>
      )}

      <PetProfileFields value={value} onChange={setDraft} />

      <h2>Delivery details</h2>
      <label>Phone number *
        <input name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={20} placeholder="e.g. 090 123 4567" />
      </label>
      <label>Delivery address *
        <input name="address" autoComplete="street-address" required maxLength={500} placeholder="House number, Street, Ward, District, City" />
      </label>

      <h2>Payment Method</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", margin: "8px 0 16px" }}>
        <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: paymentMethod === "cod" ? "2px solid #00c896" : "2px solid #1e1e1e20", borderRadius: "12px", background: paymentMethod === "cod" ? "rgb(0 200 150 / 12%)" : "#FFFBEF", cursor: "pointer" }}>
          <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
          <div>
            <strong style={{ display: "block", fontSize: "14px" }}>💵 Cash on Delivery (COD)</strong>
            <small style={{ color: "#1e1e1e80" }}>Check your items before paying</small>
          </div>
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: paymentMethod === "ewallet" ? "2px solid #00c896" : "2px solid #1e1e1e20", borderRadius: "12px", background: paymentMethod === "ewallet" ? "rgb(0 200 150 / 12%)" : "#FFFBEF", cursor: "pointer" }}>
          <input type="radio" name="payment" value="ewallet" checked={paymentMethod === "ewallet"} onChange={() => setPaymentMethod("ewallet")} />
          <div>
            <strong style={{ display: "block", fontSize: "14px" }}>📱 E-Wallet (MoMo / ZaloPay)</strong>
            <small style={{ color: "#1e1e1e80" }}>Scan the QR code for quick payment</small>
          </div>
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px", border: paymentMethod === "transfer" ? "2px solid #00c896" : "2px solid #1e1e1e20", borderRadius: "12px", background: paymentMethod === "transfer" ? "rgb(0 200 150 / 12%)" : "#FFFBEF", cursor: "pointer" }}>
          <input type="radio" name="payment" value="transfer" checked={paymentMethod === "transfer"} onChange={() => setPaymentMethod("transfer")} />
          <div>
            <strong style={{ display: "block", fontSize: "14px" }}>🏦 VietQR Bank Transfer</strong>
            <small style={{ color: "#1e1e1e80" }}>Automatic confirmation, 24/7</small>
          </div>
        </label>
      </div>

      <div className={styles.checkoutSummary}>
        {items.map(item => { 
          const product = products.find(p => p.id === item.productId)!; 
          return (
            <p key={`${item.productId}-${item.size}`}>
              <span>{item.quantity} × {product.name} · Size {item.size}</span>
              <strong>{formatPrice(effectivePrice(product) * item.quantity)}</strong>
            </p>
          ); 
        })}
        <p><strong>Product subtotal</strong><strong>{formatPrice(total)}</strong></p>
      </div>

      <p className={styles.muted}>Submit an order request. Sizing and delivery address will be confirmed by our team. No charge before final confirmation.</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <button className={styles.primary} type="submit" disabled={busy}>
        {busy ? "Sending…" : "Place Order & Save Pet Profile"}
      </button>
    </form>
  );
}
