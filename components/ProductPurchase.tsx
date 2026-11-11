"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "./AccountProvider";
import { addToCart } from "../data/cart";
import styles from "./ShoppingCart.module.css";

export default function ProductPurchase({ productId }: { productId: string }) {
  const router = useRouter();
  const { account, loading } = useAccount();
  const navigating = useRef(false);
  const [buying, setBuying] = useState(false);
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);

  return (
    <form className={styles.purchase} onSubmit={(event) => {
      event.preventDefault();
      if (navigating.current) return;
      const buyNow = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "buy-now";
      if (buyNow && loading) return;
      try {
        addToCart(productId, Number(quantity));
        if (buyNow) {
          navigating.current = true;
          setBuying(true);
          setMessage("");
          router.push(account ? "/checkout" : "/account?next=%2Fcheckout#account-access");
          return;
        }
        setAdded(true);
        setMessage(`${quantity} item${Number(quantity) === 1 ? "" : "s"} added to your cart.`);
      } catch (error) {
        navigating.current = false;
        setBuying(false);
        setAdded(false);
        setMessage(error instanceof Error && error.message.includes("99") ? error.message : "Your cart could not be saved. Please allow browser storage and try again.");
      }
    }}>
      <div className={styles.purchaseRow}>
        <label className={styles.quantity}>Quantity
          <input type="number" min="1" max="99" step="1" required value={quantity} onChange={(event) => { setQuantity(event.target.value); setMessage(""); }} />
        </label>
        <button className={styles.addToCart} type="submit" disabled={buying}>Add to Cart</button>
        <button className={styles.primary} type="submit" value="buy-now" disabled={loading || buying}>{buying ? "Please wait…" : "Buy Now"}</button>
      </div>
      <p className={styles.status} role="status">{message} {added && <Link href="/cart">View Cart →</Link>}</p>
    </form>
  );
}
