import type { Metadata } from "next";
import ShopNavbar from "../../components/ShopNavbar";
import ShoppingCart from "../../components/ShoppingCart";

export const metadata: Metadata = { title: "Your Cart | Pawshion" };

export default function CartPage() {
  return <div className="min-h-screen bg-[#FFFBEB] text-[#1e1e1e] font-[family-name:var(--font-baloo2)]">
    <ShopNavbar active="cart" />
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "32px 24px 80px" }}>
      <h1 className="font-[family-name:var(--font-pangolin)] text-5xl">Your cart</h1>
      <ShoppingCart />
    </main>
  </div>;
}
