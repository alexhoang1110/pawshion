import { products, type Product } from "./products";

export const CHRISTMAS_HREF = "/lookbook/christmas";
const christmasLooks = [
  { productId: "16", number: "01", id: "snow-day", title: "Snow days,\nsoft landings.", shortName: "Snow Day Knit", mood: "For cozy little mornings", text: "Ivory snowflakes, a cable-knit texture and the softest shade of blue. A little layer for the one who makes home feel warmer.", detail: "Baby blue knit / ivory snowflakes / mint ribbing", folio: "02 — 03" },
  { productId: "17", number: "02", id: "mistletoe", title: "Meet me under\nthe mistletoe.", shortName: "Mistletoe Bow Tie", mood: "The smallest festive statement", text: "A mint bow, a scattering of little stars, and a very good reason to gather everyone for a photo. Sometimes a small detail says it all.", detail: "Mint ribbon / ivory stars / a little yellow", folio: "04 — 05" },
  { productId: "18", number: "03", id: "starry-night", title: "All dressed up.\nNowhere to rush.", shortName: "Starry Night Cape", mood: "For their star turn", text: "Soft blue, scalloped cream edges and a few bright little stars. A playful shoulder cape for the guest of honour at your holiday gathering.", detail: "Velvet-look blue / cream edges / mint bow", folio: "06 — 07" },
];

// Resolve the product once so every preview, anchor and shop link uses the
// same available catalog entries, including during catalog updates.
export function getChristmasLooks(catalog: readonly Product[] = products) {
  return christmasLooks.flatMap(look => {
    const product = catalog.find(item => item.id === look.productId && item.collection === "christmas");
    return product ? [{ ...look, product }] : [];
  });
}
