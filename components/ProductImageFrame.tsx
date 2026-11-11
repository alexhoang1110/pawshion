import Image from "next/image";
import type { Product } from "../data/products";
import SeasonalBadge from "./SeasonalBadge";
import styles from "./ProductImageFrame.module.css";

type Props = { product: Product; priority?: boolean; className?: string };
export default function ProductImageFrame({ product, priority = false, className = "" }: Props) {
  const image = product.modelImage;
  return (
    <div className={`${styles.frame} ${product.frameColor} ${className}`}>
      {image ? (
        <Image src={image} alt={`${product.name} worn by a pet`} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className={styles.image} quality={90} priority={priority} />
      ) : (
        <div className="absolute inset-0 border border-[#1e1e1e]/10 rounded-2xl" aria-label={`Image unavailable: ${product.name}`} role="img" />
      )}
      {product.collection === "christmas" ? <div className="absolute top-4 left-4 z-10"><SeasonalBadge /></div> : product.badge && <span className="absolute top-4 left-4 bg-[#00C896] text-[#1e1e1e] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10">{product.badge}</span>}
    </div>
  );
}
