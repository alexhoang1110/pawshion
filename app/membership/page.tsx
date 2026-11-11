import type { Metadata } from "next";
import ShopNavbar from "../../components/ShopNavbar";
import { MembershipPlans } from "../../components/AccountDashboard";
import Link from "next/link";
import styles from "../account/account.module.css";

export const metadata: Metadata = { title: "Secret Paw Box Membership | Pawshion" };

export default function MembershipPage() {
  return <div className={styles.page}>
    <ShopNavbar active="membership" />
    <main className={styles.main}>
      <header className={styles.hero}><p className={styles.eyebrow}>A little mystery. A lot of Pawshion.</p>
      <h1>Secret Paw Box</h1>
      <p>Make their birthday, Christmas and New Year a little more magical. Start with a free account, then choose Gold for three surprises made for your pet.</p></header>
      <MembershipPlans />
      <p className={styles.notice}>Already part of the family? <Link href="/account">Sign in to manage your pets and membership →</Link></p>
    </main>
  </div>;
}
