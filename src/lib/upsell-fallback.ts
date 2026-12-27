// Fallback path for the $12 Brain Boost Cards add-on.
//
// The sealed one-click upsell block can only charge a payment method it can
// reuse without a new confirmation — a card on file. Wallet buyers (Apple Pay /
// Google Pay) and any order whose one-click token is missing need a real,
// tappable checkout for the same $12 product instead.
//
// That fallback is a sealed PaymentCheckoutBlock, which sells the buyer's
// persisted selection. This module points that selection at the Brain Boost
// product alone, puts the buyer's real selection back afterwards, and keeps the
// order they already paid so the receipt can still show both.

import { readCheckoutOrder, type CheckoutOrder } from "@/integrations/payments";

import { BRAIN_BOOST_UPSELL } from "./upsell-order";

/** The documented checkout handoff key (see the Payments checkout reference). */
const SELECTION_KEY = "vibe.checkout.selection.v1";
/** Our own key: the order the buyer already paid, before the add-on. */
const BASE_ORDER_KEY = "vibe.upsell.base-order.v1";

function localStore(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function sessionStore(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Point the checkout handoff at the $12 Brain Boost Cards product only, so the
 * fallback block sells nothing but the add-on. Returns a function that puts the
 * buyer's previous selection back, so the main order and its order bumps are
 * never lost.
 */
export function prepareBrainBoostSelection(): () => void {
  const storage = localStore();
  let previous: string | null = null;
  try {
    previous = storage?.getItem(SELECTION_KEY) ?? null;
    storage?.setItem(
      SELECTION_KEY,
      JSON.stringify({
        items: [{ priceId: BRAIN_BOOST_UPSELL.priceId, quantity: 1 }],
      }),
    );
  } catch {
    // Storage refused — the block shows its own empty state.
  }

  return () => {
    try {
      if (previous === null) storage?.removeItem(SELECTION_KEY);
      else storage?.setItem(SELECTION_KEY, previous);
    } catch {
      // ignore
    }
  };
}

function isOrder(value: unknown): value is CheckoutOrder {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const order = value as Record<string, unknown>;
  if (typeof order["orderId"] !== "string" || !order["orderId"]) return false;
  if (typeof order["currency"] !== "string") return false;
  const amount = order["amount"];
  if (typeof amount !== "number" || !Number.isFinite(amount)) return false;
  if (!Array.isArray(order["lines"])) return false;
  const totals = order["totals"];
  if (!totals || typeof totals !== "object") return false;
  const t = totals as Record<string, unknown>;
  return (
    typeof t["subtotal"] === "number" &&
    typeof t["totalDueToday"] === "number" &&
    Array.isArray(t["taxes"])
  );
}

/**
 * Remember the order the buyer already paid. The fallback checkout writes its
 * own (add-on only) order summary when it completes, so without this the
 * thank-you receipt would lose the toolkit the buyer actually bought.
 */
export function saveBaseOrder(): void {
  const order = readCheckoutOrder();
  if (!order) return;
  const storage = sessionStore();
  if (!storage) return;
  try {
    storage.setItem(BASE_ORDER_KEY, JSON.stringify(order));
  } catch {
    // ignore
  }
}

/** The order saved before the add-on checkout, if any. */
export function readBaseOrder(): CheckoutOrder | null {
  const storage = sessionStore();
  if (!storage) return null;
  try {
    const raw = storage.getItem(BASE_ORDER_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isOrder(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

/** True when the paid order holds nothing but the $12 add-on. */
export function isBrainBoostOnlyOrder(order: CheckoutOrder): boolean {
  return (
    order.lines.length > 0 &&
    order.lines.every((line) => line.productId === BRAIN_BOOST_UPSELL.productId)
  );
}

/**
 * True only for an order that really is the $12 add-on: nothing but Brain Boost
 * Cards, and at least $12 charged. The fallback checkout can also resolve the
 * PRIMARY payment on a redirect return, so its reported order is checked here
 * before the add-on is ever recorded as paid.
 */
export function isPaidBrainBoostOrder(order: CheckoutOrder): boolean {
  return (
    isBrainBoostOnlyOrder(order) &&
    order.amount >= BRAIN_BOOST_UPSELL.unitAmount
  );
}
