/**
 * Meta Pixel helpers.
 *
 * The pixel itself is installed after hydration by <ThirdPartyScripts /> (see
 * that file: injecting it into the server HTML caused React error #418). That
 * means `window.fbq` may not exist yet when a page's own effect fires, so these
 * helpers queue the event and flush it as soon as the pixel is ready instead of
 * silently dropping it. Every call is defensive: analytics must never throw into
 * a page render or a checkout flow.
 */

export const META_PIXEL_ID = "1051045441239381";

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    __mmuMetaPixelInit?: boolean;
  }
}

type PendingEvent = { name: string; params?: Record<string, unknown> };

const pending: PendingEvent[] = [];
let retryTimer: number | null = null;
let retries = 0;
/** ~3s of retries at 100ms: the pixel is injected one task after hydration. */
const MAX_RETRIES = 30;

function send(event: PendingEvent): boolean {
  const fbq = window.fbq;
  if (typeof fbq !== "function") return false;
  try {
    if (event.params) fbq("track", event.name, event.params);
    else fbq("track", event.name);
    return true;
  } catch {
    // Never let analytics break the page.
    return false;
  }
}

function flush() {
  retryTimer = null;
  if (typeof window === "undefined") return;
  while (pending.length > 0) {
    const next = pending[0];
    if (!send(next)) break;
    pending.shift();
  }
  if (pending.length > 0 && retries < MAX_RETRIES) {
    retries += 1;
    retryTimer = window.setTimeout(flush, 100);
  }
}

/** Fire a standard Meta Pixel event. No-op on the server. */
export function trackMetaEvent(
  name: string,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  const event: PendingEvent = params ? { name, params } : { name };
  if (send(event)) return;
  pending.push(event);
  if (retryTimer === null) {
    retries = 0;
    retryTimer = window.setTimeout(flush, 100);
  }
}

/**
 * Fire a Meta Pixel event at most once per browser session for `key`.
 * Used for Purchase so refreshing /thank-you cannot double-count a sale.
 */
export function trackMetaEventOnce(
  key: string,
  name: string,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(key) === "1") return;
    sessionStorage.setItem(key, "1");
  } catch {
    // Storage blocked (private mode / in-app browser): fall through and fire.
  }
  trackMetaEvent(name, params);
}

/**
 * Purchase event for /thank-you. `value` is included only when the paid order
 * is available in this tab; otherwise the event still fires without it.
 */
export function trackMetaPurchaseOnce(
  order: { orderId?: string; amount?: number; currency?: string } | null,
): void {
  const params: Record<string, unknown> = {
    currency: order?.currency?.toUpperCase() || "USD",
  };
  if (typeof order?.amount === "number" && Number.isFinite(order.amount)) {
    params.value = order.amount;
  }
  trackMetaEventOnce(
    `mmu.meta.purchase.${order?.orderId ?? "unknown"}`,
    "Purchase",
    params,
  );
}
