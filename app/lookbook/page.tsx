import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ShopNavbar from "../../components/ShopNavbar";
import LookbookCover from "../../components/LookbookCover";
import SeasonalBadge from "../../components/SeasonalBadge";
import { CHRISTMAS_HREF, getChristmasLooks } from "../../data/collections";
import styles from "./lookbook.module.css";

export const metadata: Metadata = {
  title: "The Lookbook | Pawshion",
  description: "Little looks, big memories. Explore the Pawshion Christmas collection through our seasonal pet fashion lookbook.",
};

export default function LookbookPage() {
  const looks = getChristmasLooks();
  return <div className={styles.page}>
    <ShopNavbar active="lookbook" />
    <main className={styles.main}>
      <header className={styles.indexHeader}><span className={styles.eyebrow}>The Pawshion wardrobe, in stories</span><div><h1>The Lookbook<span aria-hidden="true">✳</span></h1><p>Little looks.<br />Big memories.</p></div><p>Seasonal stories for your favourite little companion.<br />Take a look. Find a feeling. Make it theirs.</p></header>

      <section className={styles.collectionFeature} aria-labelledby="christmas-feature-title">
        <Link className={styles.coverStage} href={CHRISTMAS_HREF} aria-label="Open the Pawshion Christmas collection"><LookbookCover preload /><span className={styles.coverShadow} aria-hidden="true" /></Link>
        <div className={styles.featureCopy}><SeasonalBadge /><span className={styles.eyebrow}>Collection 01 / The holiday issue</span><h2 id="christmas-feature-title">A little festive.<br />Completely<br /><span>Pawshion.</span></h2><p>Cozy knits. Tiny stars. A bow for the family photo. Meet a Christmas collection made for the ones who make every day feel a little brighter.</p><div className={styles.palette} aria-label="Collection palette: baby blue, cream, mint and yellow"><i /><i /><i /><i /><span>Our kind of Christmas.</span></div><Link className={styles.darkButton} href={CHRISTMAS_HREF}>Open the Christmas lookbook <span aria-hidden="true">↗</span></Link><span className={styles.featureFootnote}>3 looks · Clothing & accessories · Dogs & cats</span></div>
      </section>

      <section className={styles.previewSection} aria-labelledby="inside-title"><div className={styles.sectionHeading}><h2 id="inside-title">A peek inside the holiday issue</h2><Link href={CHRISTMAS_HREF}>View the full story ↗</Link></div><div className={styles.previewGrid}>{looks.map(look => {
        const { product } = look;
        return <Link href={`${CHRISTMAS_HREF}#${look.id}`} className={styles.previewCard} key={look.id}><div className={styles.previewPhoto}><Image src={product.modelImage} alt={product.name + " worn by a pet"} fill sizes="(max-width: 600px) 90vw, 30vw" /></div><div><span className={styles.eyebrow}>Look {look.number}</span><h3>{look.shortName}</h3><span className={styles.smallArrow} aria-hidden="true">↗</span></div></Link>;
      })}</div></section>

      <section className={styles.closing}><span className={styles.eyebrow}>Everyday looks, too</span><h2>There’s a little Pawshion<br />for every kind of day.</h2><div><Link className={styles.darkButton} href="/shop">Explore the whole wardrobe ↗</Link><Link className={styles.secondaryCta} href="/size-finder">Find their fit →</Link></div></section>
    </main>
  </div>;
}
