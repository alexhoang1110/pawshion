import type { PetProfile } from "./size-finder";

export const GOLD_PRICE = 699000;
export const GOLD_PLAN = "1 year · 1 pet · 3 Secret Paw Boxes";
export type SavedPet = PetProfile & { id: string; birthday: string };
/** `size` is absent on orders placed before sizes were introduced. */
export type OrderLine = { productId: string; name: string; size?: string; quantity: number; price: number };
export type AccountOrder = {
  id: string;
  petName: string;
  total: number;
  createdAt: string;
  status: string;
  lines: OrderLine[];
  paymentMethod?: string;
  paymentStatus?: string;
  shippingAddress?: string;
  phone?: string;
  /** True while the customer may still cancel (before the order ships). */
  cancellable?: boolean;
  /** Payment taken for this order: "paid", "unverified" (bank transfer) or "unpaid" (COD). */
  paymentState?: "paid" | "unverified" | "unpaid";
  cancellation?: { cancelledAt: string; refundStatus: string; refundAmount: number };
};
export type BoxEvent = { id: string; occasion: string; date: string; petName: string; status: string };
export type AccountData = {
  id: string; name: string; email: string; activePetId: string | null;
  pets: SavedPet[]; orders: AccountOrder[];
  membership: { tier: "member" | "gold"; status: "free" | "pending" | "active" | "expired"; expiresAt: string | null; petId: string | null; id: string | null; cancellationRequestedAt: string | null };
  boxes: BoxEvent[];
};

// Civil dates, including a Feb 29 birthday celebrated on Feb 28 in non-leap years.
export function annualEndDate(start: string) {
  const [year, month, day] = start.split("-").map(Number);
  const lastDay = new Date(Date.UTC(year + 1, month, 0)).getUTCDate();
  return `${year + 1}-${String(month).padStart(2, "0")}-${String(Math.min(day, lastDay)).padStart(2, "0")}`;
}

export function nextBoxDates(birthday: string, start: string, end: string) {
  const events: { occasion: string; date: string }[] = [];
  const startYear = Number(start.slice(0, 4));
  for (let year = startYear; year <= Number(end.slice(0, 4)); year++) {
    const [month, day] = birthday.slice(5).split("-").map(Number);
    const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const date = `${year}-${String(month).padStart(2, "0")}-${String(Math.min(day, lastDay)).padStart(2, "0")}`;
    for (const event of [{ occasion: "Birthday", date }, { occasion: "Christmas", date: `${year}-12-25` }, { occasion: "New Year", date: `${year}-01-01` }]) {
      if (event.date >= start && event.date < end) events.push(event);
    }
  }
  return events.sort((a, b) => a.date.localeCompare(b.date));
}
