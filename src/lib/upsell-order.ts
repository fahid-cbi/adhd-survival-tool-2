// Post-purchase upsell bookkeeping.
//
// The sealed one-click upsell block charges the saved card on its own, so the
// primary order summary written by the checkout does not contain the add-on.
// When the buyer accepts the offer we record it here, and the thank-you page
// folds it into the SAME "Here's what you ordered" list (one merged receipt,
// no duplicate upsell card). If the sealed block already wrote a merged order,
// the line is detected by priceId and nothing is added twice.

import type { CheckoutOrder, CheckoutOrderLine } from "@/integrations/payments";

/** The $12 Brain Boost Cards one-time upsell. */
export const BRAIN_BOOST_UPSELL = {
  productId: "6b0d9efea9d8bbbc6381e98a",
  priceId: "6b0d9effa9d8bbbc6381e992",
  name: "Brain Boost Cards",
  unitAmount: 12,
  quantity: 1,
} as const;

const STORAGE_KEY = "vibe.upsell.accepted.v1";

type AcceptedUpsell = {
  productId: string;
  priceId: string;
  name: string;
  unitAmount: number;
  quantity: number;
};

function storage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/** Remember that the buyer accepted the $12 add-on in this browser tab. */
export function recordUpsellAccepted(): void {
  const store = storage();
  if (!store) return;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(BRAIN_BOOST_UPSELL));
  } catch {
    // storage refused — the receipt simply shows the primary order
  }
}

/** Drop a stale acceptance so a new purchase starts with a clean receipt. */
export function clearUpsellAccepted(): void {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

function readAcceptedUpsell(): AcceptedUpsell | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const value = parsed as Record<string, unknown>;
    const { productId, priceId, name, unitAmount, quantity } = value;
    if (
      typeof productId !== "string" ||
      typeof priceId !== "string" ||
      typeof name !== "string" ||
      typeof unitAmount !== "number" ||
      !Number.isFinite(unitAmount) ||
      typeof quantity !== "number" ||
      !Number.isFinite(quantity) ||
      quantity <= 0
    ) {
      return null;
    }
    return { productId, priceId, name, unitAmount, quantity };
  } catch {
    return null;
  }
}

/**
 * Fold an accepted upsell into the paid order: one extra line at the end of the
 * main line-item list, with the amount added to both the subtotal and the total
 * paid today. Returns the order unchanged when there is nothing to merge or the
 * sealed block already included the line.
 */
export function mergeUpsellIntoOrder(order: CheckoutOrder): {
  order: CheckoutOrder;
  upsellAdded: boolean;
} {
  const upsell = readAcceptedUpsell();
  if (!upsell) return { order, upsellAdded: false };
  if (order.lines.some((line) => line.priceId === upsell.priceId)) {
    return { order, upsellAdded: false };
  }

  const added = upsell.unitAmount * upsell.quantity;
  const line: CheckoutOrderLine = {
    productId: upsell.productId,
    priceId: upsell.priceId,
    name: upsell.name,
    image: "",
    unitAmount: upsell.unitAmount,
    quantity: upsell.quantity,
  };

  return {
    order: {
      ...order,
      amount: order.amount + added,
      lines: [...order.lines, line],
      totals: {
        ...order.totals,
        subtotal: order.totals.subtotal + added,
        totalDueToday: order.totals.totalDueToday + added,
      },
    },
    upsellAdded: true,
  };
}
