import Link from "next/link";
import type { Product } from "../data/products";
import { effectivePrice, formatPrice, productPetLabel } from "../data/products";
import ProductImageFrame from "./ProductImageFrame";
import styles from "./ProductImageFrame.module.css";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.id}`} className="group flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00C896] rounded-2xl">
      <ProductImageFrame product={product} className="mb-4" />
      <div className="flex justify-between items-start gap-2">
        <div>
          <p className="text-xs text-[#1e1e1e]/50 mb-1">{product.category} · {productPetLabel(product)}</p>
          <h3 className="font-[family-name:var(--font-pangolin)] text-lg font-bold mb-1 group-hover:text-[#00C896] transition-colors">{product.name}</h3>
          <p className={styles.description}>{product.description}</p>
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#00C896]">{formatPrice(effectivePrice(product))}</span>
            {product.discountPrice !== undefined && <span className="text-sm text-[#1e1e1e]/40 line-through">{formatPrice(product.price)}</span>}
          </div>
        </div>
        {product.reviewCount > 0 && <div className="flex items-center gap-1 text-[#FCCA59] text-xs" aria-label={`Rated ${product.rating} out of 5`}>★ <span className="text-[#1e1e1e] font-bold">{product.rating.toFixed(1)}</span></div>}
      </div>
    </Link>
  );
}
