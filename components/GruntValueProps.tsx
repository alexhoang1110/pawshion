import Link from "next/link";

export default function GruntValueProps() {
  const steps = [
    {
      badge: "01 · What We Offer",
      title: "Vibrant, Safe Pet Fashion",
      desc: "Tailored apparel designed specifically for pets' active anatomy. Soft, breathable fabrics with clear material and care information.",
      icon: "✨",
      actionText: "Browse Collection",
      href: "/shop",
    },
    {
      badge: "02 · Why It's Better",
      title: "Breed-Smart Fit, Zero Guesswork",
      desc: "Say goodbye to awkward fits and chafing. Our anatomical sizing guarantees comfort for every breed from Frenchies to Ragdolls.",
      icon: "📐",
      actionText: "Try Size Finder",
      href: "/size-finder",
    },
    {
      badge: "03 · What To Do",
      title: "3 Easy Steps to Dress Your Boss",
      desc: "Pick your pet's size, add to cart, and enjoy fast home delivery with our 7-day hassle-free fit guarantee.",
      icon: "🛍️",
      actionText: "Start Shopping →",
      href: "/shop",
    },
  ];

  return (
    <section className="px-6 md:px-14 py-16 bg-[#FFFBEB] border-t border-[#1e1e1e]/10" aria-label="Why Pawshion">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest uppercase text-[#1e1e1e] bg-[#00c896]/15 px-3 py-1 rounded-full border border-[#00c896]/30">
            The Pawshion Promise
          </span>
          <h2 className="font-[family-name:var(--font-pangolin)] text-3xl md:text-4xl font-bold text-[#1e1e1e] mt-3">
            Fashion they actually love wearing.
          </h2>
          <p className="text-sm md:text-base text-[#1e1e1e]/70 max-w-xl mx-auto mt-2">
            Never guess a pet size again. We engineer every stitch for comfort, freedom of movement, and maximum cuteness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FFFBEF] border-2 border-[#1e1e1e] rounded-2xl p-6 shadow-[5px_5px_0px_#1e1e1e] hover:-translate-y-1 hover:shadow-[7px_7px_0px_#1e1e1e] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1e1e1e]/60 bg-[#FFFBEB] px-2.5 py-1 rounded-full border border-[#1e1e1e]/20">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-pangolin)] text-xl font-bold text-[#1e1e1e] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#1e1e1e]/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1e1e1e]/10">
                <Link
                  href={item.href}
                  className="inline-flex items-center text-sm font-bold text-[#1e1e1e] hover:text-[#1e1e1e] hover:underline"
                >
                  {item.actionText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

