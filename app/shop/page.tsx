"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ShopNavbar from "../../components/ShopNavbar";
import PersonalizedProducts from "../../components/PersonalizedProducts";
import ChristmasCollectionBanner from "../../components/ChristmasCollectionBanner";
import FilterSidebar, { DEFAULT_FILTERS, removePetType, type Filters } from "../../components/FilterSidebar";
import ProductCard from "../../components/ProductCard";
import SizeFinderBanner from "../../components/SizeFinderBanner";
import SizeChart from "../../components/SizeChart";
import { sizesFor } from "../../data/sizes";
import { products, effectivePrice, formatPrice, matchesPetSelection } from "../../data/products";

type SortBy = "default" | "price-asc" | "price-desc" | "rating" | "name";
// Reserve one of the nine desktop grid slots for the Size Finder card.
const PAGE_SIZE = 8;

export default function Shop() {
  const [filters, setFilters] = useState<Filters>({ ...DEFAULT_FILTERS });
  const [sortBy, setSortBy] = useState<SortBy>("default");
  const [page, setPage] = useState(1);
  const updateFilters = (next: Filters) => { setFilters(next); setPage(1); };
  const resetFilters = () => updateFilters({ ...DEFAULT_FILTERS });
  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      matchesPetSelection(product, filters.petTypes, filters.breeds) &&
      (filters.categories.length === 0 || filters.categories.includes(product.category)) &&
      effectivePrice(product) >= filters.minPrice &&
      effectivePrice(product) <= filters.maxPrice &&
      product.rating >= filters.minRating
    );
    if (sortBy === "price-asc") return filtered.sort((a, b) => effectivePrice(a) - effectivePrice(b));
    if (sortBy === "price-desc") return filtered.sort((a, b) => effectivePrice(b) - effectivePrice(a));
    if (sortBy === "rating") return filtered.sort((a, b) => b.rating - a.rating);
    if (sortBy === "name") return filtered.sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
    return filtered;
  }, [filters, sortBy]);
  const pageCount = Math.ceil(visibleProducts.length / PAGE_SIZE);
  const pageProducts = visibleProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const chips: { key: string; label: string; remove: () => void }[] = [
    ...filters.petTypes.map((value) => ({ key: `pet-${value}`, label: value, remove: () => updateFilters(removePetType(filters, value)) })),
    ...filters.categories.map((value) => ({ key: `category-${value}`, label: value, remove: () => updateFilters({ ...filters, categories: filters.categories.filter((v) => v !== value) }) })),
    ...filters.breeds.map((value) => ({ key: `breed-${value}`, label: value, remove: () => updateFilters({ ...filters, breeds: filters.breeds.filter((v) => v !== value) }) })),
    ...(filters.minPrice !== DEFAULT_FILTERS.minPrice || filters.maxPrice !== DEFAULT_FILTERS.maxPrice ? [{ key: "price", label: `Price: ${formatPrice(filters.minPrice)}–${formatPrice(filters.maxPrice)}`, remove: () => updateFilters({ ...filters, minPrice: DEFAULT_FILTERS.minPrice, maxPrice: DEFAULT_FILTERS.maxPrice }) }] : []),
    ...(filters.minRating > 0 ? [{ key: "rating", label: `Rating: ${filters.minRating}+`, remove: () => updateFilters({ ...filters, minRating: 0 }) }] : []),
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#FFFBEB] flex flex-col text-[#1e1e1e] font-[family-name:var(--font-baloo2)] overflow-x-hidden">
      <ShopNavbar />
      <div className="px-8 md:px-14"><PersonalizedProducts compact /></div>
      <header className="py-12 md:py-16 text-center">
        <h1 className="font-[family-name:var(--font-pangolin)] text-4xl md:text-5xl font-bold mb-3">Shop</h1>
        <p className="text-sm text-[#1e1e1e]/50 font-medium tracking-wide"><Link href="/" className="hover:underline">Home</Link> <span className="mx-2">/</span> Shop</p>
      </header>
      <div className="px-4 md:px-14"><ChristmasCollectionBanner /></div>
      <main className="flex flex-col lg:flex-row px-8 md:px-14 gap-12 pb-24">
        <FilterSidebar filters={filters} onChange={updateFilters} onClear={resetFilters} />
        <section className="flex-1 min-w-0" aria-label="Product catalog">
          <p className="text-xs text-[#1e1e1e]/60 mb-4">Clothing and little finishing touches by Pawshion. Reference prices in VND, excluding shipping.</p>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <p className="text-sm text-[#1e1e1e]/60" aria-live="polite">{visibleProducts.length === 0 ? "Showing 0 results" : `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, visibleProducts.length)} of ${visibleProducts.length} results`}</p>
            <label className="flex items-center gap-2 text-sm"><span className="text-[#1e1e1e]/60">Sort by:</span>
              <select value={sortBy} onChange={(e) => { setSortBy(e.target.value as SortBy); setPage(1); }} className="bg-transparent font-bold text-[#1e1e1e] cursor-pointer outline-offset-4">
                <option value="default">Default Sorting</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating">Highest Rated</option><option value="name">Name A–Z</option>
              </select>
            </label>
          </div>
          {chips.length > 0 && <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="text-sm text-[#1e1e1e]/60">Active Filter</span>
            {chips.map((chip) => <button key={chip.key} type="button" onClick={chip.remove} aria-label={`Remove filter ${chip.label}`} className="bg-[#00C896] text-[#FFFBEB] px-4 py-1.5 rounded-full text-xs flex items-center gap-2 hover:bg-[#00C896]/85">{chip.label} <span aria-hidden="true">×</span></button>)}
            <button type="button" onClick={resetFilters} className="text-xs text-[#1e1e1e]/50 underline hover:text-[#1e1e1e]">Clear All</button>
          </div>}
          {pageProducts.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
              {pageProducts.map((product, index) => (
                <div key={product.id} className="contents">
                  <div className="flex flex-col gap-3">
                    <ProductCard product={product} />
                    <details className="group rounded-2xl border border-[#99B7F3] bg-[#FFFBEF] px-4 py-3">
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-bold text-[#1e1e1e] flex items-center justify-between gap-2 outline-offset-4">
                        <span>Size chart · {sizesFor(product).join(", ")}</span>
                        <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
                      </summary>
                      <div className="mt-3"><SizeChart product={product} compact /></div>
                    </details>
                  </div>
                  {index === 3 && <SizeFinderBanner />}
                </div>
              ))}
            </div>
          ) : <div className="rounded-2xl border border-[#1e1e1e]/10 py-20 px-8 text-center"><h2 className="font-[family-name:var(--font-pangolin)] text-2xl">No matching products yet</h2><p className="text-sm text-[#1e1e1e]/60 mt-2">Try another pet or breed, or clear your filters to see all products.</p><button type="button" onClick={resetFilters} className="mt-5 text-sm font-bold text-[#1e1e1e] underline">Clear All</button></div>}
          {pageCount > 1 && <nav aria-label="Pagination" className="flex justify-center items-center gap-3 mt-16 text-sm font-bold">
            <button type="button" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} aria-label="Previous page" className="w-9 h-9 disabled:opacity-30 hover:text-[#1e1e1e]">‹</button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((value) => <button key={value} type="button" aria-label={`Page ${value}`} aria-current={page === value ? "page" : undefined} onClick={() => setPage(value)} className={`w-9 h-9 rounded-full ${page === value ? "bg-[#1e1e1e] text-[#FFFBEB]" : "hover:bg-[#1e1e1e]/5"}`}>{value}</button>)}
            <button type="button" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} aria-label="Next page" className="w-9 h-9 disabled:opacity-30 hover:text-[#1e1e1e]">›</button>
          </nav>}
        </section>
      </main>
      <div className="border-t border-[#1e1e1e]/10 mx-8 md:mx-14 py-12 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: "🌿", title: "Everyday Comfort", description: "Thoughtful shapes, comfortable textures and room for natural movement.", bg: "bg-[#FCCA59]/20", border: "border-[#FCCA59]" },
            { icon: "📏", title: "A Fit of Their Own", description: "Measure the neck, chest and back. Every breed has a different shape.", bg: "bg-[#99B7F3]/20", border: "border-[#99B7F3]" },
            { icon: "💬", title: "Size Support", description: "Used the Size Finder? Your first size exchange within 7 days ships free. See our Return Policy.", bg: "bg-[#00C896]/20", border: "border-[#00C896]" },
          ].map((feature) => <div key={feature.title} className="flex items-start gap-4"><span className={`w-12 h-12 flex-shrink-0 rounded-xl border flex items-center justify-center ${feature.bg} ${feature.border}`} aria-hidden="true">{feature.icon}</span><div><h3 className="font-bold mb-1">{feature.title}</h3><p className="text-xs text-[#1e1e1e]/60 leading-relaxed">{feature.description}</p></div></div>)}
        </div>
      </div>
    </div>
  );
}
