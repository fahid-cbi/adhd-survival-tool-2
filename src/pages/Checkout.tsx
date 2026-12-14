import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, ArrowLeft, Check, Sparkles } from "lucide-react";

import { BASE_PRODUCT, ORDER_BUMPS } from "@/components/checkout/checkout-data";
import { OrderBumpsSection } from "@/components/checkout/OrderBumpsSection";
import {
  PaymentCheckoutBlock,
  isCheckoutReturn,
} from "@/integrations/payments";
import {
  funnelSearchForNavigation,
  persistFunnelParams,
  isValidEmail,
  storeEmail,
} from "@/lib/funnel-params";
import { clearUpsellAccepted } from "@/lib/upsell-order";
import { AttributionHiddenFields } from "@/components/tracking/AttributionHiddenFields";

/**
 * Coupon placement inside the sealed checkout block.
 *
 * The block's own desktop layout is two columns: contact + payment on the left,
 * a sticky order summary on the right. The coupon field lives inside that
 * summary, so it sits off to the side (and, once the columns stack, below the
 * Pay button — i.e. at the very bottom of the page).
 *
 * Re-flow the block's own cards into one column at every width, in the order
 * contact → payment → order summary (items, coupon, totals) → Pay button. The
 * coupon now sits in the card directly above the Pay button on desktop and
 * mobile alike.
 *
 * Layout-only: no DOM moves, no fields hidden, no payment logic touched. If the
 * block's markup ever changes these selectors simply stop matching and the
 * block falls back to its own layout.
 */
const CHECKOUT_BLOCK_CSS = `
  .ghl-payment-checkout__shell {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) !important;
    gap: 24px !important;
  }
  .ghl-payment-checkout__main,
  .ghl-payment-checkout__aside { display: contents !important; }
  .ghl-payment-checkout__main > .ghl-payment-checkout__card { order: 2; }
  .ghl-payment-checkout__main > .ghl-payment-checkout__card:first-child { order: 1; }
  .ghl-payment-checkout__turnstile { order: 3; }
  .ghl-payment-checkout__aside > .ghl-payment-checkout__card {
    order: 4;
    position: static !important;
  }
  .ghl-payment-checkout__btn { order: 5; }
`;

export default function Checkout() {
  const navigate = useNavigate();

  const [baseChecked, setBaseChecked] = useState(true);
  const [selectedBumps, setSelectedBumps] = useState<Record<string, boolean>>(
    {},
  );
  const [isMounted, setIsMounted] = useState(false);

  const toggleBump = (id: string) => {
    setSelectedBumps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const selectedBumpList = ORDER_BUMPS.filter((b) => selectedBumps[b.id]);

  // Build items array from selection
  const items = [
    ...(baseChecked ? [{ priceId: BASE_PRODUCT.priceId, quantity: 1 }] : []),
    ...selectedBumpList.map((bump) => ({
      priceId: bump.priceId,
      quantity: 1,
    })),
  ];

  const selectionKey = JSON.stringify(items);

  // Read after hydration so the server and client first render match.
  const [isReturn, setIsReturn] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // Sync selection with localStorage for PaymentCheckoutBlock
  useEffect(() => {
    setIsMounted(true);
    setIsReturn(isCheckoutReturn());
    persistFunnelParams();
    // A new purchase starts clean: no stale upsell on the next receipt.
    clearUpsellAccepted();
    try {
      localStorage.setItem(
        "vibe.checkout.selection.v1",
        JSON.stringify({ items }),
      );
    } catch {
      // ignore in SSR
    }
  }, [selectionKey]);

  // Normalize the email the sealed checkout collects (trim + lowercase) and
  // keep it for the upsell + thank-you steps, so the CRM updates the same
  // contact instead of creating a duplicate one.
  useEffect(() => {
    const root = formRef.current;
    if (!root) return;
    const capture = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.type !== "email") return;
      if (isValidEmail(target.value)) storeEmail(target.value);
    };
    root.addEventListener("change", capture, true);
    root.addEventListener("blur", capture, true);
    return () => {
      root.removeEventListener("change", capture, true);
      root.removeEventListener("blur", capture, true);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-neutral-900 font-sans py-4 sm:py-6 px-4 sm:px-8 lg:px-12">
      <style>{CHECKOUT_BLOCK_CSS}</style>
      {/* Attribution + contact matching fields (utm_*, tid, contact_id, email) */}
      <AttributionHiddenFields formId="checkout" />
      {/* Top Header Link */}
      <div className="w-full mb-3 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to sales page</span>
        </Link>
        <span className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase flex items-center gap-1">
          <Lock className="w-3 h-3 text-emerald-600" />
          256-Bit SSL Encrypted
        </span>
      </div>

      {/* Main Single-Page Checkout Container */}
      <div className="w-full bg-white border border-neutral-200/90 rounded-xl shadow-xs overflow-hidden">
        {/* Header */}
        <div className="text-center pt-5 pb-4 px-4 sm:px-6 border-b border-neutral-100 bg-white">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#188bf6] tracking-tight">
            Checkout
          </h1>
          <p className="text-xs sm:text-sm font-medium text-neutral-600 mt-1">
            Upgrade Your Order &amp; Save!
          </p>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 space-y-6">
          {/* Base Product and Order Bumps Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-neutral-200">
              <span className="text-[12px] font-bold text-neutral-800 tracking-wider uppercase">
                Select Your Package
              </span>
            </div>

            {/* Base Product Row */}
            <div className="flex items-center justify-between py-3 px-4 border border-blue-200 bg-blue-50/50 rounded-lg">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  id="base-product"
                  checked={baseChecked}
                  onChange={(e) => setBaseChecked(e.target.checked)}
                  className="w-4 h-4 text-[#188bf6] rounded border-neutral-300 focus:ring-[#188bf6] cursor-pointer"
                />
                <label
                  htmlFor="base-product"
                  className="text-xs sm:text-sm font-bold text-neutral-900 cursor-pointer select-none"
                >
                  {BASE_PRODUCT.title}
                </label>
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#188bf6]">
                ${BASE_PRODUCT.price.toFixed(2)}
              </span>
            </div>

            {/* Order Bumps Section */}
            <OrderBumpsSection
              selectedBumps={selectedBumps}
              onToggleBump={toggleBump}
            />
          </div>

          {/* Native Platform Checkout with Contact Info (Phone required, Address hidden) and Real Payment Gateway */}
          <div className="pt-2">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-200 mb-4">
              <span className="text-[12px] font-bold text-neutral-800 tracking-wider uppercase">
                Customer Information &amp; Payment
              </span>
              <span className="text-[11px] text-neutral-500 flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-600" />
                No physical address needed · Instant digital download
              </span>
            </div>

            {(isMounted && items.length > 0) || isReturn ? (
              <div className="w-full" ref={formRef}>
                <PaymentCheckoutBlock
                  key={selectionKey}
                  upsellPath="/brain-boost-offer"
                  onSuccess={() =>
                    // Never skip straight to /thank-you: every paid order
                    // lands on the one-click Brain Boost offer first.
                    navigate({
                      to: "/brain-boost-offer",
                      search: funnelSearchForNavigation(),
                    })
                  }
                  fields={{ phone: "required", address: "hidden" }}
                />
              </div>
            ) : (
              <div className="py-8 text-center text-sm text-neutral-500 bg-neutral-50 rounded-lg border border-neutral-200">
                Please select at least one product above to proceed with
                checkout.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trust & Guarantees banner */}
      <div className="w-full mt-4 px-4 py-3 flex items-center justify-center gap-6 text-[11px] text-neutral-500 text-center">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Instant Download</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span>From an OT &amp; ADHD Mom</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Check className="w-4 h-4 text-sky-600 shrink-0" />
          <span>Print Tonight, Start Tomorrow</span>
        </span>
      </div>
    </div>
  );
}
