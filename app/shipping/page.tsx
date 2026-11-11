import Link from "next/link";
import ShopNavbar from "../../components/ShopNavbar";

export const metadata = {
  title: "Shipping Information · Pawshion",
  description: "Nationwide Vietnam delivery terms, shipping rates, and order tracking information.",
};

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#1e1e1e] font-[family-name:var(--font-baloo2)] flex flex-col">
      <ShopNavbar />
      <main className="flex-1 max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16 w-full">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#1e1e1e]/50">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <span>Shipping Information</span>
        </nav>

        <header className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00A77F] bg-[#00c896]/15 px-3 py-1 rounded-full border border-[#00c896]/30">
            Speedy & Safe
          </span>
          <h1 className="font-[family-name:var(--font-pangolin)] text-4xl md:text-5xl font-bold mt-3 mb-4">
            Shipping & Delivery
          </h1>
          <p className="text-base text-[#1e1e1e]/70">
            We deliver smiles and tailored fits right to your doorstep across Vietnam.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white border-2 border-[#1e1e1e] rounded-2xl p-6 shadow-[4px_4px_0_#1e1e1e]">
            <div className="text-3xl mb-3">⚡</div>
            <h2 className="font-[family-name:var(--font-pangolin)] text-xl font-bold mb-2">
              Urban Expedited (HCMC & Hanoi)
            </h2>
            <p className="text-sm text-[#1e1e1e]/70 mb-4">
              <strong>1 – 2 Business Days:</strong> Flat rate 25,000 VND (Free for orders over 500,000 VND). Same-day 4-hour grab delivery available on request.
            </p>
            <span className="inline-block text-xs font-bold text-[#00A77F] bg-[#00c896]/10 px-2.5 py-1 rounded-full">
              Same-day available
            </span>
          </div>

          <div className="bg-white border-2 border-[#1e1e1e] rounded-2xl p-6 shadow-[4px_4px_0_#1e1e1e]">
            <div className="text-3xl mb-3">🚚</div>
            <h2 className="font-[family-name:var(--font-pangolin)] text-xl font-bold mb-2">
              All Other Provinces
            </h2>
            <p className="text-sm text-[#1e1e1e]/70 mb-4">
              <strong>2 – 4 Business Days:</strong> Flat rate 35,000 VND via reliable express couriers (ViettelPost / GHN) with SMS tracking updates.
            </p>
            <span className="inline-block text-xs font-bold text-[#00A77F] bg-[#00c896]/10 px-2.5 py-1 rounded-full">
              Real-time SMS updates
            </span>
          </div>
        </div>

        <section className="bg-white border-2 border-[#1e1e1e] rounded-2xl p-8 shadow-[5px_5px_0_#1e1e1e] mb-12 space-y-6">
          <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold">
            Key Shipping Standards
          </h2>

          <div className="border-t border-[#1e1e1e]/10 pt-4">
            <h3 className="font-bold text-lg mb-1">📦 Eco-friendly, Pet-safe Packaging</h3>
            <p className="text-sm text-[#1e1e1e]/70">
              Every garment is packed in recyclable glassine sleeves and branded compostable mailers with zero sharp staples or toxic plastic scents that might irritate pets.
            </p>
          </div>

          <div className="border-t border-[#1e1e1e]/10 pt-4">
            <h3 className="font-bold text-lg mb-1">💵 Cash on Delivery (COD) & Pre-inspection</h3>
            <p className="text-sm text-[#1e1e1e]/70">
              We offer full COD support. You are warmly invited to inspect the outer packaging and verify items before paying the delivery agent.
            </p>
          </div>

          <div className="border-t border-[#1e1e1e]/10 pt-4">
            <h3 className="font-bold text-lg mb-1">📍 Real-time Order Tracking</h3>
            <p className="text-sm text-[#1e1e1e]/70">
              Once an order is confirmed, you will receive tracking notifications with your unique order code, so you always know when your pet&apos;s new wardrobe arrives.
            </p>
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-[#00c896] text-white font-bold text-base px-8 py-3.5 rounded-full border-2 border-[#1e1e1e] shadow-[4px_4px_0_#1e1e1e] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
          >
            Start Shopping for Your Pet →
          </Link>
        </div>
      </main>
    </div>
  );
}

