import cta from "../../components/Cta.module.css";
import Link from "next/link";
import ShopNavbar from "../../components/ShopNavbar";
import { REFUND_WINDOW } from "../../data/order-policy";

export const metadata = {
  title: "Return & Exchange Policy · Pawshion",
  description: "7-Day Perfect Fit Guarantee and easy return/exchange terms for pet clothing.",
};

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#1e1e1e] font-[family-name:var(--font-baloo2)] flex flex-col">
      <ShopNavbar />
      <main className="flex-1 max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16 w-full">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#1e1e1e]/50">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <span>Return & Exchange Policy</span>
        </nav>

        <header className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1e1e1e] bg-[#00c896]/15 px-3 py-1 rounded-full border border-[#00c896]/30">
            Worry-Free Sizing
          </span>
          <h1 className="font-[family-name:var(--font-pangolin)] text-4xl md:text-5xl font-bold mt-3 mb-4">
            7-Day Perfect Fit Guarantee
          </h1>
          <p className="text-base text-[#1e1e1e]/70">
            Shopping online for your pet shouldn&apos;t feel risky. If an outfit isn&apos;t 100% comfortable, we&apos;ll help you exchange it.
          </p>
        </header>

        <div className="bg-[#00c896]/15 border-2 border-[#00c896] rounded-2xl p-6 md:p-8 mb-10 shadow-[4px_4px_0_#00c896]">
          <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold text-[#1e1e1e] mb-2">
            The Pawshion Fit Promise
          </h2>
          <p className="text-sm md:text-base text-[#1e1e1e]/80 leading-relaxed">
            Every pet body is unique. If you used our Size Finder and the garment still doesn&apos;t fit your pet comfortably, your first size exchange is <strong>100% free</strong> of shipping fees!
          </p>
        </div>

        <section className="bg-[#FFFBEF] border-2 border-[#1e1e1e] rounded-2xl p-8 shadow-[5px_5px_0_#1e1e1e] mb-10 space-y-6">
          <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold">
            Exchange &amp; Return Guidelines
          </h2>

          <div className="border-t border-[#1e1e1e]/10 pt-4">
            <h3 className="font-bold text-lg mb-1">⏱️ 7-Day Window</h3>
            <p className="text-sm text-[#1e1e1e]/70">
              Please contact us within 7 calendar days of receiving your package to request a size swap or return.
            </p>
          </div>

          <div className="border-t border-[#1e1e1e]/10 pt-4">
            <h3 className="font-bold text-lg mb-1">🏷️ Item Condition</h3>
            <p className="text-sm text-[#1e1e1e]/70">
              Garments must be unwashed, clean, free of pet dander/excess hair, and with original tags and packaging intact. We suggest trying clothes on over a light clean cloth if your pet is actively shedding.
            </p>
          </div>

          <div className="border-t border-[#1e1e1e]/10 pt-4">
            <h3 className="font-bold text-lg mb-1">🔄 Doorstep Swap Service</h3>
            <p className="text-sm text-[#1e1e1e]/70">
              In urban areas, our courier can bring the new replacement size right to your door and collect the old one at the same time—no post office trips required.
            </p>
          </div>
        </section>

        <section className="bg-[#FFFBEF] border-2 border-[#1e1e1e] rounded-2xl p-8 shadow-[5px_5px_0_#1e1e1e] mb-12">
          <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold mb-4">
            How to Request an Exchange
          </h2>
          <ol className="list-decimal list-inside space-y-3 text-sm md:text-base text-[#1e1e1e]/80">
            <li>Take a quick photo or video of your pet trying on the item to help our fit specialists assess where it&apos;s tight or loose.</li>
            <li>Send a message to <strong>hello@pawshion.com</strong> or DM us on Instagram <strong>@pawshion</strong> with your Order ID.</li>
            <li>Our team will recommend the ideal replacement size and schedule dispatch within 24 hours.</li>
          </ol>
        </section>

        <section id="cancellations" className="bg-[#FFFBEF] border-2 border-[#1e1e1e] rounded-2xl p-8 shadow-[5px_5px_0_#1e1e1e] mb-12 space-y-4 scroll-mt-8">
          <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold">
            Cancelling an Order
          </h2>
          <p className="text-sm md:text-base text-[#1e1e1e]/80">
            You can cancel an order yourself from <Link href="/account" className="underline">Your Account → Order History</Link> until it ships. Once an order is out for delivery, please use the exchange and return steps above instead.
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-[#1e1e1e]/80">
            <li>We email a cancellation confirmation to the address registered on your account.</li>
            <li><strong>Paid by e-wallet:</strong> the full amount is refunded to the same e-wallet within {REFUND_WINDOW}.</li>
            <li><strong>VietQR bank transfer:</strong> if your transfer has reached us, it is refunded to the same bank account within {REFUND_WINDOW}.</li>
            <li><strong>Cash on Delivery:</strong> no payment is taken, so there is nothing to refund.</li>
          </ul>
        </section>

        <section id="gold-cancellation" className="bg-[#FFFBEF] border-2 border-[#1e1e1e] rounded-2xl p-8 mb-12 space-y-4">
          <h2 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold">Cancelling Gold Membership</h2>
          <p>From <Link href="/account" className="underline">Your Account → Secret Paw Box calendar</Link>, cancel an unpaid Gold request immediately, or submit a cancellation request for an active Gold plan.</p>
          <p>Active Gold cancellation requests are reviewed by Pawshion. Your benefits and scheduled boxes stay active until reviewed. Submitting a request does not issue a refund. Contact Pawshion to discuss any payment or refund questions.</p>
          <p>Gold has no automatic renewal. Your free Member account, pet profiles and order history remain available.</p>
        </section>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className={cta.primary}
          >
            Request Exchange Now →
          </Link>
          <Link
            href="/size-finder"
            className={cta.secondary}
          >
            Check Size Finder
          </Link>
        </div>
      </main>
    </div>
  );
}

