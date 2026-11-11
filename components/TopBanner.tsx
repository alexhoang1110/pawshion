import Link from "next/link";
import styles from "./TopBanner.module.css";

export default function TopBanner() {
  return (
    <aside className={styles.ribbon} aria-label="Pawshion Christmas collection">
      <span>Pawshion · The perfect fit for every paw</span>
      <span className={styles.invitation}>A little Christmas. A lot of Pawshion. <Link href="/lookbook/christmas">Explore the collection →</Link></span>
      <div className={styles.dots} aria-hidden="true">
        <span /><span /><span />
      </div>
    </aside>
  );
}
