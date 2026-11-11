import Link from "next/link";
import cta from "../../../components/Cta.module.css";
import { notFound } from "next/navigation";
import ShopNavbar from "../../../components/ShopNavbar";
import ProductCard from "../../../components/ProductCard";
import ProductGallery from "../../../components/ProductGallery";
import ProductPurchase from "../../../components/ProductPurchase";
import SeasonalBadge from "../../../components/SeasonalBadge";
import SizeChart from "../../../components/SizeChart";
import { sizesFor } from "../../../data/sizes";
import { CHRISTMAS_HREF } from "../../../data/collections";
import { products, effectivePrice, formatPrice, productPetLabel } from "../../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();
  const related = products.filter((item) => item.id !== product.id && (item.category === product.category || item.petType === product.petType || item.collection && item.collection === product.collection)).sort((a, b) => Number(!!product.collection && b.collection === product.collection) - Number(!!product.collection && a.collection === product.collection)).slice(0, 3);
  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#1e1e1e] font-[family-name:var(--font-baloo2)]">
      <ShopNavbar />
      <main className="px-8 md:px-14 pb-24">
        <nav aria-label="Breadcrumb" className="py-8 text-sm text-[#1e1e1e]/50"><Link href="/" className="hover:underline">Home</Link><span className="mx-2">/</span><Link href="/shop" className="hover:underline">Shop</Link><span className="mx-2">/</span>{product.name}</nav>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
          <ProductGallery key={product.id} name={product.name} photos={product.gallery} />
          <div className="py-3">
            {product.collection === "christmas" && <Link href={CHRISTMAS_HREF} className="mb-4 inline-flex flex-wrap items-center gap-3 text-xs"><SeasonalBadge /><span className="underline underline-offset-4">Christmas Collection ↗</span></Link>}
            <p className="text-sm text-[#1e1e1e]/60">{product.category} · {productPetLabel(product)}</p>
            <h1 className="font-[family-name:var(--font-pangolin)] font-bold text-4xl lg:text-5xl mt-3">{product.name}</h1>
            {product.reviewCount > 0 ? <p className="mt-4 text-sm"><span className="text-[#FCCA59]">★</span> {product.rating.toFixed(1)} / 5 <span className="text-[#1e1e1e]/50">({product.reviewCount} reviews)</span></p> : <p className="mt-4 text-sm text-[#1e1e1e]/50">No reviews yet</p>}
            <div className="flex items-center gap-4 mt-6"><span className="text-3xl font-bold text-[#1e1e1e]">{formatPrice(effectivePrice(product))}</span>{product.discountPrice !== undefined && <span className="line-through text-[#1e1e1e]/40">{formatPrice(product.price)}</span>}</div>
            <p className="text-xs text-[#1e1e1e]/50 mt-2">Reference price in VND. Shipping not included.</p>
            <p className="text-[#1e1e1e]/60 mt-6 leading-relaxed">{product.description}</p>
            <ProductPurchase productId={product.id} sizes={sizesFor(product)} />
            <div className="mt-8 border-t border-[#1e1e1e]/10 pt-6"><h2 className="font-[family-name:var(--font-pangolin)] text-2xl">Suitable For</h2><p className="text-sm text-[#1e1e1e]/60 mt-2">{product.supportedBreeds.join(", ")}</p></div>
            <section id="size-chart" className="mt-6 scroll-mt-8" aria-labelledby="size-chart-title"><h2 id="size-chart-title" className="font-[family-name:var(--font-pangolin)] text-2xl">Size Chart</h2><p className="text-sm text-[#1e1e1e]/60 mt-2 mb-4">Available in {sizesFor(product).join(", ")}. Measurements are in centimetres; weight is a guide only.</p><SizeChart product={product} /></section>
            <div className="mt-6"><h2 className="font-[family-name:var(--font-pangolin)] text-2xl">Find the Right Fit</h2><p className="text-sm text-[#1e1e1e]/60 mt-2 leading-relaxed">{product.fit}</p></div>
            <div className="mt-6"><h2 className="font-[family-name:var(--font-pangolin)] text-2xl">Wear & Care</h2><p className="text-sm text-[#1e1e1e]/60 mt-2 leading-relaxed">{product.care}</p></div>
            <Link href="/size-finder" className={`${cta.primary} mt-8`}>Size Finder →</Link>
            <p className="text-xs text-[#1e1e1e]/50 mt-5">Comfort and fit come first at Pawshion. If you used our Size Finder, your first size exchange within 7 days ships free. Read our <Link href="/returns" className="underline">Return Policy</Link>.</p>
          </div>
        </div>
        {related.length > 0 && <section className="mt-20"><h2 className="font-[family-name:var(--font-pangolin)] text-3xl font-bold mb-8">You May Also Like</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
      </main>
    </div>
  );
}
