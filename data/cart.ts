import { useSyncExternalStore } from "react";
import { products } from "./products";

export const CART_KEY = "pawshion-cart-v1";
const CHANGE_EVENT = "pawshion-cart-change";
export type CartItem = { productId: string; quantity: number };

export function parseCart(raw: string | null): CartItem[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    const merged = new Map<string, number>();
    for (const item of value) {
      if (!item || typeof item !== "object") continue;
      const { productId, quantity } = item;
      if (typeof productId !== "string" || !products.some((p) => p.id === productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) continue;
      merged.set(productId, Math.min(99, (merged.get(productId) ?? 0) + quantity));
    }
    return Array.from(merged, ([productId, quantity]) => ({ productId, quantity }));
  } catch { return []; }
}

function snapshot() {
  try { return window.localStorage.getItem(CART_KEY) ?? "[]"; }
  catch { return "[]"; }
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(CHANGE_EVENT, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(CHANGE_EVENT, notify);
  };
}

export function useCart() {
  return parseCart(useSyncExternalStore(subscribe, snapshot, () => "[]"));
}

export function setCartQuantity(productId: string, quantity: number) {
  if (!products.some((p) => p.id === productId) || !Number.isInteger(quantity) || quantity < 0 || quantity > 99) throw new Error("Choose a quantity between 1 and 99.");
  const items = parseCart(snapshot()).filter((item) => item.productId !== productId);
  if (quantity > 0) items.push({ productId, quantity });
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function addToCart(productId: string, quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) throw new Error("Choose a quantity between 1 and 99.");
  const existing = parseCart(snapshot()).find((item) => item.productId === productId)?.quantity ?? 0;
  if (existing + quantity > 99) throw new Error("You can keep up to 99 of each item in your cart.");
  setCartQuantity(productId, existing + quantity);
}
