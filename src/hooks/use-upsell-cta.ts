// State machine for the Brain Boost one-click upsell CTAs.
//
// The sealed block charges on its own, but its accept handler sets an internal
// processing flag and awaits a backend request. When that request is slow (or
// never settles on a browser without AbortSignal.timeout) the SDK's own button
// stays on "Processing…" forever. This hook gives the page's orange CTAs a real
// processing state with a hard watchdog, surfaces the SDK's actual error text,
// and forwards to the thank-you page as soon as the block settles.
//
// Acceptance is recorded ONLY once a $12 charge can actually have happened: the
// buyer clicked the offer in this page view AND the SDK settled on its accepted
// card, or the fallback $12 checkout reported an order that really is the $12
// add-on. The record is tied to the primary order it was charged for. A timeout,
// an SDK error, a re-enabled button or a decline clears the flag, so the
// thank-you receipt can never show a $12 line that was never charged.
//
// The one-click block can only charge a reusable card. Wallet buyers (Apple Pay
// / Google Pay) and orders without a one-click token get a real $12 checkout
// instead: revealed automatically within 3 seconds when the block has no usable
// accept control, and always available from the page's own link.

import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import { readCheckoutOrder, type CheckoutOrder } from "@/integrations/payments";
import {
  funnelSearchForNavigation,
  persistFunnelParams,
} from "@/lib/funnel-params";
import { clearUpsellAccepted, recordUpsellAccepted } from "@/lib/upsell-order";
import { isPaidBrainBoostOrder, readBaseOrder } from "@/lib/upsell-fallback";
import {
  clickUpsellAccept,
  hasUpsellReacted,
  readUpsellError,
  readUpsellState,
  watchUpsellOffer,
  type UpsellOfferState,
} from "@/lib/upsell-native";

/** How long an orange CTA waits for the native accept before giving up. */
const WATCHDOG_MS = 12000;
/** How long the SDK gets to react to the click before we call it a failure. */
const REACTION_MS = 700;
/** How long the one-click block gets to render a usable accept control. */
const FALLBACK_MS = 3000;

const FALLBACK_HINT =
  "Use the $12 payment option below to add Brain Boost Cards.";

export type UpsellCtaState = "idle" | "processing" | "error";

export type UpsellCta = {
  /** The sealed block's own state (ready, unavailable, accepted, ...). */
  offerState: UpsellOfferState;
  /** The orange CTA's state. */
  ctaState: UpsellCtaState;
  /** The message shown under the CTA when `ctaState` is "error". */
  ctaError: string;
  /** Key for the sealed block; bumping it remounts (resets) the SDK. */
  upsellKey: number;
  /** Funnel params to carry into the thank-you page. */
  thanksSearch: Record<string, string>;
  /** True once the real $12 checkout should be on the page. */
  fallbackVisible: boolean;
  /** Fire the native $12 one-click accept. */
  triggerNativeAccept: () => void;
  /** Reveal the real $12 checkout (wallet buyers, broken one-click). */
  showFallback: () => void;
  /** The fallback $12 checkout reported a paid order. */
  handleFallbackPaid: (order: CheckoutOrder) => void;
  /** Scroll to the page's own $12 checkout panel. */
  scrollToNotice: () => void;
  /** Scroll to the sealed block so its own accept button is on screen. */
  scrollToNativePanel: () => void;
};

export function useUpsellCta(): UpsellCta {
  const navigate = useNavigate();

  const [thanksSearch, setThanksSearch] = useState<Record<string, string>>({});
  const thanksSearchRef = useRef<Record<string, string>>({});
  const [offerState, setOfferState] = useState<UpsellOfferState>("pending");
  const [ctaState, setCtaState] = useState<UpsellCtaState>("idle");
  const [ctaError, setCtaError] = useState("");
  const [upsellKey, setUpsellKey] = useState(0);
  const [fallbackVisible, setFallbackVisible] = useState(false);

  const watchdog = useRef<number | null>(null);
  const reaction = useRef<number | null>(null);
  const cancelClick = useRef<(() => void) | null>(null);
  /** True only once a $12 charge has actually completed. */
  const recorded = useRef(false);
  /** True once the buyer clicked the offer in this page view. */
  const clicked = useRef(false);

  /**
   * The order the add-on belongs to: the primary order the buyer just paid. The
   * fallback checkout overwrites the stored summary with its own $12 order, so
   * the order saved before it wins; a summary holding only the add-on is never
   * treated as the primary order.
   */
  const primaryOrderId = useCallback((): string => {
    const base = readBaseOrder();
    if (base) return base.orderId;
    const paid = readCheckoutOrder();
    if (!paid) return "";
    return isPaidBrainBoostOrder(paid) ? "" : paid.orderId;
  }, []);

  useEffect(() => {
    persistFunnelParams();
    const search = funnelSearchForNavigation();
    thanksSearchRef.current = search;
    setThanksSearch(search);
  }, []);

  const clearTimers = useCallback(() => {
    if (watchdog.current !== null) {
      window.clearTimeout(watchdog.current);
      watchdog.current = null;
    }
    if (reaction.current !== null) {
      window.clearTimeout(reaction.current);
      reaction.current = null;
    }
    if (cancelClick.current) {
      cancelClick.current();
      cancelClick.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  /**
   * Write the $12 line only when a charge can actually have happened: the buyer
   * clicked the offer in this page view, and the add-on can be tied to the order
   * they just paid. A success card that appears without a click is the SDK
   * resolving the PRIMARY payment's return params, not a $12 charge.
   */
  const markAccepted = useCallback(() => {
    if (recorded.current) return;
    if (!clicked.current) return;
    const orderId = primaryOrderId();
    if (!orderId) return;
    recorded.current = true;
    recordUpsellAccepted(orderId);
  }, [primaryOrderId]);

  /**
   * Clear the $12 line. A confirmed charge is never un-marked; every other path
   * (timeout, SDK error, re-enabled button, decline) clears it outright, so the
   * thank-you receipt never shows an add-on that was not charged.
   */
  const unmarkAccepted = useCallback(() => {
    if (recorded.current) return;
    clearUpsellAccepted();
  }, []);

  const goToThanks = useCallback(() => {
    clearTimers();
    navigate({ to: "/thank-you", search: thanksSearchRef.current });
  }, [clearTimers, navigate]);

  const showFallback = useCallback(() => {
    setFallbackVisible(true);
  }, []);

  // Track the sealed block's state. A settled accepted/declined card means the
  // SDK finished, so forward to the thank-you page even if its own nextPath
  // redirect was skipped.
  useEffect(() => {
    const section = document.getElementById("upsell-section");
    if (!section) return;
    return watchUpsellOffer(section, (state) => {
      setOfferState(state);
      if (state === "accepted") {
        // The SDK settled on its accepted card: the $12 charge completed.
        markAccepted();
        goToThanks();
      } else if (state === "declined") {
        unmarkAccepted();
        goToThanks();
      } else if (state === "ready") {
        // The SDK re-enabled its button: the previous attempt did not charge.
        unmarkAccepted();
      } else if (state === "unavailable" || state === "pending-order") {
        // No one-click token for this order, so the block cannot charge a
        // saved card. Wallet buyers need the real $12 checkout instead.
        unmarkAccepted();
        setFallbackVisible(true);
      }
    });
  }, [upsellKey, goToThanks, markAccepted, unmarkAccepted]);

  // The one-click block gets 3 seconds to render a usable accept control. If it
  // has not, offer the real $12 checkout rather than leaving a wallet buyer with
  // a button that cannot charge.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const section = document.getElementById("upsell-section");
      const state = section ? readUpsellState(section) : "pending";
      if (state === "ready" || state === "accepted" || state === "declined") {
        return;
      }
      setFallbackVisible(true);
    }, FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // A charge can only start from a real click on the offer. The SDK also shows
  // its success card when it resolves the PRIMARY payment's return params, so a
  // success card on its own is not proof of a $12 charge — a click is.
  useEffect(() => {
    const section = document.getElementById("upsell-section");
    if (!section) return;
    const onClick = () => {
      clicked.current = true;
    };
    section.addEventListener("click", onClick, true);
    return () => section.removeEventListener("click", onClick, true);
  }, [upsellKey]);

  const scrollToNotice = useCallback(() => {
    document
      .getElementById("offer-fallback")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const scrollToNativePanel = useCallback(() => {
    document
      .getElementById("upsell-panel")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const failCta = useCallback(
    (message: string, remount = false) => {
      clearTimers();
      unmarkAccepted();
      setCtaState("error");
      setCtaError(message);
      // A failed one-click attempt is exactly when a wallet buyer needs the
      // real $12 checkout.
      setFallbackVisible(true);
      if (remount) setUpsellKey((key) => key + 1);
    },
    [clearTimers, unmarkAccepted],
  );

  const triggerNativeAccept = useCallback(() => {
    if (ctaState === "processing") return;
    const section = document.getElementById("upsell-section");
    if (!section) {
      failCta(
        "The one-click offer hasn't loaded yet. Use the $12 payment option below.",
      );
      return;
    }
    // The order is still being processed: there is nothing to charge yet.
    if (offerState === "pending-order") {
      showFallback();
      scrollToNotice();
      return;
    }

    clearTimers();
    // A real gesture on the offer: this is what makes a later success card
    // trustworthy.
    clicked.current = true;
    setCtaState("processing");
    setCtaError("");

    // Hard stop: if the native accept neither confirms nor redirects, reset the
    // button, clear the add-on flag and say what happened instead of spinning
    // forever.
    watchdog.current = window.setTimeout(() => {
      const live = document.getElementById("upsell-section");
      const sdkError = live ? readUpsellError(live) : "";
      failCta(
        sdkError ||
          "We couldn't confirm the $12 add-on in time. Use the $12 payment option below to add it now.",
      );
      scrollToNotice();
    }, WATCHDOG_MS);

    cancelClick.current = clickUpsellAccept(section, {
      // The SDK got the click. Give it ~700ms to react before declaring failure.
      onClicked: () => {
        if (reaction.current !== null) window.clearTimeout(reaction.current);
        reaction.current = window.setTimeout(() => {
          reaction.current = null;
          const live = document.getElementById("upsell-section");
          if (!live) return;
          // The SDK is charging (button disabled / busy / settled). The add-on
          // is recorded only when that charge actually completes — the state
          // watcher above owns that.
          if (hasUpsellReacted(live)) return;
          failCta(`The one-click charge didn't start. ${FALLBACK_HINT}`);
          scrollToNotice();
        }, REACTION_MS);
      },
      onMissing: () => {
        failCta(`The one-click offer isn't ready yet. ${FALLBACK_HINT}`, true);
        scrollToNotice();
      },
    });
  }, [
    clearTimers,
    ctaState,
    failCta,
    offerState,
    scrollToNotice,
    showFallback,
  ]);

  /**
   * The fallback $12 checkout completed. Its block can also resolve the PRIMARY
   * payment on a redirect return, so the order it reports must really be the $12
   * add-on before anything is recorded or the buyer is moved on.
   */
  const handleFallbackPaid = useCallback(
    (order: CheckoutOrder) => {
      if (!isPaidBrainBoostOrder(order)) return;
      const orderId = primaryOrderId();
      if (!orderId) return;
      recorded.current = true;
      recordUpsellAccepted(orderId);
      goToThanks();
    },
    [goToThanks, primaryOrderId],
  );

  return {
    offerState,
    ctaState,
    ctaError,
    upsellKey,
    thanksSearch,
    fallbackVisible,
    triggerNativeAccept,
    showFallback,
    handleFallbackPaid,
    scrollToNotice,
    scrollToNativePanel,
  };
}
