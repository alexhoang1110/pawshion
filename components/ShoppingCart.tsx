"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { setCartQuantity, useCart } from "../data/cart";
import { products, effectivePrice, formatPrice } from "../data/products";
import styles from "./ShoppingCart.module.css";

export default function ShoppingCart() {
  const items = useCart();
  const [error, setError] = useState("");
  const total = items.reduce((sum, item) => sum + effectivePrice(products.find((p) => p.id === item.productId)!) * item.quantity, 0);
  function update(id: string, quantity: number) {
    try { setCartQuantity(id, quantity); setError(""); }
    catch { setError("Your changes could not be saved. Please allow browser storage and try again."); }
  }

  return (
    <div className={styles.cart}>
      <p role="alert">{error}</p>
      {items.length === 0 ? <div className={styles.empty}><h2>Your cart is waiting for a little Pawshion.</h2><p>Find a new favourite for your pet.</p><Link className={styles.primary} href="/shop">Explore the Shop</Link></div> : <>
        <ul className={styles.items}>
          {items.map(({ productId, quantity }) => {
            const product = products.find((p) => p.id === productId)!;
            return <li className={styles.item} key={productId}>
              <Link href={`/shop/${productId}`}><Image className={styles.photo} src={product.modelImage} alt={product.name} width={120} height={150} /></Link>
              <div className={styles.details}><Link className={styles.productName} href={`/shop/${productId}`}>{product.name}</Link><p>{formatPrice(effectivePrice(product))} each</p>
                <div className={styles.controls} aria-label={`Quantity for ${product.name}`}>
                  <button type="button" disabled={quantity <= 1} aria-label={`Decrease quantity of ${product.name}`} onClick={() => update(productId, quantity - 1)}>−</button>
                  <span aria-label={`Quantity: ${quantity}`}>{quantity}</span>
                  <button type="button" disabled={quantity >= 99} aria-label={`Increase quantity of ${product.name}`} onClick={() => update(productId, quantity + 1)}>+</button>
                  <button type="button" className={styles.remove} aria-label={`Remove ${product.name}`} onClick={() => update(productId, 0)}>Remove</button>
                </div>
              </div>
              <strong className={styles.lineTotal}>{formatPrice(effectivePrice(product) * quantity)}</strong>
            </li>;
          })}
        </ul>
        <div className={styles.summary}><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><p>Shipping is not included. Send an order request to save your pet and confirm the fit with Pawshion.</p><Link className={styles.primary} href="/checkout">Continue to Order →</Link><Link className={styles.continueShopping} href="/shop">Continue Shopping</Link></div>
      </>}
    </div>
  );
}
