import { useSyncExternalStore } from "react";
import { products } from "./products";
import { isProductSize, type SizeLabel } from "./sizes";

export const CART_KEY = "pawshion-cart-v1";
const CHANGE_EVENT = "pawshion-cart-change";
/** `size` is missing only for items saved before sizes existed; the cart asks for one. */
export type CartItem = { productId: string; size?: SizeLabel; quantity: number };

const keyOf = (productId: string, size?: string) => `${productId}|${size ?? ""}`;

export function parseCart(raw: string | null): CartItem[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(value)) return [];
    const merged = new Map<string, CartItem>();
    for (const item of value) {
      if (!item || typeof item !== "object") continue;
      const { productId, quantity, size } = item;
      const product = products.find((p) => p.id === productId);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) continue;
      const validSize = isProductSize(product, size) ? size : undefined;
      const key = keyOf(product.id, validSize);
      merged.set(key, { productId: product.id, ...(validSize ? { size: validSize } : {}), quantity: Math.min(99, (merged.get(key)?.quantity ?? 0) + quantity) });
    }
    return Array.from(merged.values());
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

function save(items: CartItem[]) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function checkSize(productId: string, size: SizeLabel | undefined) {
  const product = products.find((p) => p.id === productId);
  if (!product) throw new Error("This product is no longer available.");
  if (size !== undefined && !isProductSize(product, size)) throw new Error(`Size ${size} is not available for ${product.name}.`);
}

export function setCartQuantity(productId: string, size: SizeLabel | undefined, quantity: number) {
  checkSize(productId, size);
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > 99) throw new Error("Choose a quantity between 1 and 99.");
  const key = keyOf(productId, size);
  const items = parseCart(snapshot()).filter((item) => keyOf(item.productId, item.size) !== key);
  if (quantity > 0) items.push({ productId, ...(size ? { size } : {}), quantity });
  save(items);
}

export function addToCart(productId: string, size: SizeLabel, quantity: number) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) throw new Error("Choose a quantity between 1 and 99.");
  const existing = parseCart(snapshot()).find((item) => item.productId === productId && item.size === size)?.quantity ?? 0;
  if (existing + quantity > 99) throw new Error("You can keep up to 99 of each item in your cart.");
  setCartQuantity(productId, size, existing + quantity);
}

/** Moves a cart line to another size, merging with a line already in that size. */
export function changeCartSize(productId: string, from: SizeLabel | undefined, to: SizeLabel) {
  checkSize(productId, to);
  const items = parseCart(snapshot());
  const moving = items.find((item) => item.productId === productId && item.size === from);
  if (!moving || from === to) return;
  const target = items.find((item) => item.productId === productId && item.size === to);
  const rest = items.filter((item) => item !== moving && item !== target);
  rest.push({ productId, size: to, quantity: Math.min(99, moving.quantity + (target?.quantity ?? 0)) });
  save(rest);
}
