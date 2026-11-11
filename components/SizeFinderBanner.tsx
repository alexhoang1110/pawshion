import cta from "./Cta.module.css";
import Link from "next/link";
export default function SizeFinderBanner() {
  return (
    <Link href="/size-finder" className="group flex min-h-[340px] flex-col justify-center rounded-2xl border border-[#00C896]/30 bg-[#00C896]/10 p-7 hover:bg-[#00C896]/15 transition-colors">
      <span className="text-xs font-bold uppercase tracking-widest text-[#00A77F]">Size Finder</span>
      <h3 className="font-[family-name:var(--font-pangolin)] text-2xl font-bold mt-4">A little fit check. A lot more comfort.</h3>
      <p className="text-sm text-[#1e1e1e]/60 mt-3">Measure your pet&apos;s neck, chest and back to find an outfit that feels as good as it looks.</p>
      <span className={`${cta.secondary} mt-6 w-fit`}>Size Finder →</span>
    </Link>
  );
}
