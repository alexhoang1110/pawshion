import cta from "../../components/Cta.module.css";
import Link from "next/link";
import ShopNavbar from "../../components/ShopNavbar";

export const metadata = {
  title: "FAQ · Pawshion",
  description: "Frequently asked questions about Pawshion sizing, materials, shipping, and returns.",
};

const faqs = [
  {
    q: "Can I cancel my Gold membership?",
    a: "Yes. In Your Account, open your Secret Paw Box calendar. You can cancel an unpaid Gold request immediately. For an active Gold plan, submit a cancellation request for review; your benefits and scheduled boxes stay active until reviewed. The request itself does not issue a refund. Gold has no automatic renewal, and your free Member account and pet profiles remain available.",
  },
  {
    q: "How does Pawshion guarantee the right fit for my pet?",
    a: "Each product only comes in the sizes that suit the breeds it is made for. Pieces for small dogs and cats come in S and M, pieces for larger dogs in L and XL, and rabbit dresses in XS and S. Every product page has its own size chart, and our Size Finder suggests a size from your pet's chest, neck or weight, or from their breed when no measurements are given.",
  },
  {
    q: "Are the fabrics safe for sensitive skin and frequent movement?",
    a: "We choose soft, breathable fabrics and list the material and care information on every product page. Our shapes leave room for natural movement. If your pet has sensitive skin, start with short supervised wear and remove the item if you see any discomfort.",
  },
  {
    q: "How long does shipping take within Vietnam?",
    a: "Orders in major urban hubs (Ho Chi Minh City and Hanoi) typically arrive within 24 to 48 hours. Other provinces across Vietnam take 2 to 4 business days. Express same-day delivery is available upon request for urban areas.",
  },
  {
    q: "What is your Return & Size Exchange policy?",
    a: "We offer a 7-day size exchange. If your outfit feels too snug or loose, contact us within 7 days of delivery. As long as the garment is unwashed and in original condition, we'll swap it for the right size. If you used our Size Finder, your first size exchange ships free.",
  },
  {
    q: "Which payment options can I use?",
    a: "We support Cash on Delivery (COD) nationwide so you can inspect your package first. We also support e-wallets (MoMo, ZaloPay) and direct VietQR bank transfers for seamless checkout.",
  },
  {
    q: "How do I care for and wash Pawshion clothes?",
    a: "Gently hand wash in cool water, then lay flat or hang in the shade to air dry. This keeps colors bright and knits soft. Each product page lists its own care instructions.",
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
          <span className="text-xs font-bold uppercase tracking-widest text-[#1e1e1e] bg-[#00c896]/15 px-3 py-1 rounded-full border border-[#00c896]/30">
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
              className="bg-[#FFFBEF] border-2 border-[#1e1e1e] rounded-2xl p-6 shadow-[4px_4px_0px_#1e1e1e]"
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
              className={cta.primary}
            >
              Contact Support →
            </Link>
            <Link
              href="/size-finder"
              className={cta.secondary}
            >
              Interactive Size Finder 📐
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

