"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ShopNavbar from "./ShopNavbar";
import { BLOG_CATEGORIES, blogArticles, blogHref, blogReadTime, type BlogCategory } from "../data/blog";
import styles from "../app/blog/blog.module.css";

export default function BlogJournal() {
  const [category, setCategory] = useState<BlogCategory | "All">("All");
  const stories = category === "All" ? blogArticles : blogArticles.filter(article => article.category === category);
  const featured = blogArticles[0];
  const spotlight = blogArticles[2];

  return <div className={styles.page}>
    <div className={styles.paper}>
      <ShopNavbar active="blog" />
      <main id="blog-top" className={styles.journal}>
        <header className={styles.masthead}>
          <div className={styles.mastheadLine}><span>A journal for modern pet parents</span><span>Style. Comfort. A little joy.</span></div>
          <p className={styles.eyebrow}>Good reads. Happy paws.</p>
          <h1>The Pawshion <span>Post<span className={styles.titleStar} aria-hidden="true">✳</span></span></h1>
          <p className={styles.mastheadIntro}>A little inspiration for life with your furry boss.</p>
          <Image className={styles.mastheadPaw} src="/green paw.png" alt="" width={100} height={100} />
        </header>

        <nav className={styles.topics} aria-label="Blog categories">
          <span className={styles.topicsLabel}>Pick your read</span>
          {(["All", ...BLOG_CATEGORIES] as const).map(topic => <button key={topic} type="button" aria-pressed={category === topic} onClick={() => setCategory(topic)} className={category === topic ? styles.activeTopic : styles.topic}>{topic}</button>)}
        </nav>

        <section className={styles.leadSection} aria-label="Editor's picks">
          <Link href={blogHref(featured)} className={styles.leadStory}>
            <div className={styles.leadCopy}>
              <span className={styles.kicker}>The comfort edit / 01</span>
              <span className={styles.categoryLabel}>{featured.category}</span>
              <h2>{featured.title}</h2>
              <span className={styles.readLink}>Read the guide <span aria-hidden="true">↗</span></span>
              <span className={styles.byline}>By the Pawshion team · {blogReadTime(featured)}</span>
            </div>
            <div className={styles.leadVisual}>
              <Image src={featured.image} alt={featured.imageAlt} width={1676} height={624} preload sizes="(max-width: 800px) 95vw, 52vw" quality={90} />
              <div className={styles.leadCaption}><span>A good fit changes everything.</span><p>Three simple measurements. More room to play, stretch and be themselves.</p><Image src="/green bow.png" alt="" width={72} height={72} /></div>
            </div>
          </Link>
          <aside className={styles.featuredAside}>
            <h2>On our reading list <span aria-hidden="true">↘</span></h2>
            {blogArticles.slice(1).map((article, index) => <Link className={styles.featuredItem} href={blogHref(article)} key={article.slug}>
              <span className={styles.featuredNumber}>0{index + 2}</span>
              <div><Image src={article.image} alt="" width={320} height={120} sizes="(max-width: 800px) 30vw, 220px" /><span className={styles.kicker}>{article.category}</span><h3>{article.shortTitle}</h3></div>
            </Link>)}
          </aside>
        </section>

        <section className={styles.latest} aria-labelledby="latest-title">
          <div className={styles.sectionHeading}><h2 id="latest-title">{category === "All" ? "Fresh from the journal" : category}<span aria-hidden="true"> ↗</span></h2><p role="status">{stories.length} {stories.length === 1 ? "story" : "stories"} to get your tail wagging</p></div>
          <div className={styles.storyGrid}>
            {stories.map((article, index) => <article className={styles.storyCard} key={article.slug}>
              <Link href={blogHref(article)} className={styles.storyImageLink} tabIndex={-1} aria-hidden="true"><Image src={article.image} alt="" width={1676} height={624} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 45vw, 24vw" quality={90} /></Link>
              <div className={styles.storyMeta}><span>{article.category}</span><span>{blogReadTime(article)}</span></div>
              <h3><Link href={blogHref(article)}>{article.title}</Link></h3>
              <p>{article.excerpt}</p>
              <Link className={styles.readLink} href={blogHref(article)} aria-label={`Read ${article.title}`}>Read story <span aria-hidden="true">↗</span></Link>
              <span className={styles.cardNumber} aria-hidden="true">/ 0{index + 1}</span>
            </article>)}
          </div>
        </section>

        <section className={styles.spotlight} aria-labelledby="spotlight-title">
          <div className={styles.spotlightCopy}><span className={styles.kicker}>Small choices, made with care</span><h2 id="spotlight-title">A little style.<br />A lot of heart.</h2><p>Soft textures, thoughtful choices, and comfort that comes first. Get to know the fabrics behind a considered pet wardrobe.</p><Link className={styles.darkButton} href={blogHref(spotlight)}>Explore the fabric guide <span aria-hidden="true">↗</span></Link></div>
          <div className={styles.spotlightVisual}><span className={styles.spotlightSticker}>Softer moments.<br />Thoughtful choices.</span><Image src={spotlight.image} alt={spotlight.imageAlt} width={1676} height={624} sizes="(max-width: 800px) 95vw, 57vw" quality={90} /><p>The thoughtful wardrobe edit <span aria-hidden="true">✳</span> Sustainability</p></div>
        </section>

        <section className={styles.fitCta} aria-labelledby="fit-title"><Image src="/blue beige paw.png" alt="" width={84} height={84} /><div><p className={styles.kicker}>From a good read to a great fit</p><h2 id="fit-title">Ready for their next favourite?</h2><p>A little know-how. A look that feels like them.</p></div><div className={styles.ctaLinks}><Link className={styles.darkButton} href="/shop">Shop Pawshion ↗</Link><Link className={styles.secondaryCta} href="/size-finder">Find the perfect fit →</Link></div></section>
      </main>
    </div>
  </div>;
}
