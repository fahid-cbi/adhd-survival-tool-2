// Browser helpers for the sealed one-click upsell block.
//
// The SDK renders its accept control asynchronously (and, in some builds, inside
// a shadow root), and without a payment session it renders its own "This offer
// is no longer available" card instead. The page's orange CTAs therefore have to
// find the real control rather than assume it exists. Everything here is
// browser-only and is called from effects / event handlers.

type Clickable = HTMLElement;

/** The SDK's "offer is no longer available" / "order still processing" card. */
const EMPTY_STATE = ".ghl-payment-checkout__empty";
/** The SDK's settled card, shared by the accepted and declined states. */
const SUCCESS_STATE = ".ghl-payment-checkout__success";
/** The SDK's own error text for a failed accept. */
const ERROR_STATE = ".ghl-payment-checkout__error";
/** The card's "Continue" link — never an accept control. */
const CONTINUE_LINK = ".ghl-payment-checkout__offer-continue";
/** The accept / decline button row. */
const ACTIONS = ".ghl-payment-checkout__offer-actions";
/** The heading inside a settled card. */
const TITLE = ".ghl-payment-checkout__success-title";
/** Text the SDK shows while it is actually charging the saved card. */
const BUSY_TEXT = /processing|charging|please wait|hang tight/i;

export type UpsellOfferState =
  | "pending"
  | "ready"
  | "unavailable"
  | "pending-order"
  | "accepted"
  | "declined";

function text(el: Element | null): string {
  return (el?.textContent ?? "").replace(/\s+/g, " ").trim();
}

function isDisabled(el: Element): boolean {
  return (
    el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true"
  );
}

function isDecline(el: Element): boolean {
  if (el.getAttribute("data-upsell-action") === "decline") return true;
  return /^(no thanks|no, thanks|decline|skip|not now)/i.test(text(el));
}

/** True when the SDK settled on its unavailable / still-processing card. */
export function hasUnavailableState(root: ParentNode): boolean {
  return Boolean(root.querySelector(EMPTY_STATE));
}

/** True when the SDK settled on its accepted / declined card. */
export function hasSettledState(root: ParentNode): boolean {
  return Boolean(root.querySelector(SUCCESS_STATE));
}

/** The SDK's own error message for the last accept attempt, if any. */
export function readUpsellError(root: ParentNode): string {
  return text(root.querySelector(ERROR_STATE));
}

/**
 * The accept control regardless of its enabled state, piercing shadow roots.
 * Used to tell whether the SDK took the click (it disables the button while it
 * charges). Returns null while the SDK is still rendering or has settled.
 */
export function findUpsellAcceptControl(root: ParentNode): Clickable | null {
  if (hasUnavailableState(root) || hasSettledState(root)) return null;

  const marked = root.querySelector<Clickable>("[data-upsell-action='accept']");
  if (marked) return marked;

  const scope = root.querySelector(ACTIONS) ?? root;
  for (const el of Array.from(
    scope.querySelectorAll<Clickable>(
      "button, [role='button'], input[type='submit']",
    ),
  )) {
    if (isDecline(el)) continue;
    if (el.closest(EMPTY_STATE) || el.closest(SUCCESS_STATE)) continue;
    if (el.closest(CONTINUE_LINK)) continue;
    return el;
  }

  for (const node of Array.from(root.querySelectorAll("*"))) {
    if (node.shadowRoot) {
      const found = findUpsellAcceptControl(node.shadowRoot);
      if (found) return found;
    }
  }
  return null;
}

/**
 * The one-click accept control, piercing shadow roots recursively. Returns null
 * while the SDK is still rendering, while the offer is unavailable or already
 * settled, and while the accept button is disabled mid-charge.
 */
export function findUpsellAccept(root: ParentNode): Clickable | null {
  const control = findUpsellAcceptControl(root);
  if (!control || isDisabled(control)) return null;
  return control;
}

/**
 * Did the SDK actually take the click? True once it disabled the accept control,
 * showed its own error, settled on a card, or started rendering a busy label.
 * This is the "SDK reacted" signal — acceptance is never recorded before it.
 */
export function hasUpsellReacted(root: ParentNode): boolean {
  if (hasSettledState(root)) return true;
  if (readUpsellError(root)) return true;
  const control = findUpsellAcceptControl(root);
  if (control && isDisabled(control)) return true;
  if (control && BUSY_TEXT.test(text(control))) return true;
  if (BUSY_TEXT.test(text(root.querySelector(ACTIONS)))) return true;
  return false;
}

/** Read the sealed block's current state from its rendered markup. */
export function readUpsellState(root: ParentNode): UpsellOfferState {
  const settled = root.querySelector(SUCCESS_STATE);
  if (settled) {
    const title = text(settled.querySelector(TITLE));
    return /no problem|no thanks|declined/i.test(title)
      ? "declined"
      : "accepted";
  }
  const empty = root.querySelector(EMPTY_STATE);
  if (empty) {
    const title = text(empty.querySelector(TITLE));
    return /still processing/i.test(title) ? "pending-order" : "unavailable";
  }
  if (findUpsellAccept(root)) return "ready";
  return "pending";
}

/**
 * Watch the upsell mount and report every state change until the returned
 * cleanup runs. A settled state can still change (retry, late render), so the
 * observer stays live.
 *
 * It never invents an "unavailable" state: that only comes from the SDK's own
 * card. A slow render therefore keeps the offer panel visible and clickable
 * instead of hiding the native accept control behind a false failure.
 */
export function watchUpsellOffer(
  section: HTMLElement,
  onState: (state: UpsellOfferState) => void,
): () => void {
  let last: UpsellOfferState | null = null;

  const check = () => {
    const state = readUpsellState(section);
    if (state !== last) {
      last = state;
      onState(state);
    }
  };

  check();

  const observer = new MutationObserver(check);
  observer.observe(section, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["disabled", "class", "aria-disabled"],
  });

  return () => {
    observer.disconnect();
  };
}

/**
 * Click the native accept control (saved card, $12). Retries while the SDK is
 * still rendering; calls `onClicked` the moment the real control is clicked and
 * `onMissing` when no clickable control ever appears. Returns a cancel function.
 *
 * It never reports success on its own: the caller decides whether the SDK
 * reacted (see hasUpsellReacted) before recording anything.
 */
export function clickUpsellAccept(
  section: HTMLElement,
  handlers: { onClicked: () => void; onMissing: () => void },
  attempts = 15,
  delayMs = 150,
): () => void {
  let tries = 0;
  let cancelled = false;
  let timer: number | null = null;

  const attempt = () => {
    if (cancelled) return;
    const el = findUpsellAccept(section);
    if (el) {
      handlers.onClicked();
      el.click();
      return;
    }
    if (++tries < attempts) {
      timer = window.setTimeout(attempt, delayMs);
      return;
    }
    handlers.onMissing();
  };

  attempt();

  return () => {
    cancelled = true;
    if (timer !== null) window.clearTimeout(timer);
  };
}
