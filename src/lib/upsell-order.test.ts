// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";

import type { CheckoutOrder } from "@/integrations/payments";
import {
  BRAIN_BOOST_UPSELL,
  clearUpsellAccepted,
  mergeUpsellIntoOrder,
  recordUpsellAccepted,
} from "./upsell-order";

const ORDER_ID = "6b3170e3652657014b066a5f";

/** The $17 order from Dec 27: toolkit $27 with the $10 MMUDIS discount. */
function paidOrder(): CheckoutOrder {
  return {
    orderId: ORDER_ID,
    currency: "USD",
    amount: 17,
    lines: [
      {
        productId: "6acd1f2fa332b9e6cd1f9adf",
        priceId: "price_toolkit",
        name: "The ADHD Survival Toolkit for Parents",
        image: "",
        unitAmount: 27,
        quantity: 1,
      },
    ],
    totals: {
      subtotal: 27,
      discount: 10,
      couponCode: "MMUDIS",
      taxes: [],
      totalDueToday: 17,
    },
  };
}

describe("mergeUpsellIntoOrder", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("never adds the $12 add-on when no charge was recorded", () => {
    const merged = mergeUpsellIntoOrder(paidOrder());
    expect(merged.upsellAdded).toBe(false);
    expect(merged.order.amount).toBe(17);
    expect(merged.order.lines).toHaveLength(1);
  });

  it("adds the $12 add-on when it was charged for this order", () => {
    recordUpsellAccepted(ORDER_ID);
    const merged = mergeUpsellIntoOrder(paidOrder());
    expect(merged.upsellAdded).toBe(true);
    expect(merged.order.amount).toBe(29);
    expect(merged.order.totals.subtotal).toBe(39);
    expect(merged.order.totals.totalDueToday).toBe(29);
    expect(merged.order.lines.at(-1)?.priceId).toBe(BRAIN_BOOST_UPSELL.priceId);
  });

  it("ignores a record that belongs to a different order", () => {
    recordUpsellAccepted("some-other-order");
    const merged = mergeUpsellIntoOrder(paidOrder());
    expect(merged.upsellAdded).toBe(false);
    expect(merged.order.amount).toBe(17);
    // The stale record is dropped so it cannot leak into a later receipt.
    expect(window.sessionStorage.getItem("vibe.upsell.accepted.v1")).toBeNull();
  });

  it("ignores a legacy record with no order id", () => {
    window.sessionStorage.setItem(
      "vibe.upsell.accepted.v1",
      JSON.stringify(BRAIN_BOOST_UPSELL),
    );
    const merged = mergeUpsellIntoOrder(paidOrder());
    expect(merged.upsellAdded).toBe(false);
    expect(merged.order.amount).toBe(17);
  });

  it("does not double-add when the paid order already holds the add-on", () => {
    recordUpsellAccepted(ORDER_ID);
    const withAddon = mergeUpsellIntoOrder(paidOrder()).order;
    clearUpsellAccepted();
    recordUpsellAccepted(ORDER_ID);
    const again = mergeUpsellIntoOrder(withAddon);
    expect(again.upsellAdded).toBe(false);
    expect(again.order.amount).toBe(29);
  });
});
