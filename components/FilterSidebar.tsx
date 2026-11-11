import { CATEGORIES, MAX_PRICE, PRICE_STEP, formatPrice, PET_OPTIONS, PET_TYPES, type Category, type PetType } from "../data/products";
import styles from "./FilterSidebar.module.css";

export type Filters = {
  petTypes: PetType[];
  categories: Category[];
  breeds: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
};
export const DEFAULT_FILTERS: Filters = {
  petTypes: [], categories: [], breeds: [], minPrice: 0, maxPrice: MAX_PRICE, minRating: 0,
};
type Props = { filters: Filters; onChange: (next: Filters) => void; onClear: () => void };

export function removePetType(filters: Filters, pet: PetType): Filters {
  return {
    ...filters,
    petTypes: filters.petTypes.filter((value) => value !== pet),
    breeds: filters.breeds.filter((breed) => !PET_OPTIONS[pet].some(({ value }) => value === breed)),
  };
}

export default function FilterSidebar({ filters, onChange, onClear }: Props) {
  function toggle<T extends string>(items: T[], value: T): T[] {
    return items.includes(value) ? items.filter((item) => item !== value) : [...items, value];
  }
  return (
    <aside className="w-full lg:w-[22%] flex-shrink-0 flex flex-col gap-8">
      <div className="flex items-center justify-between border-b border-[#1e1e1e]/10 pb-3">
        <h2 className="font-[family-name:var(--font-pangolin)] text-xl font-bold">Filter Options</h2>
        <button type="button" onClick={onClear} className="text-xs underline text-[#1e1e1e]/60 hover:text-[#1e1e1e]">Clear All</button>
      </div>
      <fieldset>
        <legend className="font-bold mb-4">Shop by pet</legend>
        <div className={styles.petGroups}>
          {PET_TYPES.map((pet) => {
            const selectedCount = PET_OPTIONS[pet].filter(({ value }) => filters.breeds.includes(value)).length;
            const selected = filters.petTypes.includes(pet);
            return (
              <details key={pet} className={styles.petGroup}>
                <summary className={styles.petSummary}>
                  <span>{pet}</span>
                  {selected && <span className={styles.selectionCount}>{selectedCount || "All"}</span>}
                </summary>
                <div className={styles.petOptions}>
                  <label className={styles.option}>
                    <input
                      type="checkbox"
                      checked={selected && selectedCount === 0}
                      onChange={() => onChange(selected && selectedCount === 0
                        ? removePetType(filters, pet)
                        : { ...removePetType(filters, pet), petTypes: [...filters.petTypes.filter((value) => value !== pet), pet] })}
                    />
                    <span>{pet === "Others" ? "All other pets" : `All ${pet.toLowerCase()}s`}</span>
                  </label>
                  {PET_OPTIONS[pet].map(({ value, label }) => (
                    <label key={value} className={styles.option}>
                      <input
                        type="checkbox"
                        checked={filters.breeds.includes(value)}
                        onChange={() => onChange({
                          ...filters,
                          petTypes: selected ? filters.petTypes : [...filters.petTypes, pet],
                          breeds: toggle(filters.breeds, value),
                        })}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      </fieldset>
      <fieldset><legend className="font-bold mb-4">Category</legend><div className="space-y-3">
        {CATEGORIES.map((category) => <label key={category} className="flex items-center gap-2 text-sm text-[#1e1e1e]/70 cursor-pointer"><input type="checkbox" className="accent-[#00C896]" checked={filters.categories.includes(category)} onChange={() => onChange({ ...filters, categories: toggle(filters.categories, category) })} />{category}</label>)}
      </div></fieldset>
      <fieldset><legend className="font-bold mb-4">Price</legend>
        <div className="flex justify-between text-xs text-[#1e1e1e]/60 mb-3"><span>{formatPrice(filters.minPrice)}</span><span>{formatPrice(filters.maxPrice)}</span></div>
        <label className="block text-xs text-[#1e1e1e]/60 mb-3">Min price<input aria-label="Minimum price in VND" type="range" min={0} max={MAX_PRICE} step={PRICE_STEP} value={filters.minPrice} aria-valuetext={formatPrice(filters.minPrice)} onChange={(e) => onChange({ ...filters, minPrice: Math.min(Number(e.target.value), filters.maxPrice) })} className="mt-2 w-full accent-[#00C896]" /></label>
        <label className="block text-xs text-[#1e1e1e]/60">Max price<input aria-label="Maximum price in VND" type="range" min={0} max={MAX_PRICE} step={PRICE_STEP} value={filters.maxPrice} aria-valuetext={formatPrice(filters.maxPrice)} onChange={(e) => onChange({ ...filters, maxPrice: Math.max(Number(e.target.value), filters.minPrice) })} className="mt-2 w-full accent-[#00C896]" /></label>
      </fieldset>
      <fieldset><legend className="font-bold mb-4">Review</legend><div className="space-y-3">
        {[5, 4, 3, 2, 1].map((stars) => <label key={stars} className="flex items-center gap-2 text-sm text-[#1e1e1e]/70 cursor-pointer"><input type="radio" name="rating" value={stars} checked={filters.minRating === stars} onChange={() => onChange({ ...filters, minRating: stars })} className="accent-[#00C896]" /><span className="text-[#FCCA59]">{"★".repeat(stars)}</span><span>{stars}+</span></label>)}
        <label className="flex items-center gap-2 text-sm text-[#1e1e1e]/70 cursor-pointer"><input type="radio" name="rating" checked={filters.minRating === 0} onChange={() => onChange({ ...filters, minRating: 0 })} className="accent-[#00C896]" />All ratings</label>
      </div></fieldset>
    </aside>
  );
}
