import type { Metadata } from "next";
import ShopNavbar from "../../components/ShopNavbar";
import SizeFinderForm from "../../components/SizeFinderForm";
import styles from "./size-finder.module.css";

export const metadata: Metadata = {
  title: "Size Finder | Pawshion",
  description: "Tell us your pet's type and breed to discover Pawshion clothing and accessories suited to their shape.",
};

export default function SizeFinderPage() {
  return (
    <div className={styles.page}>
      <ShopNavbar active="size-finder" />
      <main className={styles.main}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>A little fit check. A lot more comfort.</span>
          <h1>Find your pet&apos;s fit.</h1>
          <p>Tell us a little about your companion. We&apos;ll find Pawshion pieces for their breed, their shape, and their everyday adventures.</p>
          <div className={styles.steps} aria-label="How it works">
            <span><b>1</b> Tell us about your pet</span>
            <span><b>2</b> Meet their matches and sizes</span>
          </div>
        </header>
        <SizeFinderForm />
      </main>
    </div>
  );
}
