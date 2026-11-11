import Link from "next/link";
import Image from "next/image";
import { AboutArtwork, AboutImageFilters, AboutMeasuringTape } from "../../components/AboutDecorations";
import styles from "./about.module.css";

export default function About() {
  return (
    // Đổi overflow-hidden thành overflow-x-hidden để cho phép cuộn trang
    <div className="relative min-h-screen w-full bg-[#FFFBEB] overflow-x-hidden flex flex-col text-[#1e1e1e] font-[family-name:var(--font-baloo2)]">
      <AboutImageFilters />

      {/* ── Navigation ── */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-4 md:px-14 bg-[#FFFBEB]">
        <ul className="flex items-center gap-5 md:gap-8">
          <li>
            <Link className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200" href="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="border border-[#1e1e1e]/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#1e1e1e] hover:bg-[#1e1e1e] hover:text-[#FFFBEB] transition-colors duration-200" href="/about">
              About
            </Link>
          </li>
          <li>
            <Link className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200" href="/shop">
              Shop
            </Link>
          </li>
          <li>
            <Link className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200" href="/size-finder">
              Size&nbsp;Finder
            </Link>
          </li>
          <li>
            <Link className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200" href="/lookbook">
              Lookbook
            </Link>
          </li>
          <li>
            <Link className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200" href="/blog">
              Blog
            </Link>
          </li>
          <li>
            <Link className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200" href="/account">
              Account
            </Link>
          </li>
        </ul>

        {/* Right contact icons */}
        <ul className="flex items-center gap-5">
          <li>
            <a href="https://instagram.com/pawshion" target="_blank" rel="noopener noreferrer" className="text-[#1e1e1e]/50 hover:text-[#1e1e1e] transition-colors duration-200">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            </a>
          </li>
          <li>
            <a href="mailto:hello@pawshion.com" className="text-[#1e1e1e]/50 hover:text-[#1e1e1e] transition-colors duration-200">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.548l8.073-6.055C21.69 2.28 24 3.434 24 5.457z" /></svg>
            </a>
          </li>
          <li>
            <a href="tel:+84000000000" className="text-[#1e1e1e]/50 hover:text-[#1e1e1e] transition-colors duration-200">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" /></svg>
            </a>
          </li>
        </ul>
      </nav>

      {/* ── SECTION 1: HERO BANNER ── */}
      <section className={`${styles.heroSection} relative z-30 flex w-full overflow-visible`}>
        {/* Left accent panel */}
        <div
          className={`${styles.yellowPanel} relative flex-shrink-0 w-[44%] md:w-[42%] flex flex-col`}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#FCCA59]" />
          <h1 className="relative font-[family-name:var(--font-pangolin)] font-black text-[#1e1e1e] leading-none select-none text-[clamp(3rem,8vw,7rem)] pt-8 pl-8 md:pt-10 md:pl-12">
            ABOUT US
          </h1>
        </div>

        {/* Taped Polaroid photo overlay */}
        <div className={styles.heroPhotoPosition}>
          <div className={styles.heroPhotoFrame}>
            <span aria-hidden="true" className={`${styles.tape} ${styles.blueTape}`} />
            <Image
              alt="Dog wearing a colorful striped Pet Hampton sweater"
              className={styles.heroPhotoImage}
              width={736}
              height={1104}
              quality={90}
              priority
              sizes="(max-width: 1159px) 29vw, 336px"
              src="/PET HAMPTON SWEATER _ CABANA STRIPE MULTI - L.jpg"
            />
            <span aria-hidden="true" className={`${styles.tape} ${styles.bottomTape}`} />
          </div>
        </div>

        {/* Overlapping PETSIN Polaroid */}
        <div className={styles.companionPhotoPosition}>
          <div className={`${styles.heroPhotoFrame} ${styles.companionPhotoFrame}`}>
            <span aria-hidden="true" className={`${styles.tape} ${styles.blueTape}`} />
            <Image
              alt="Cat wearing a red, blue and yellow PETSIN colorblock hoodie"
              className={styles.heroPhotoImage}
              width={405}
              height={539}
              quality={90}
              priority
              sizes="(max-width: 1167px) 24vw, 280px"
              src="/PETSIN Moletom Colorblock para Cachorros - Moletom Ousado e Quente para Cachorros; Projetado para Aventuras de Outono e Inverno, Passeios Festivos, Reuniões Familiares, Exercícios Diários e Conforto Estiloso_.jpg"
            />
            <span aria-hidden="true" className={`${styles.tape} ${styles.bottomTape}`} />
          </div>
        </div>

        {/* Accents around the photo cluster */}
        <AboutArtwork src="/blue paw.png" bounds="74 95 344 331" className={`${styles.heroDecoration} ${styles.heroPaw}`} />
        <AboutArtwork src="/blue bling.png" bounds="164 82 140 323" className={`${styles.heroDecoration} ${styles.heroBlingBottom}`} />

        {/* Right content panel */}
        <div className="relative flex flex-1 flex-col bg-[#FFFBEB]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <AboutArtwork src="/wave upper.png" bounds="0 161 500 152" className="absolute left-0 top-0 w-[65%] h-auto" />
            <AboutArtwork src="/wave lower.png" bounds="0 143 500 196" className="absolute left-0 bottom-0 w-full h-auto" />
          </div>
          <div className="ml-auto mr-30 md:mr-40 w-full max-w-xl pt-30 md:pt-50 z-30">
            <h2 className="font-[family-name:var(--font-pangolin)] text-[#1e1e1e] text-3xl md:text-4xl mb-4 font-bold">
              The perfect fit for every paw.
            </h2>
            <p className="text-[#1e1e1e]/80 text-sm md:text-base leading-relaxed">
              A dedicated home for pet clothing and accessories in Vietnam. We bring together thoughtful design, clearer sizing, and everyday comfort for the dogs and cats you call family.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: OUR STORY (Ziczac Layout) ── */}
      <section className={`${styles.storySection} relative z-10 px-8 md:px-16 max-w-7xl mx-auto w-full`}>
        {/* Row 1: Image Left, Text Right */}
        <div className={`${styles.storyFirstRow} relative flex flex-col md:flex-row items-center gap-x-12`}>
          <div className="w-full md:w-1/2">
            <Image
              src="/image placeholder 1.png"
              alt="Pet outfit sketches with fabric swatches and sewing supplies"
              quality={90}
              width={500}
              height={500}
              sizes="(max-width: 768px) 100vw, 50vw"
              className={`${styles.sharpImage} w-full h-auto rotate-[-2deg]`}
            />
          </div>
          <div className="w-full md:w-1/2 md:pl-8">
            <h2 className="font-[family-name:var(--font-pangolin)] text-4xl mb-6">How It All Started</h2>
            <p className="text-[#1e1e1e]/80 leading-relaxed mb-4">
              Pawshion began with a simple observation: Vietnamese pet owners increasingly treat their dogs and cats as members of the family, yet the online choices for pet clothing and accessories remain fragmented.
            </p>
            <p className="text-[#1e1e1e]/80 leading-relaxed">
              Products are scattered across marketplace sellers and social-media shops, sizing is often inconsistent, quality is difficult to verify, and the designs on offer rarely feel curated or original.
            </p>
          </div>
          <AboutArtwork src="/blue beige paw.png" bounds="79 94 318 312" className="absolute right-0 top-0 w-16 md:w-24 rotate-[-15deg] h-auto" />
          <AboutArtwork src="/blue draw.png" bounds="89 190 308 85" className="absolute right-[15%] -bottom-12 md:bottom-0 w-24 md:w-32 rotate-[-12deg] h-auto" />
          <AboutMeasuringTape />
        </div>

        {/* Row 2: Text Left, Image Right */}
        <div className={`${styles.storyRow} relative flex flex-col md:flex-row-reverse items-center gap-x-12`}>
          <div className="w-full md:w-1/2">
            <Image
              src="/image placeholder 2.png"
              alt="A Corgi and cat wearing blue and yellow Pawshion outfits"
              quality={90}
              width={500}
              height={500}
              sizes="(max-width: 768px) 100vw, 50vw"
              className={`${styles.sharpImage} w-full h-auto rotate-[2deg]`}
            />
          </div>
          <div className="w-full md:w-1/2 md:pr-8 text-left md:text-right">
            <h2 className="font-[family-name:var(--font-pangolin)] text-4xl mb-6">Designed for Life Together</h2>
            <p className="text-[#1e1e1e]/80 leading-relaxed mb-4">
              Our founding team saw in this gap an opportunity to build a dedicated, design-led e-commerce store. A place where finding something special for your pet feels as considered as shopping for yourself.
            </p>
            <p className="text-[#1e1e1e]/80 leading-relaxed">
              That is why Pawshion focuses on three things: accurate size guides so outfits actually fit, pet-safe and breathable materials, and seasonal collections with matching owner-and-pet items—made for thoughtful gifts, shared moments, and photos worth keeping.
            </p>
          </div>
          <AboutArtwork src="/color palete.png" bounds="146 103 197 277" className="absolute left-[3%] top-0 w-14 md:w-20 rotate-[-65deg] h-auto" />
          <AboutArtwork src="/yellow draw.png" bounds="83 190 314 103" className="absolute left-[22%] -bottom-12 md:bottom-0 w-28 md:w-36 rotate-[12deg] h-auto" />
        </div>
      </section>

      {/* ── SECTION 3: CORE COMMITMENTS (Sticker Cards) ── */}
      <section className={`${styles.commitmentsSection} relative z-10 px-8 md:px-16 w-full bg-[#FFFBEB]`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`${styles.commitmentsTitle} font-[family-name:var(--font-pangolin)] text-center text-4xl`}>Our Core Commitments</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#FCCA59] border-2 border-[#1e1e1e] rounded-3xl p-8 flex flex-col items-center text-center shadow-[4px_4px_0_#1e1e1e] transform hover:-translate-y-2 transition-transform duration-300 rotate-[-1deg]">
              <div className="w-16 h-16 bg-white border-2 border-[#1e1e1e] rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm">
                🌿
              </div>
              <h3 className="font-bold text-xl mb-3">Comfort Comes First</h3>
              <p className="text-sm text-[#1e1e1e]/80">A focus on pet-safe, breathable materials for comfortable everyday wear.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#99B7F3] border-2 border-[#1e1e1e] rounded-3xl p-8 flex flex-col items-center text-center shadow-[4px_4px_0_#1e1e1e] transform hover:-translate-y-2 transition-transform duration-300 rotate-[1deg]">
              <div className="w-16 h-16 bg-[#BDE0FE] border-2 border-[#1e1e1e] rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm">
                📏
              </div>
              <h3 className="font-bold text-xl mb-3">A Better Fit</h3>
              <p className="text-sm text-[#1e1e1e]/80">Clear size guides that help you choose by your pet&apos;s measurements and individual shape.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FCCA59] border-2 border-[#1e1e1e] rounded-3xl p-8 flex flex-col items-center text-center shadow-[4px_4px_0_#1e1e1e] transform hover:-translate-y-2 transition-transform duration-300 rotate-[-1deg]">
              <div className="w-16 h-16 bg-white border-2 border-[#1e1e1e] rounded-full flex items-center justify-center mb-6 text-3xl shadow-sm">
                🎁
              </div>
              <h3 className="font-bold text-xl mb-3">Style to Share</h3>
              <p className="text-sm text-[#1e1e1e]/80">Seasonal collections and matching owner-and-pet looks for gifts, photos, and moments together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: CALL TO ACTION (CTA) ── */}
      <section className={`${styles.ctaSection} relative z-10 px-8 md:px-16 max-w-6xl mx-auto w-full`}>
        <div className="bg-[#00c896] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-lg">
          <div className="relative z-10">
            <h2 className="font-[family-name:var(--font-pangolin)] text-4xl md:text-5xl text-white mb-8">
              Want to find the perfect outfit for your Boss?
            </h2>
            <Link className="inline-block bg-white text-[#00C896] font-bold text-lg px-8 py-4 rounded-full shadow-[4px_4px_0_rgba(0,0,0,0.15)] hover:shadow-[2px_2px_0_rgba(0,0,0,0.15)] hover:translate-y-[2px] hover:translate-x-[2px] transition-all" href="/size-finder">
              Try Size Finder Now
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
