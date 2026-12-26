/**
 * Meta Pixel helpers.
 *
 * The base snippet lives in the root route `head()` (next to Microsoft Clarity),
 * so `window.fbq` is always defined as a queueing stub by the time any of these
 * helpers run after hydration. Every call is defensive: analytics must never
 * throw into a page render or a checkout flow.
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

/** Fire a standard Meta Pixel event. No-op on the server or if fbq is missing. */
export function trackMetaEvent(
  name: string,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  const fbq = window.fbq;
  if (typeof fbq !== "function") return;
  try {
    if (params) fbq("track", name, params);
    else fbq("track", name);
  } catch {
    // Never let analytics break the page.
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
