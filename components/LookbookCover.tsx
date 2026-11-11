import Image from "next/image";
import styles from "../app/lookbook/lookbook.module.css";

export default function LookbookCover({ preload = false }: { preload?: boolean }) {
  return <div className={styles.cover}>
    <div className={styles.coverMasthead}><span>Pawshion</span><span>Lookbook<br />Issue 01</span></div>
    <div className={styles.coverPhoto}><Image src="/products/christmas-snow-day-knit-worn.png" alt="A Poodle wearing the baby-blue Snow Day Christmas knit with ivory snowflakes and mint trim" fill preload={preload} sizes="(max-width: 700px) 80vw, 390px" quality={90} /></div>
    <div className={styles.coverTitle}><span>The holiday issue</span><h2>Christmas,<br />with Pawshion.</h2><span className={styles.coverStar} aria-hidden="true">✳</span></div>
    <div className={styles.coverFolio}><span>Perfect fit for every paw.</span><span>01 / 03 looks</span></div>
  </div>;
}
