import type { Metadata } from "next";
import ShopNavbar from "../../components/ShopNavbar";
import CheckoutForm from "../../components/CheckoutForm";
import styles from "../account/account.module.css";

export const metadata: Metadata = { title: "Order Request | Pawshion" };

export default function CheckoutPage() {
  return <div className={styles.page}><ShopNavbar active="cart" /><main className={`${styles.main} ${styles.checkout}`}><header className={styles.hero}><p className={styles.eyebrow}>Their next favourite</p><h1>A little Pawshion, for them.</h1></header><CheckoutForm /></main></div>;
}
