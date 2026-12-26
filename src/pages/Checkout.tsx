import { useState, useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ShieldCheck, Lock, Check, Sparkles } from "lucide-react";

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
import { trackMetaEvent } from "@/lib/meta-pixel";
import { AttributionHiddenFields } from "@/components/tracking/AttributionHiddenFields";

/**
 * Vertical order on /checkout.
 *
 * The sealed block renders its own cards (contact, payment, captcha, pay button)
 * plus an aside order summary. Its desktop layout is two columns, so the summary
 * sits off to the side and the coupon ends up at the bottom of the page.
 *
 * We flatten the block's wrappers with `display: contents` so its cards become
 * siblings of this page's own "Select Your Package & Order Bumps" block inside a
 * single flex column, then place everything with CSS `order`:
 *
 *   1 your order (toolkit + order bumps)
 *   2 contact information
 *   3 payment (card details) + captcha
 *   4 order summary (items, coupon, subtotal, total)
 *   5 pay button
 *
 * Layout-only: no DOM moves, no fields hidden or duplicated, no payment logic
 * touched. If the block's markup ever changes these selectors stop matching and
 * the block simply falls back to its own layout.
 */
const CHECKOUT_BLOCK_CSS = `
  .checkout-flow {
    display: flex !important;
    flex-direction: column !important;
    gap: 20px !important;
  }
  .checkout-package { order: 1; }
  /* The sealed block mounts one tick after hydration. Reserving the loading
     placeholder's height means the swap cannot push the page down (CLS). */
  .checkout-placeholder {
    order: 2;
    min-height: 520px;
  }

  /* Flatten every wrapper between the page and the block's own cards. */
  .checkout-payment,
  .checkout-block-host,
  .checkout-block-host > div,
  .checkout-flow .ghl-payment-checkout,
  .checkout-flow .ghl-payment-checkout__shell,
  .checkout-flow .ghl-payment-checkout__main,
  .checkout-flow .ghl-payment-checkout__aside {
    display: contents !important;
  }

  /* 2 — Contact information */
  .checkout-flow .ghl-payment-checkout__main > .ghl-payment-checkout__card:nth-child(1) {
    order: 2;
  }
  /* 3 — Payment (card details) */
  .checkout-flow .ghl-payment-checkout__main > .ghl-payment-checkout__card:nth-child(2) {
    order: 3;
  }
  /* Captcha stays with the payment card, ahead of the summary. */
  .checkout-flow .ghl-payment-checkout__main > *:not(.ghl-payment-checkout__card):not(.ghl-payment-checkout__btn) {
    order: 3;
  }
  /* 4 — Order summary: items, coupon, subtotal, total */
  .checkout-flow .ghl-payment-checkout__aside > * {
    order: 4;
    position: static !important;
  }
  /* 5 — Pay button */
  .checkout-flow .ghl-payment-checkout__btn {
    order: 5;
  }

  /* Instant digital downloads: no shipping method section at all. */
  .checkout-flow .ghl-payment-checkout div:has(> h2[id$="-shippingMethod"]) {
    display: none !important;
  }

  /* Quantity is always 1: no plus/minus steppers and no "Remove" links. */
  .checkout-flow .ghl-payment-checkout__line-edit,
  .checkout-flow .ghl-payment-checkout__remove {
    display: none !important;
  }
`;

/**
 * The buyer fields the sealed block renders that we must survive a remount:
 * full name, email, phone and the coupon code input.
 */
const RESTORE_SELECTORS = [
  '[id$="-fullName"]',
  '[id$="-email"]',
  '[id$="-phone"]',
  "#ghl-checkout-coupon",
];

export default function Checkout() {
  const navigate = useNavigate();

  const [selectedBumps, setSelectedBumps] = useState<Record<string, boolean>>(
    {},
  );
  const [isMounted, setIsMounted] = useState(false);

  // Read after hydration so the server and client first render match.
  const [isReturn, setIsReturn] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // Toggling a bump changes `selectionKey`, which remounts the sealed block and
  // wipes whatever the buyer already typed. Capture the field values and the
  // scroll offset before the remount, then put them back once the new form has
  // mounted. `null` means "first mount — nothing to restore".
  const pendingRestoreRef = useRef<{
    values: Array<[string, string]>;
    scrollY: number;
  } | null>(null);

  const captureFormState = () => {
    const root = formRef.current;
    const values: Array<[string, string]> = [];
    if (root) {
      for (const selector of RESTORE_SELECTORS) {
        const field = root.querySelector<HTMLInputElement>(selector);
        if (field?.value) values.push([selector, field.value]);
      }
    }
    return {
      values,
      scrollY: typeof window === "undefined" ? 0 : window.scrollY,
    };
  };

  // Functional update only, so every other bump keeps its exact state.
  const toggleBump = (id: string) => {
    pendingRestoreRef.current = captureFormState();
    setSelectedBumps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const selectedBumpList = ORDER_BUMPS.filter((b) => selectedBumps[b.id]);

  // The toolkit is always included — it can never be unselected, so it is
  // always part of the order total.
  const items = [
    { priceId: BASE_PRODUCT.priceId, quantity: 1 },
    ...selectedBumpList.map((bump) => ({
      priceId: bump.priceId,
      quantity: 1,
    })),
  ];

  const selectionKey = JSON.stringify(items);

  // Meta Pixel: one InitiateCheckout per checkout mount (a ref keeps React's
  // double-invoked dev effect from firing it twice).
  const firedInitiateCheckout = useRef(false);
  useEffect(() => {
    if (firedInitiateCheckout.current) return;
    firedInitiateCheckout.current = true;
    trackMetaEvent("InitiateCheckout");
  }, []);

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

  // Put the buyer's typed values and scroll position back after a bump-change
  // remount. Skipped on the first mount because no capture is pending.
  useEffect(() => {
    const pending = pendingRestoreRef.current;
    if (!pending) return;
    pendingRestoreRef.current = null;

    const root = formRef.current;
    if (!root) return;

    const entries = pending.values;
    let finished = false;
    let restored = false;
    let graceTimer: number | undefined;
    let hardTimer: number | undefined;
    let pinFrame: number | undefined;

    // Keep the viewport where the buyer left it while the form is torn down and
    // rebuilt (the page briefly gets shorter, which would clamp the scroll).
    const pinScroll = () => {
      if (finished) return;
      window.scrollTo({ top: pending.scrollY, behavior: "instant" });
      pinFrame = window.requestAnimationFrame(pinScroll);
    };
    const stopPinning = () => {
      if (pinFrame !== undefined) window.cancelAnimationFrame(pinFrame);
      pinFrame = undefined;
    };

    const applyValue = (field: HTMLInputElement, value: string) => {
      const descriptor =
        Object.getOwnPropertyDescriptor(
          Object.getPrototypeOf(field),
          "value",
        ) ??
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
      if (descriptor?.set) descriptor.set.call(field, value);
      else field.value = value;
      field.dispatchEvent(new Event("input", { bubbles: true }));
      field.dispatchEvent(new Event("change", { bubbles: true }));
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      observer.disconnect();
      stopPinning();
      window.clearTimeout(hardTimer);
      if (graceTimer !== undefined) window.clearTimeout(graceTimer);
      // Nothing the remount auto-focused may scroll the page on its own.
      const active = document.activeElement;
      if (active instanceof HTMLInputElement && root.contains(active)) {
        active.blur();
      }
      window.scrollTo({ top: pending.scrollY, behavior: "instant" });
    };

    const attempt = () => {
      if (finished) return;
      if (entries.length === 0) {
        finish();
        return;
      }
      let allFound = true;
      for (const [selector, value] of entries) {
        const field = root.querySelector<HTMLInputElement>(selector);
        if (!field) {
          allFound = false;
          continue;
        }
        if (field.value === value) continue;
        // After the first pass only refill fields the SDK cleared again.
        if (restored && field.value !== "") continue;
        applyValue(field, value);
      }
      if (!allFound || restored) return;
      restored = true;
      graceTimer = window.setTimeout(finish, 800);
    };

    const observer = new MutationObserver(attempt);
    observer.observe(root, { childList: true, subtree: true });
    hardTimer = window.setTimeout(finish, 3000);

    // A deliberate scroll from the buyer wins over the pinning loop.
    const cancelPin = () => stopPinning();
    window.addEventListener("wheel", cancelPin, { passive: true });
    window.addEventListener("touchstart", cancelPin, { passive: true });
    window.addEventListener("keydown", cancelPin);

    pinScroll();
    attempt();

    return () => {
      observer.disconnect();
      stopPinning();
      window.clearTimeout(hardTimer);
      if (graceTimer !== undefined) window.clearTimeout(graceTimer);
      window.removeEventListener("wheel", cancelPin);
      window.removeEventListener("touchstart", cancelPin);
      window.removeEventListener("keydown", cancelPin);
    };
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

  // The catalog names carry a price suffix ("… @ 27"). Strip it from the order
  // summary display only, so buyers read "The ADHD Survival Toolkit for
  // Parents". Display-only: the block's own data and prices are untouched.
  useEffect(() => {
    const root = formRef.current;
    if (!root) return;
    const SUFFIX = /\s*@\s*\d+(?:[.,]\d+)?\s*$/;
    const clean = () => {
      root
        .querySelectorAll(".ghl-payment-checkout__summary-line p")
        .forEach((node) => {
          const text = node.textContent ?? "";
          if (!SUFFIX.test(text)) return;
          const cleaned = text.replace(SUFFIX, "");
          if (cleaned && cleaned !== text) node.textContent = cleaned;
        });
    };
    clean();
    const observer = new MutationObserver(clean);
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-neutral-900 font-sans py-4 sm:py-6 px-4 sm:px-8 lg:px-12">
      <style>{CHECKOUT_BLOCK_CSS}</style>
      {/* Attribution fields (utm_*, tid, click ids) + normalized email */}
      <AttributionHiddenFields formId="checkout" />
      {/* Secure-checkout badge */}
      <div className="w-full mb-3 flex items-center justify-end">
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
          <p className="text-[11px] text-neutral-500 mt-1.5 inline-flex items-center gap-1">
            <Lock className="w-3 h-3 text-emerald-600" />
            No physical address needed · Instant digital download
          </p>
        </div>

        {/* One ordered column: your order/bumps → contact → payment → summary → pay */}
        <div className="checkout-flow p-5 sm:p-8 lg:p-10">
          {/* 1 — Your Order: toolkit + order bumps */}
          <div className="checkout-package space-y-3">
            <div className="flex items-center justify-between pb-1 border-b border-neutral-200">
              <span className="text-[12px] font-bold text-neutral-800 tracking-wider uppercase">
                Your Order
              </span>
            </div>

            {/* Base product — always included, cannot be unselected */}
            <div className="flex items-center justify-between py-3 px-4 border border-blue-200 bg-blue-50/50 rounded-lg">
              <div className="flex items-center gap-3">
                <span
                  className="flex items-center justify-center w-6 h-6 rounded-full bg-[#16a34a] text-white shrink-0"
                  aria-hidden="true"
                >
                  <Check className="w-4 h-4" strokeWidth={3} />
                </span>
                <span className="text-xs sm:text-sm font-bold text-neutral-900 select-none">
                  {BASE_PRODUCT.title}
                </span>
                <span className="sr-only">Included in your order</span>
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

          {/* 2 / 3 / 4 / 5 — Sealed checkout: contact, payment, summary, pay */}
          <div className="checkout-payment" ref={formRef}>
            {(isMounted && items.length > 0) || isReturn ? (
              <div className="checkout-block-host">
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
              <div className="checkout-placeholder py-8 text-center text-sm text-neutral-500 bg-neutral-50 rounded-lg border border-neutral-200">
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
