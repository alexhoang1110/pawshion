import type { Product } from "./products";
import type { PetProfile } from "./size-finder";

// One size system for the whole store. Each product shows only the sizes
// that match the breeds it is made for (see sizesFor below).
export const SIZE_ORDER = ["XS", "S", "M", "L", "XL"] as const;
export type SizeLabel = (typeof SIZE_ORDER)[number];
export type Measure = "weight" | "neck" | "chest" | "back" | "head";
export type Range = readonly [number, number];
export type SizeRow = { size: SizeLabel; guide: string } & Partial<Record<Measure, Range>>;
export type SizeChart = { title: string; measures: Measure[]; rows: SizeRow[]; note: string };

export const MEASURE_LABELS: Record<Measure, string> = {
  weight: "Weight (kg)",
  neck: "Neck (cm)",
  chest: "Chest (cm)",
  back: "Back length (cm)",
  head: "Head (cm)",
};

// Dog and cat clothing. Neck ranges are shared with accessories so a pet keeps
// the same letter across the store.
const DOG_CAT_CLOTHING: SizeRow[] = [
  { size: "S", weight: [1.5, 4], neck: [20, 26], chest: [28, 38], back: [20, 28], guide: "Chihuahua, Pomeranian, toy Poodle, Siamese, Munchkin" },
  { size: "M", weight: [4, 7], neck: [26, 32], chest: [38, 48], back: [28, 36], guide: "Poodle, miniature Dachshund, most adult cats" },
  { size: "L", weight: [7, 18], neck: [32, 42], chest: [48, 66], back: [36, 48], guide: "Corgi, Beagle, Border Collie" },
  { size: "XL", weight: [18, 40], neck: [42, 56], chest: [66, 90], back: [48, 66], guide: "Siberian Husky, Golden Retriever, Labrador, Doberman" },
];

const RABBIT_CLOTHING: SizeRow[] = [
  { size: "XS", weight: [0.8, 1.8], chest: [20, 28], back: [14, 20], guide: "Netherland Dwarf, Holland Lop, Lionhead" },
  { size: "S", weight: [1.8, 3.5], chest: [28, 36], back: [20, 28], guide: "Mini Lop, Mini Rex, Angora" },
];

const ACCESSORIES: SizeRow[] = DOG_CAT_CLOTHING.map(({ size, weight, neck, guide }) => ({ size, weight, neck, guide }));

const HEAD_PIECES: SizeRow[] = [
  { size: "S", neck: [20, 26], head: [22, 28], guide: "Chihuahua, Pomeranian, toy Poodle, Siamese, Munchkin" },
  { size: "M", neck: [26, 32], head: [28, 34], guide: "Poodle, miniature Dachshund, most adult cats" },
];

// Usual sizes for each breed. Measurements always come first; these are a
// starting point when no measurements are given.
export const BREED_SIZES: Record<string, SizeLabel[]> = {
  Chihuahua: ["S"], Pomeranian: ["S"], Poodle: ["S", "M"], Dachshund: ["M"],
  Corgi: ["L"], Beagle: ["L"], "Border Collie": ["L", "XL"],
  "Golden Retriever": ["XL"], "Labrador Retriever": ["XL"], "Siberian Husky": ["XL"], Doberman: ["XL"],
  Siamese: ["S"], Munchkin: ["S"], "Scottish Fold": ["S", "M"], "Domestic Shorthair": ["S", "M"],
  "British Shorthair": ["M"], "British Longhair": ["M"], "Persian Cat": ["M"], Ragdoll: ["M"], "Maine Coon": ["M"], Bengal: ["M"],
  "Netherland Dwarf": ["XS"], "Holland Lop": ["XS"], Lionhead: ["XS"], "Mini Lop": ["S"], "Mini Rex": ["S"], Angora: ["S"], "Mixed Breed": ["XS", "S"],
};

const bySizeOrder = (a: SizeLabel, b: SizeLabel) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b);

function baseRows(product: Product): { title: string; rows: SizeRow[]; measures: Measure[]; note: string } {
  if (product.petType === "Others") {
    return { title: "Rabbit size chart", rows: RABBIT_CLOTHING, measures: ["chest", "back", "weight"], note: "Measure the chest behind the front legs and the back from the neck to the base of the tail. Leave room for the hind legs." };
  }
  if (product.sizeProfile === "head-piece") {
    return { title: "Accessory set size chart", rows: HEAD_PIECES, measures: ["neck", "head"], note: "Measure the neck where the collar sits and around the head in front of the ears. Keep the collar loose." };
  }
  if (product.category === "Accessories") {
    return { title: "Accessory size chart", rows: ACCESSORIES, measures: ["neck", "weight"], note: "Choose by neck size. Leave a two-finger gap between the accessory and your pet's neck." };
  }
  return { title: "Clothing size chart", rows: DOG_CAT_CLOTHING, measures: ["chest", "neck", "back", "weight"], note: "Choose by chest first, then check the neck and back. Between two sizes, choose the larger one." };
}

/** Sizes this product is made in, based on the breeds it is designed for. */
export function sizesFor(product: Product): SizeLabel[] {
  const { rows } = baseRows(product);
  const offered = new Set(rows.map(row => row.size));
  if (product.petType === "Others") return rows.map(row => row.size);
  const sizes = new Set(product.supportedBreeds.flatMap(breed => BREED_SIZES[breed] ?? []).filter(size => offered.has(size)));
  return [...sizes].sort(bySizeOrder);
}

export function sizeChartFor(product: Product): SizeChart {
  const { title, rows, measures, note } = baseRows(product);
  const sizes = sizesFor(product);
  return { title, measures, note, rows: rows.filter(row => sizes.includes(row.size)) };
}

export const isProductSize = (product: Product, size: unknown): size is SizeLabel =>
  typeof size === "string" && sizesFor(product).some(item => item === size);

export const formatRange = ([min, max]: Range) => `${min}–${max}`;

export type SizeAdvice =
  | { status: "fit"; size: SizeLabel; reason: string; checks: string[] }
  | { status: "outside"; reason: string };

/**
 * Suggests a size of this product for the pet. Measurements win over weight,
 * and weight wins over breed. On a shared border the larger size is chosen.
 */
export function recommendSize(product: Product, profile: PetProfile): SizeAdvice {
  const chart = sizeChartFor(product);
  if (!chart.rows.length) return { status: "outside", reason: "This piece has no size for this pet." };
  const primary: Measure = chart.measures[0];
  const order: Measure[] = [primary, ...(primary === "neck" ? [] : ["neck" as const]), "weight"];
  for (const measure of order) {
    const value = measure === "head" ? undefined : profile[measure];
    if (value === undefined || !chart.rows.some(row => row[measure])) continue;
    const matches = chart.rows.filter(row => { const range = row[measure]; return range && value >= range[0] && value <= range[1]; });
    const label = MEASURE_LABELS[measure].replace(/ \(.*\)/, "").toLowerCase();
    const unit = measure === "weight" ? "kg" : "cm";
    if (!matches.length) {
      const smallest = chart.rows[0][measure]!;
      const direction = value < smallest[0] ? "smaller" : "larger";
      return { status: "outside", reason: `A ${label} of ${value} ${unit} is ${direction} than the sizes this piece comes in (${chart.rows.map(row => row.size).join(", ")}).` };
    }
    const row = matches[matches.length - 1];
    const checks = (["neck", "chest", "back"] as const).flatMap((other): string[] => {
      const otherValue = profile[other]; const range = row[other];
      if (other === measure || otherValue === undefined || !range || (otherValue >= range[0] && otherValue <= range[1])) return [];
      return [`Your ${other} measurement (${otherValue} cm) is outside size ${row.size} (${formatRange(range)} cm).`];
    });
    return { status: "fit", size: row.size, reason: `Based on a ${label} of ${value} ${unit}.`, checks };
  }
  const breedSizes = (BREED_SIZES[profile.breed] ?? []).filter(size => chart.rows.some(row => row.size === size));
  if (breedSizes.length) {
    const size = breedSizes[0];
    const others = breedSizes.slice(1);
    return { status: "fit", size, reason: `Usual size for a ${profile.breed}${others.length ? `, or ${others.join(", ")}` : ""}. Add measurements to confirm.`, checks: [] };
  }
  return { status: "outside", reason: `Add measurements to choose a size for a ${profile.breed}.` };
}
