import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShopNavbar from "../../../components/ShopNavbar";
import { blogArticles, blogHref, blogReadTime } from "../../../data/blog";
import styles from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogArticles.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find(item => item.slug === slug);
  if (!article) notFound();
  return {
    title: `${article.title} | The Pawshion Post`,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, type: "article" },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find(item => item.slug === slug);
  if (!article) notFound();
  const related = blogArticles.filter(item => item.slug !== slug);

  return <div className={styles.page}><div className={styles.paper}>
    <ShopNavbar active="blog" />
    <main className={styles.article}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blog">The Pawshion Post</Link><span aria-hidden="true">/</span><span>{article.category}</span></nav>
      <article>
        <header className={styles.articleHeader}>
          <span className={styles.articleCategory}>{article.category}</span>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
          <div className={styles.articleByline}><span>Words by the Pawshion team</span><span aria-hidden="true">✳</span><span>{blogReadTime(article)}</span></div>
        </header>
        <figure className={styles.articleBanner}><Image src={article.image} alt={article.imageAlt} width={article.slug === "gifts-for-modern-pet-parents" ? 1705 : 1676} height={624} sizes="(max-width: 800px) 90vw, 1200px" quality={90} preload /><figcaption>{article.shortTitle}</figcaption></figure>
        <div className={styles.articleColumns}>
          <nav className={styles.contents} aria-label="In this article"><h2>In this story</h2><ol>{article.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol><Link href="/blog">← Back to the journal</Link></nav>
          <div className={styles.articleBody}>
            <p className={styles.introduction}>{article.introduction}</p>
            {article.sections.map(section => <section className={styles.articleSection} id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.note && <aside className={styles.articleNote}><strong>A little fit tip</strong><p>{section.note}</p></aside>}
              {section.sizeChart && <table className={styles.sizeTable}><caption className={styles.kicker}>General weight guide · always check garment measurements</caption><thead><tr><th scope="col">Size</th><th scope="col">Weight guide</th><th scope="col">Examples from the guide</th></tr></thead><tbody>
                <tr><th scope="row">S</th><td>1.5–4 kg</td><td>Chihuahua, Pomeranian, toy Poodle, Siamese, Munchkin</td></tr>
                <tr><th scope="row">M</th><td>4–7 kg</td><td>Poodle, miniature Dachshund, most adult cats</td></tr>
                <tr><th scope="row">L</th><td>7–18 kg</td><td>Corgi, Beagle, Border Collie</td></tr>
                <tr><th scope="row">XL</th><td>18–40 kg</td><td>Siberian Husky, Golden Retriever, Labrador, Doberman</td></tr>
              </tbody></table>}
              {section.link && <Link href={section.link.href}>{section.link.label} <span aria-hidden="true">↗</span></Link>}
            </section>)}
            <aside className={styles.articleTakeaway}><span className={styles.kicker}>One thing to take with you</span><blockquote>{article.takeaway}</blockquote><Link className={styles.darkButton} href={article.cta.href}>{article.cta.label} ↗</Link></aside>
            <Link className={styles.textLink} href="/blog">← More good reads from Pawshion</Link>
          </div>
        </div>
      </article>
      <section className={styles.related} aria-labelledby="related-title"><div className={styles.sectionHeading}><h2 id="related-title">Stay a little longer ↗</h2><p>There’s more good company here.</p></div><div className={styles.relatedGrid}>{related.map(item => <Link href={blogHref(item)} key={item.slug}><Image src={item.image} alt={item.imageAlt} width={1676} height={624} sizes="(max-width: 500px) 90vw, 30vw" /><span className={styles.kicker}>{item.category}</span><h3>{item.title}</h3><p>{blogReadTime(item)} · Read story ↗</p></Link>)}</div></section>
    </main>
  </div></div>;
}
