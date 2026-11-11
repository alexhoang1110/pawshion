import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";
import PersonalizedProducts from "../components/PersonalizedProducts";
import ChristmasCollectionBanner from "../components/ChristmasCollectionBanner";
import ReviewsSection from "../components/ReviewsSection";
import GruntValueProps from "../components/GruntValueProps";
import EmailCapture from "../components/EmailCapture";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.frame}>
        <nav aria-label="Main navigation" className={styles.navigation}>
          {/* Left nav links — aligned to site architecture */}
          <ul className={styles.navLinks}>
            <li>
              <Link
                href="/"
                className="border border-[#1e1e1e]/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#1e1e1e] hover:bg-[#1e1e1e] hover:text-[#FFFBEB] transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/shop"
                className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                href="/size-finder"
                className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                Size&nbsp;Finder
              </Link>
            </li>
            <li>
              <Link
                href="/lookbook"
                className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                Lookbook
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                href="/account"
                className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                Account
              </Link>
            </li>
          </ul>

          {/* Right contact icons — Instagram, Gmail, Phone */}
          <ul className="flex items-center gap-5">
            {/* Instagram */}
            <li>
              <a
                href="https://instagram.com/pawshion"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#1e1e1e]/50 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </li>
            {/* Gmail */}
            <li>
              <a
                href="mailto:hello@pawshion.com"
                aria-label="Email us"
                className="text-[#1e1e1e]/50 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.548l8.073-6.055C21.69 2.28 24 3.434 24 5.457z" />
                </svg>
              </a>
            </li>
            {/* Phone */}
            <li>
              <a
                href="tel:+84000000000"
                aria-label="Call us"
                className="text-[#1e1e1e]/50 hover:text-[#1e1e1e] transition-colors duration-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
              </a>
            </li>
          </ul>
        </nav>

        <main className={styles.hero}>
          <section className={styles.intro} aria-labelledby="intro-title">
            <div className={styles.imagePlaceholder}>
              <Image
                src="/home-cat-transparent.png"
                alt="Cat wearing a white sailor hat and blue bow tie"
                fill
                sizes="(max-width: 640px) 100vw, 663px"
                className={styles.introImage}
              />
            </div>

            <div className={styles.introCopy}>
              <h1 id="intro-title" className={styles.logoHeading}>
                <Image
                  src="/pawshion-logo.png"
                  alt="Pawshion"
                  width={1000}
                  height={500}
                  preload
                  className={styles.logo}
                />
              </h1>
              <div className={styles.details}>
                <p className={styles.description}>
                  We combine vibrant, playful designs with a smart, breed‑specific
                  sizing model so your furry boss always steps out in tailored comfort.
                </p>
                <div className={styles.actions}>
                  <Link href="/shop" className={styles.primaryCta}>
                    Dress Your Boss &rarr;
                  </Link>
                  <Link href="/size-finder" className={styles.secondaryCta}>
                    Find the Perfect Fit &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <div className={styles.feature}>
            <Image
              src="/home-hero-dog-transparent.png"
              alt="Dog wearing a green and white Pawshion sweater"
              fill
              preload
              quality={90}
              sizes="(max-width: 640px) 100vw, 53vw"
              className={styles.dogImage}
            />
            <p className={styles.tagline}>
              The perfect fit for every paw.
            </p>
          </div>
        </main>
      </div>
      <div className={styles.personalized}><PersonalizedProducts compact /></div>
      <ChristmasCollectionBanner />
      <GruntValueProps />
      <ReviewsSection />
      <EmailCapture />
    </div>
  );
}
