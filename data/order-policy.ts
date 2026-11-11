// Order rules shared by the account data, checkout and cancellation code.

/** Orders can be cancelled by the customer until they are handed to the courier. */
export const CANCELLABLE_STATUSES = ["Awaiting confirmation", "Processing"] as const;
export const CANCELLED_STATUS = "Cancelled";

// Payment methods offered at checkout. The method is stored with the order's
// shipping details; orders saved before it was stored count as COD.
/** Refund window promised in emails and on the Return Policy page. */
export const REFUND_WINDOW = "3–5 business days";

export const PAYMENT_METHODS = ["cod", "ewallet", "transfer"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
export const isPaymentMethod = (value: unknown): value is PaymentMethod => PAYMENT_METHODS.some(method => method === value);

/**
 * "paid": money has been taken (e-wallet). "unverified": a bank transfer that
 * may or may not have arrived. "unpaid": cash on delivery, nothing collected.
 */
export type PaymentState = "paid" | "unverified" | "unpaid";
export function paymentInfo(method: PaymentMethod) {
  if (method === "ewallet") return { label: "E-Wallet (MoMo / ZaloPay)", status: "Paid in full", state: "paid" as PaymentState };
  if (method === "transfer") return { label: "VietQR Bank Transfer", status: "Awaiting bank verification", state: "unverified" as PaymentState };
  return { label: "Cash on Delivery (COD)", status: "Pending collection on delivery", state: "unpaid" as PaymentState };
}

export function refundStatusFor(state: PaymentState) {
  if (state === "paid") return "Refund in progress";
  if (state === "unverified") return "Refund if transfer received";
  return "No payment taken";
}

export function methodOf(shipping: string): PaymentMethod {
  try {
    const value = (JSON.parse(shipping || "{}") as { paymentMethod?: unknown }).paymentMethod;
    return isPaymentMethod(value) ? value : "cod";
  } catch { return "cod"; }
}
