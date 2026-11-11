import Link from "next/link";
import styles from "./ShopNavbar.module.css";
import CartLink from "./CartLink";

export default function ShopNavbar({ active = "shop" }: { active?: "shop" | "size-finder" | "cart" | "membership" | "account" | "blog" | "lookbook" }) {
  const inactiveClass = "text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200";
  const activeClass = "border border-[#1e1e1e]/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#1e1e1e] hover:bg-[#1e1e1e] hover:text-[#FFFBEB] transition-colors duration-200";
  return (
            <nav className={`${styles.navigation} relative z-20`} aria-label="Main navigation">
                {/* Left nav links — aligned to site architecture */}
                <ul className={styles.links}>
                    <li>
                        <Link
                            href="/"
                            className="text-xs font-semibold uppercase tracking-widest text-[#1e1e1e]/60 hover:text-[#1e1e1e] transition-colors duration-200"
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
                            className={active === "shop" ? activeClass : inactiveClass}
                            aria-current={active === "shop" ? "page" : undefined}
                        >
                            Shop
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/size-finder"
                            className={active === "size-finder" ? activeClass : inactiveClass}
                            aria-current={active === "size-finder" ? "page" : undefined}
                        >
                            Size&nbsp;Finder
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/lookbook"
                            className={active === "lookbook" ? activeClass : inactiveClass}
                            aria-current={active === "lookbook" ? "page" : undefined}
                        >
                            Lookbook
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/blog"
                            className={active === "blog" ? activeClass : inactiveClass}
                            aria-current={active === "blog" ? "page" : undefined}
                        >
                            Blog
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/account"
                            className={active === "account" ? activeClass : inactiveClass}
                            aria-current={active === "account" ? "page" : undefined}
                        >
                            Account
                        </Link>
                    </li>
                </ul>

                {/* Right contact icons — Instagram, Gmail, Phone */}
                <ul className="flex items-center gap-5">
                    <li><CartLink active={active === "cart"} /></li>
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


  );
}
