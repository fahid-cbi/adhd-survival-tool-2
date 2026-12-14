// Browser helpers for the sealed one-click upsell block.
//
// The SDK renders its accept control asynchronously (and, in some builds, inside
// a shadow root), and without a payment session it renders its own "This offer
// is no longer available" card instead. The page's orange CTAs therefore have to
// find the real control rather than assume it exists. Everything here is
// browser-only and is called from effects / event handlers.

type Clickable = HTMLElement;

/** The SDK's "offer is no longer available" card (no payment session). */
const EMPTY_STATE = ".ghl-payment-checkout__empty";

export type UpsellOfferState = "pending" | "ready" | "unavailable";

/** True when the SDK settled on its unavailable card. */
export function hasUnavailableState(root: ParentNode): boolean {
  return Boolean(root.querySelector(EMPTY_STATE));
}

/**
 * The one-click accept control, piercing shadow roots recursively. Returns null
 * while the SDK is still rendering, and while the offer is unavailable (the
 * unavailable card's "Continue" link is not an accept control).
 */
export function findUpsellAccept(root: ParentNode): Clickable | null {
  if (hasUnavailableState(root)) return null;

  const marked = root.querySelector<Clickable>("[data-upsell-action='accept']");
  if (marked) return marked;

  for (const el of Array.from(
    root.querySelectorAll<Clickable>(
      "button, [role='button'], a[href], input[type='submit']",
    ),
  )) {
    if (el.getAttribute("data-upsell-action") === "decline") continue;
    if (el.closest(EMPTY_STATE)) continue;
    return el;
  }

  for (const node of Array.from(root.querySelectorAll("*"))) {
    if (node.shadowRoot) {
      const found = findUpsellAccept(node.shadowRoot);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Watch the upsell mount until the SDK settles on an accept control or its
 * unavailable card. Returns a cleanup function.
 */
export function watchUpsellOffer(
  section: HTMLElement,
  onState: (state: UpsellOfferState) => void,
  timeoutMs = 10000,
): () => void {
  let settled = false;

  const check = (): boolean => {
    if (hasUnavailableState(section)) {
      settled = true;
      onState("unavailable");
      return true;
    }
    if (findUpsellAccept(section)) {
      settled = true;
      onState("ready");
      return true;
    }
    return false;
  };

  if (check()) return () => {};

  const observer = new MutationObserver(() => {
    if (check()) observer.disconnect();
  });
  observer.observe(section, { childList: true, subtree: true });

  const timer = window.setTimeout(() => {
    if (settled || check()) return;
    // Nothing rendered at all: treat it as unavailable so the page is never a
    // dead end. The observer stays live, so a late render still flips to ready.
    onState("unavailable");
  }, timeoutMs);

  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
  };
}

/**
 * Click the native accept control (saved card, $12). Retries while the SDK is
 * still rendering; calls `onMissing` when no control ever appears.
 */
export function clickUpsellAccept(
  section: HTMLElement,
  handlers: { onAccept: () => void; onMissing: () => void },
  attempts = 15,
  delayMs = 150,
): void {
  let tries = 0;

  const attempt = () => {
    const el = findUpsellAccept(section);
    if (el) {
      handlers.onAccept();
      el.click();
      return;
    }
    if (++tries < attempts) {
      window.setTimeout(attempt, delayMs);
      return;
    }
    handlers.onMissing();
  };

  attempt();
}
