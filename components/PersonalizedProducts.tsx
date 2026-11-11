"use client";

import Link from "next/link";
import { useAccount } from "./AccountProvider";
import ProductCard from "./ProductCard";
import { recommendProducts } from "../data/size-finder";
import styles from "../app/account/account.module.css";

export default function PersonalizedProducts({ compact = false }: { compact?: boolean }) {
  const { account, loading } = useAccount();
  const pet = account?.pets.find(p => p.id === account.activePetId) ?? account?.pets[0];
  if (loading || !pet) return null;
  const matches = recommendProducts(pet);
  return <section className={styles.recommendations} aria-label={`Recommended for ${pet.name}`}>
    <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Picked for your pet</p><h2>{pet.name}&apos;s wardrobe</h2><p>{pet.breed} · {pet.animal} · Based on your saved profile</p></div><Link href="/account#pets">Manage pet profiles →</Link></div>
    <p className={styles.muted}>Breed-based matches. Check each product&apos;s fit guidance and measurements before ordering.</p>
    {matches.length ? <div className={styles.productGrid}>{(compact ? matches.slice(0, 3) : matches).map(product => <ProductCard key={product.id} product={product} />)}</div> : <p className={styles.notice}>We&apos;re still adding fashion for {pet.breed}. We&apos;ll show suitable pieces here when available.</p>}
  </section>;
}
