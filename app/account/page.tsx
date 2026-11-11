import type { Metadata } from "next";
import { Suspense } from "react";
import ShopNavbar from "../../components/ShopNavbar";
import AccountDashboard from "../../components/AccountDashboard";
import styles from "./account.module.css";

export const metadata: Metadata = { title: "Your Account & Membership | Pawshion" };

export default function AccountPage() {
  return <div className={styles.page}><ShopNavbar active="account" /><main className={styles.main}><Suspense fallback={<p role="status">Loading your account…</p>}><AccountDashboard /></Suspense></main></div>;
}
