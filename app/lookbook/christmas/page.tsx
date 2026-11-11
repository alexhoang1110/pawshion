import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ShopNavbar from "../../../components/ShopNavbar";
import LookbookCover from "../../../components/LookbookCover";
import SeasonalBadge from "../../../components/SeasonalBadge";
import ProductCard from "../../../components/ProductCard";
import { getChristmasLooks } from "../../../data/collections";
import { effectivePrice, formatPrice } from "../../../data/products";
import styles from "../lookbook.module.css";

export const metadata: Metadata = {
  title: "Christmas Collection | Pawshion Lookbook",
  description: "The Pawshion Christmas collection: Snow Day Knit, Mistletoe Bow Tie and Starry Night Cape. Discover three festive looks in baby blue, cream and mint, and shop each look.",
};

export default function ChristmasCollectionPage() {
  const looks = getChristmasLooks();
  return <div className={styles.page}>
    <ShopNavbar active="lookbook" />
    <main className={styles.main}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/lookbook">Lookbook</Link><span>/</span><span>Christmas Collection</span></nav>
      <header className={styles.collectionIntro}>
        <div className={styles.introCopy}><SeasonalBadge /><p className={styles.eyebrow}>Pawshion / The Christmas collection</p><h1>Christmas,<br />the Pawshion<br /><span>way.</span></h1><p>For the ones who make home feel warmer.<br />Three festive looks. A palette of little joys.<br />And plenty of room to be themselves.</p><div className={styles.introActions}><a className={styles.darkButton} href="#snow-day">Turn the first page ↓</a><a className={styles.secondaryCta} href="#shop-collection">Shop the collection ↗</a></div></div>
        <div className={styles.introCover}><LookbookCover preload /><span className={styles.introStar} aria-hidden="true">✳</span></div>
      </header>

      <nav className={styles.lookIndex} aria-label="Christmas looks"><span className={styles.eyebrow}>In this issue</span>{looks.map(look => <a key={look.id} href={`#${look.id}`}><span>{look.number}</span>{look.shortName}<span aria-hidden="true">↘</span></a>)}</nav>

      <section className={styles.spreads} aria-label="Christmas collection editorial">
        {looks.map((look, index) => {
          const { product } = look;
          return <section id={look.id} key={look.id} className={styles.lookSection} aria-labelledby={`title-${look.id}`}>
            <div className={styles.spreadHeading}><span className={styles.eyebrow}>Look {look.number} / {look.mood}</span><span>{look.folio}</span></div>
            <div className={`${styles.spread} ${index % 2 ? styles.reverse : ""}`}>
              <div className={styles.photoPage}><div className={styles.pageMasthead}><span>Pawshion / Christmas</span><span>Look {look.number}</span></div><Link href={`/shop/${product.id}`} className={styles.editorialPhoto}><Image src={product.modelImage} alt={product.name + " worn by a pet"} fill sizes="(max-width: 700px) 88vw, 42vw" quality={90} /></Link><div className={styles.pageFolio}><span>{look.shortName}</span><span>{look.folio.split(" — ")[0]}</span></div></div>
              <div className={styles.editorialPage}><SeasonalBadge /><h2 id={`title-${look.id}`}>{look.title.split("\n").map((line, lineIndex) => <span key={line}>{lineIndex > 0 && <br />}{line}</span>)}</h2><p>{look.text}</p><Link className={styles.productStill} href={`/shop/${product.id}`} aria-label={`View ${product.name}`}><Image src={product.image} alt={look.shortName + " product-only view"} fill sizes="(max-width: 700px) 65vw, 280px" quality={90} /></Link><p className={styles.materialNote}>{look.detail}</p><Link className={styles.shopLook} href={`/shop/${product.id}`}><span><strong>Shop {look.shortName}</strong><small>{formatPrice(effectivePrice(product))}</small></span><span aria-hidden="true">↗</span></Link><div className={styles.pageFolio}><span>The holiday issue</span><span>{look.folio.split(" — ")[1]}</span></div></div>
            </div>
          </section>;
        })}
      </section>

      <aside className={styles.holidayNote}><span aria-hidden="true">✳</span><p>The best part of Christmas?<br /><strong>Who you share it with.</strong></p><span aria-hidden="true">✳</span></aside>

      <section id="shop-collection" className={styles.shopCollection} aria-labelledby="shop-title"><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>From the pages to their wardrobe</span><h2 id="shop-title">Make a little Christmas theirs.</h2></div><span className={styles.collectionCount}>{String(looks.length).padStart(2, "0")} seasonal pieces</span></div><div className={styles.shopGrid}>{looks.map(({ product }) => <ProductCard product={product} key={product.id} />)}</div></section>

      <section className={styles.closing}><span className={styles.eyebrow}>A lovely look starts with a comfortable fit</span><h2>Made for their moments.<br />Chosen for their shape.</h2><p>Check neck, chest and back measurements before choosing a size.</p><div><Link className={styles.darkButton} href="/size-finder">Find their perfect fit ↗</Link><Link className={styles.textLink} href="/lookbook">← Back to the lookbook</Link></div></section>
    </main>
  </div>;
}
