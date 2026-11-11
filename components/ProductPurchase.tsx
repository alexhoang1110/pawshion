"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "./AccountProvider";
import { addToCart } from "../data/cart";
import type { SizeLabel } from "../data/sizes";
import styles from "./ShoppingCart.module.css";

export default function ProductPurchase({ productId, sizes }: { productId: string; sizes: SizeLabel[] }) {
  const router = useRouter();
  const { account, loading } = useAccount();
  const navigating = useRef(false);
  const [buying, setBuying] = useState(false);
  const [quantity, setQuantity] = useState("1");
  const [size, setSize] = useState<SizeLabel | "">(sizes.length === 1 ? sizes[0] : "");
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);

  // Preselect the size suggested by the Size Finder (?size=M). Read after
  // mount so the product page can stay statically generated.
  useEffect(() => {
    const suggested = new URLSearchParams(window.location.search).get("size");
    const match = sizes.find((item) => item === suggested);
    if (match) queueMicrotask(() => setSize(match));
  }, [sizes]);

  return (
    <form className={styles.purchase} onSubmit={(event) => {
      event.preventDefault();
      if (navigating.current) return;
      if (!size) { setAdded(false); setMessage("Please choose a size. Check the size chart below if you are unsure."); return; }
      const buyNow = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "buy-now";
      if (buyNow && loading) return;
      try {
        addToCart(productId, size, Number(quantity));
        if (buyNow) {
          navigating.current = true;
          setBuying(true);
          setMessage("");
          router.push(account ? "/checkout" : "/account?next=%2Fcheckout#account-access");
          return;
        }
        setAdded(true);
        setMessage(`${quantity} × size ${size} added to your cart.`);
      } catch (error) {
        navigating.current = false;
        setBuying(false);
        setAdded(false);
        setMessage(error instanceof Error && /99|Size/.test(error.message) ? error.message : "Your cart could not be saved. Please allow browser storage and try again.");
      }
    }}>
      <fieldset className={styles.sizePicker}>
        <legend>Size <a href="#size-chart">Size chart ↓</a></legend>
        <div className={styles.sizeOptions}>
          {sizes.map((item) => (
            <label key={item} className={styles.sizeOption}>
              <input type="radio" name="size" value={item} checked={size === item} onChange={() => { setSize(item); setMessage(""); setAdded(false); }} />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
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
