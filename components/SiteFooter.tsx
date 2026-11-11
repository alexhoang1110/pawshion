import Image from "next/image";
import Link from "next/link";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={styles.footerBrand}>
      <Link href="/" aria-label="Pawshion home"><Image src="/pawshion-logo.png" alt="Pawshion" width={240} height={120} /></Link>
    </div>
    <div><h2>Explore Pawshion</h2><Link href="/shop">Shop the collection</Link><Link href="/lookbook">The lookbook</Link><Link href="/lookbook/christmas">Christmas collection</Link><Link href="/size-finder">Find their size</Link><Link href="/about">Our story</Link></div>
    <div><h2>A little more</h2><Link href="/blog">The Pawshion Post</Link><Link href="/account">Your account</Link><a href="mailto:hello@pawshion.com">Say hello ↗</a></div>
    <div><h2>Help &amp; Info</h2><Link href="/faq">FAQ</Link><Link href="/shipping">Shipping Info</Link><Link href="/returns">Return Policy</Link><Link href="/contact">Contact Us</Link></div>
    <p className={styles.footerNote}>Pawshion · Perfect fit for every paw.</p>
    <Image className={styles.footerPaw} src="/blue paw.png" alt="" width={130} height={130} />
  </footer>;
}
