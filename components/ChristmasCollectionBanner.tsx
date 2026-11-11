import Link from "next/link";
import { CHRISTMAS_HREF } from "../data/collections";
import styles from "./ChristmasCollectionBanner.module.css";

export default function ChristmasCollectionBanner() {
  return <aside className={styles.banner} aria-label="Christmas collection"><span className={styles.star} aria-hidden="true">✳</span><div><span className={styles.kicker}>The Christmas collection</span><p>A little festive. Completely Pawshion.</p></div><Link className={styles.cta} href={CHRISTMAS_HREF}>Explore the lookbook <span aria-hidden="true">↗</span></Link></aside>;
}
