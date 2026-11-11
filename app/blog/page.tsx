import type { Metadata } from "next";
import BlogJournal from "../../components/BlogJournal";

export const metadata: Metadata = {
  title: "The Pawshion Post | Pet Style, Guides & Good Reads",
  description: "A little inspiration for life with your furry boss. Explore pet sizing guides, seasonal style, thoughtful fabrics and gift ideas from Pawshion.",
};

export default function BlogPage() {
  return <BlogJournal />;
}
