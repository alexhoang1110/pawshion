import Link from "next/link";
import ShopNavbar from "../../components/ShopNavbar";

export const metadata = {
  title: "FAQ · Pawshion",
  description: "Frequently asked questions about Pawshion sizing, materials, shipping, and returns.",
};

const faqs = [
  {
    q: "How does Pawshion guarantee the right fit for my pet?",
    a: "Unlike generic pet clothes that only use simple S/M/L charts, Pawshion uses breed-specific anatomical patterns. Dogs with broad chests (like Frenchies or Corgis) and slender cats have completely different silhouettes. You can also use our interactive Size Finder to get an exact match based on weight and chest girth.",
  },
  {
    q: "Are the fabrics safe for sensitive skin and frequent movement?",
    a: "Yes! Every Pawshion piece is crafted from premium hypoallergenic organic cotton, modal, or breathable fleece. All tags are printed on the exterior or made ultra-soft to prevent chafing, and our cuts allow 100% natural movement during walks and potty breaks.",
  },
  {
    q: "How long does shipping take within Vietnam?",
    a: "Orders in major urban hubs (Ho Chi Minh City and Hanoi) typically arrive within 24 to 48 hours. Other provinces across Vietnam take 2 to 4 business days. Express same-day delivery is available upon request for urban areas.",
  },
  {
    q: "What is your Return & Size Exchange policy?",
    a: "We offer a 7-day hassle-free size exchange guarantee! If your outfit feels too snug or loose, just contact us or initiate an exchange. As long as the garment is unwashed and in original condition, we'll swap it for the perfect size.",
  },
  {
    q: "Which payment options can I use?",
    a: "We support Cash on Delivery (COD) nationwide so you can inspect your package first. We also support E-wallets (MoMo, ZaloPay, VNPAY) and direct VietQR bank transfers for seamless checkout.",
  },
  {
    q: "How do I care for and wash Pawshion clothes?",
    a: "We recommend gentle machine wash with cold water inside a mesh laundry bag, or gentle hand washing. Lay flat or hang in shade to dry to preserve vibrant colors and knit elasticity.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#1e1e1e] font-[family-name:var(--font-baloo2)] flex flex-col">
      <ShopNavbar />
      <main className="flex-1 max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16 w-full">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#1e1e1e]/50">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <span>FAQ</span>
        </nav>

        <header className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00A77F] bg-[#00c896]/15 px-3 py-1 rounded-full border border-[#00c896]/30">
            Got Questions?
          </span>
          <h1 className="font-[family-name:var(--font-pangolin)] text-4xl md:text-5xl font-bold mt-3 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#1e1e1e]/70">
            Everything you need to know about dressing your furry boss in comfortable, tailored Pawshion fits.
          </p>
        </header>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-[#1e1e1e] rounded-2xl p-6 shadow-[4px_4px_0px_#1e1e1e]"
            >
              <h2 className="font-[family-name:var(--font-pangolin)] text-xl font-bold text-[#1e1e1e] mb-2">
                {faq.q}
              </h2>
              <p className="text-sm md:text-base text-[#1e1e1e]/70 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <section className="mt-14 bg-[#00c896]/10 border-2 border-[#00c896] rounded-2xl p-8 text-center">
          <h3 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold mb-2">
            Still have a question?
          </h3>
          <p className="text-sm text-[#1e1e1e]/70 mb-6">
            Our pet fashion specialists are ready to help you measure or choose the right collection.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-[#00c896] text-white font-bold px-6 py-2.5 rounded-full border-2 border-[#1e1e1e] shadow-[3px_3px_0_#1e1e1e] hover:translate-x-0.5 hover:translate-y-0.5"
            >
              Contact Support →
            </Link>
            <Link
              href="/size-finder"
              className="bg-white text-[#1e1e1e] font-bold px-6 py-2.5 rounded-full border-2 border-[#1e1e1e] shadow-[3px_3px_0_#1e1e1e] hover:translate-x-0.5 hover:translate-y-0.5"
            >
              Interactive Size Finder 📐
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

