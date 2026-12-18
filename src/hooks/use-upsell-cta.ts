// State machine for the Brain Boost one-click upsell CTAs.
//
// The sealed block charges on its own, but its accept handler sets an internal
// processing flag and awaits a backend request. When that request is slow (or
// never settles on a browser without AbortSignal.timeout) the SDK's own button
// stays on "Processing…" forever. This hook gives the page's orange CTAs a real
// processing state with a hard watchdog, surfaces the SDK's actual error text,
// and forwards to the thank-you page as soon as the block settles.
//
// Acceptance is only recorded AFTER the SDK reacts (it disables the button /
// shows its own error / settles). A failed attempt clears the flag again, so the
// thank-you receipt never shows a $12 line that was never charged.

import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import {
  funnelSearchForNavigation,
  persistFunnelParams,
} from "@/lib/funnel-params";
import { clearUpsellAccepted, recordUpsellAccepted } from "@/lib/upsell-order";
import {
  clickUpsellAccept,
  hasUpsellReacted,
  readUpsellError,
  watchUpsellOffer,
  type UpsellOfferState,
} from "@/lib/upsell-native";

/** How long an orange CTA waits for the native accept before giving up. */
const WATCHDOG_MS = 12000;
/** How long the SDK gets to react to the click before we call it a failure. */
const REACTION_MS = 700;

const FALLBACK_HINT =
  "Tap the orange button in the box above to add Brain Boost Cards.";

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
  /** Fire the native $12 one-click accept. */
  triggerNativeAccept: () => void;
  /** Scroll to the page's own notice card. */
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

  const watchdog = useRef<number | null>(null);
  const reaction = useRef<number | null>(null);
  const cancelClick = useRef<(() => void) | null>(null);
  /** True once the SDK took a click and the $12 line was written. */
  const recorded = useRef(false);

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

  /** Write the $12 line only after the SDK has actually reacted. */
  const markAccepted = useCallback(() => {
    if (recorded.current) return;
    recorded.current = true;
    recordUpsellAccepted();
  }, []);

  /** Undo a provisional acceptance when the charge did not go through. */
  const unmarkAccepted = useCallback(() => {
    if (!recorded.current) return;
    recorded.current = false;
    clearUpsellAccepted();
  }, []);

  const goToThanks = useCallback(() => {
    clearTimers();
    navigate({ to: "/thank-you", search: thanksSearchRef.current });
  }, [clearTimers, navigate]);

  // Track the sealed block's state. A settled accepted/declined card means the
  // SDK finished, so forward to the thank-you page even if its own nextPath
  // redirect was skipped.
  useEffect(() => {
    const section = document.getElementById("upsell-section");
    if (!section) return;
    return watchUpsellOffer(section, (state) => {
      setOfferState(state);
      if (state === "accepted") {
        markAccepted();
        goToThanks();
      } else if (state === "declined") {
        unmarkAccepted();
        goToThanks();
      } else if (state === "ready") {
        // The SDK re-enabled its button: the previous attempt did not charge.
        unmarkAccepted();
      }
    });
  }, [upsellKey, goToThanks, markAccepted, unmarkAccepted]);

  const scrollToNotice = useCallback(() => {
    document
      .getElementById("offer-unavailable")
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
      if (remount) setUpsellKey((key) => key + 1);
    },
    [clearTimers, unmarkAccepted],
  );

  const triggerNativeAccept = useCallback(() => {
    if (ctaState === "processing") return;
    const section = document.getElementById("upsell-section");
    if (!section) {
      failCta(
        "The one-click offer hasn't loaded yet. Please refresh this page and try again.",
      );
      return;
    }
    // The order is still being processed: there is nothing to charge yet.
    if (offerState === "pending-order") {
      scrollToNotice();
      return;
    }

    clearTimers();
    setCtaState("processing");
    setCtaError("");

    // Hard stop: if the native accept neither confirms nor redirects, reset the
    // button and say what happened instead of spinning forever.
    watchdog.current = window.setTimeout(() => {
      const live = document.getElementById("upsell-section");
      const sdkError = live ? readUpsellError(live) : "";
      failCta(
        sdkError ||
          "We couldn't confirm the $12 add-on in time. If you were charged, your receipt will arrive by email — please wait a few minutes before trying again.",
      );
      scrollToNativePanel();
    }, WATCHDOG_MS);

    cancelClick.current = clickUpsellAccept(section, {
      // The SDK got the click. Give it ~700ms to react before declaring failure.
      onClicked: () => {
        if (reaction.current !== null) window.clearTimeout(reaction.current);
        reaction.current = window.setTimeout(() => {
          reaction.current = null;
          const live = document.getElementById("upsell-section");
          if (!live) return;
          if (hasUpsellReacted(live)) {
            // The SDK is charging (button disabled / busy / settled).
            markAccepted();
            return;
          }
          failCta(`The one-click charge didn't start. ${FALLBACK_HINT}`);
          scrollToNativePanel();
        }, REACTION_MS);
      },
      onMissing: () => {
        failCta(`The one-click offer isn't ready yet. ${FALLBACK_HINT}`, true);
        scrollToNativePanel();
      },
    });
  }, [
    clearTimers,
    ctaState,
    failCta,
    markAccepted,
    offerState,
    scrollToNativePanel,
    scrollToNotice,
  ]);

  return {
    offerState,
    ctaState,
    ctaError,
    upsellKey,
    thanksSearch,
    triggerNativeAccept,
    scrollToNotice,
    scrollToNativePanel,
  };
}
