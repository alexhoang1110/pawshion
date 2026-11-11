"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductPhoto } from "../data/products";
import styles from "./ProductGallery.module.css";
import frameStyles from "./ProductImageFrame.module.css";

type Props = { name: string; photos: ProductPhoto[] };

export default function ProductGallery({ name, photos }: Props) {
  const [selected, setSelected] = useState(0);
  const active = photos[selected];

  return (
    <section aria-label={`${name} photos`} className={styles.gallery}>
      <div className={frameStyles.frame}>
        <Image
          key={active.src}
          src={active.src}
          alt={active.alt}
          fill
          priority={selected === 0}
          quality={90}
          sizes="(max-width: 767px) 100vw, 50vw"
          className={frameStyles.image}
        />
      </div>
      <p className={styles.caption} aria-live="polite">
        <span>{active.view === "product" ? "Product view" : "On-pet view"}</span>
        {photos.length > 1 && <span>{selected + 1} / {photos.length}</span>}
      </p>
      {photos.length > 1 && (
        <div className={styles.thumbnails} role="group" aria-label="Choose a product photo">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              aria-pressed={index === selected}
              aria-label={`Show ${photo.view === "product" ? "product" : "on-pet"} view of ${name}`}
              onClick={() => setSelected(index)}
              className={`${styles.thumbnail} ${index === selected ? styles.selected : ""}`}
            >
              <Image src={photo.src} alt="" fill sizes="88px" quality={90} className={styles.thumbnailImage} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
