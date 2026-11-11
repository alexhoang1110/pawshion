"use client";

import Link from "next/link";
import { useCart } from "../data/cart";

export default function CartLink({ active = false }: { active?: boolean }) {
  const count = useCart().reduce((sum, item) => sum + item.quantity, 0);
  return <Link href="/cart" aria-current={active ? "page" : undefined} className="text-xs font-semibold uppercase tracking-widest">Cart{count > 0 ? ` (${count})` : ""}</Link>;
}
