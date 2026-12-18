// State machine for the Brain Boost one-click upsell CTAs.
//
// The sealed block charges on its own, but its accept handler sets an internal
// processing flag and awaits a backend request. When that request is slow (or
// never settles on a browser without AbortSignal.timeout) the SDK's own button
// stays on "Processing…" forever. This hook gives the page's orange CTAs a real
// processing state with a hard watchdog, surfaces the SDK's actual error text,
// and forwards to the thank-you page as soon as the block settles.

import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import {
  funnelSearchForNavigation,
  persistFunnelParams,
} from "@/lib/funnel-params";
import { recordUpsellAccepted } from "@/lib/upsell-order";
import {
  clickUpsellAccept,
  readUpsellError,
  watchUpsellOffer,
  type UpsellOfferState,
} from "@/lib/upsell-native";

/** How long an orange CTA waits for the native accept before giving up. */
const WATCHDOG_MS = 12000;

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

  useEffect(() => {
    persistFunnelParams();
    const search = funnelSearchForNavigation();
    thanksSearchRef.current = search;
    setThanksSearch(search);
  }, []);

  const clearWatchdog = useCallback(() => {
    if (watchdog.current !== null) {
      window.clearTimeout(watchdog.current);
      watchdog.current = null;
    }
  }, []);

  useEffect(() => clearWatchdog, [clearWatchdog]);

  const goToThanks = useCallback(() => {
    clearWatchdog();
    navigate({ to: "/thank-you", search: thanksSearchRef.current });
  }, [clearWatchdog, navigate]);

  // Record the acceptance so the thank-you receipt can fold the $12 add-on into
  // the main line-item list. Catches the SDK's own accept button as well as the
  // orange CTAs that click it.
  useEffect(() => {
    const section = document.getElementById("upsell-section");
    if (!section) return;
    const onClick = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const control = target.closest(
        "button, [role='button'], a[href], input[type='submit']",
      );
      if (!control) return;
      if (control.getAttribute("data-upsell-action") === "decline") return;
      // The unavailable card's "Continue" link is not an acceptance.
      if (control.closest(".ghl-payment-checkout__empty")) return;
      if (control.closest(".ghl-payment-checkout__success")) return;
      recordUpsellAccepted();
    };
    section.addEventListener("click", onClick, true);
    return () => section.removeEventListener("click", onClick, true);
  }, [upsellKey]);

  // Track the sealed block's state. A settled accepted/declined card means the
  // SDK finished, so forward to the thank-you page even if its own nextPath
  // redirect was skipped.
  useEffect(() => {
    const section = document.getElementById("upsell-section");
    if (!section) return;
    return watchUpsellOffer(section, (state) => {
      setOfferState(state);
      if (state === "accepted") {
        recordUpsellAccepted();
        goToThanks();
      } else if (state === "declined") {
        goToThanks();
      }
    });
  }, [upsellKey, goToThanks]);

  const scrollToNotice = useCallback(() => {
    document
      .getElementById("offer-unavailable")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const failCta = useCallback(
    (message: string, remount = false) => {
      clearWatchdog();
      setCtaState("error");
      setCtaError(message);
      if (remount) setUpsellKey((key) => key + 1);
    },
    [clearWatchdog],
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
    if (offerState === "unavailable" || offerState === "pending-order") {
      scrollToNotice();
      return;
    }

    setCtaState("processing");
    setCtaError("");
    clearWatchdog();
    // Hard stop: if the native accept neither confirms nor redirects, reset the
    // button and say what happened instead of spinning forever.
    watchdog.current = window.setTimeout(() => {
      const live = document.getElementById("upsell-section");
      const sdkError = live ? readUpsellError(live) : "";
      failCta(
        sdkError ||
          "We couldn't confirm the $12 add-on in time. If you were charged, your receipt will arrive by email — please wait a few minutes before trying again.",
      );
    }, WATCHDOG_MS);

    clickUpsellAccept(section, {
      onAccept: recordUpsellAccepted,
      onMissing: () =>
        failCta(
          "The one-click offer isn't ready yet. Use the orange button below to add it.",
          true,
        ),
    });
  }, [clearWatchdog, ctaState, failCta, offerState, scrollToNotice]);

  return {
    offerState,
    ctaState,
    ctaError,
    upsellKey,
    thanksSearch,
    triggerNativeAccept,
    scrollToNotice,
  };
}
