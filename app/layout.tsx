import type { Metadata } from "next";
import { Pangolin, Baloo_2 } from "next/font/google";
import "./globals.css";
import TopBanner from "../components/TopBanner";
import SiteFooter from "../components/SiteFooter";
import { AccountProvider } from "../components/AccountProvider";

const pangolin = Pangolin({
  weight: "400",
  variable: "--font-pangolin",
  subsets: ["latin", "vietnamese"],
});

const baloo2 = Baloo_2({
  variable: "--font-baloo2",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Pawshion — The perfect fit for every paw",
  description:
    "We combine vibrant, playful designs with a smart, breed-specific sizing model so your furry boss always steps out in tailored comfort.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${pangolin.variable} ${baloo2.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><AccountProvider><TopBanner />{children}<SiteFooter /></AccountProvider></body>
    </html>
  );
}
