import Link from "next/link";
import type { Product } from "../data/products";
import { effectivePrice, formatPrice, productPetLabel } from "../data/products";
import { sizesFor, type SizeAdvice } from "../data/sizes";
import ProductImageFrame from "./ProductImageFrame";
import styles from "./ProductImageFrame.module.css";

export default function ProductCard({ product, advice }: { product: Product; advice?: SizeAdvice }) {
  const sizes = sizesFor(product);
  const href = advice?.status === "fit" ? `/shop/${product.id}?size=${advice.size}` : `/shop/${product.id}`;
  return (
    <Link href={href} className="group flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1e1e1e] rounded-2xl">
      <ProductImageFrame product={product} className="mb-4" />
      <div className="flex justify-between items-start gap-2">
        <div>
          <p className="text-xs text-[#1e1e1e]/50 mb-1">{product.category} · {productPetLabel(product)}</p>
          <h3 className="font-[family-name:var(--font-pangolin)] text-lg font-bold mb-1 group-hover:underline underline-offset-4">{product.name}</h3>
          <p className={styles.description}>{product.description}</p>
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#1e1e1e]">{formatPrice(effectivePrice(product))}</span>
            {product.discountPrice !== undefined && <span className="text-sm text-[#1e1e1e]/40 line-through">{formatPrice(product.price)}</span>}
          </div>
          <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs" aria-label={`Available sizes: ${sizes.join(", ")}`}>
            <span className="text-[#1e1e1e]/60">Sizes</span>
            {sizes.map(size => <span key={size} className={`rounded-full border px-2 py-0.5 font-bold ${advice?.status === "fit" && advice.size === size ? "border-[#00C896] bg-[#00C896] text-[#1e1e1e]" : "border-[#99B7F3] bg-[#99B7F3]/20 text-[#1e1e1e]"}`}>{size}</span>)}
          </p>
          {advice && (advice.status === "fit"
            ? <p className="mt-2 rounded-xl bg-[#00C896]/15 px-3 py-2 text-xs text-[#1e1e1e]"><strong>Suggested size: {advice.size}</strong> · {advice.reason}{advice.checks.map(check => <span key={check} className="block mt-1">{check}</span>)}</p>
            : <p className="mt-2 rounded-xl bg-[#FCCA59]/30 px-3 py-2 text-xs text-[#1e1e1e]"><strong>No suggested size</strong> · {advice.reason}</p>)}
        </div>
        {product.reviewCount > 0 && <div className="flex items-center gap-1 text-[#FCCA59] text-xs" aria-label={`Rated ${product.rating} out of 5`}>★ <span className="text-[#1e1e1e] font-bold">{product.rating.toFixed(1)}</span></div>}
      </div>
    </Link>
  );
}
