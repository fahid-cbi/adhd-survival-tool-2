// Funnel tracking-param helpers.
// Carries utm_* / tid (and any other) query params through the checkout funnel
// (/ -> /checkout -> /brain-boost-offer -> /thank-you) while stripping the
// Stripe payment-return params that would break checkout or upsell routing.

const STRIPE_RETURN_KEYS = new Set([
  "payment_intent",
  "setup_intent",
  "redirect_status",
]);

const STORAGE_KEY = "funnel.params.v1";

/**
 * Route validateSearch: strips Stripe return params, keeps everything else
 * (utm_*, tid, ...) so they ride along in the URL between funnel steps.
 */
export function validateFunnelSearch(
  search: Record<string, unknown>,
): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(search)) {
    if (!STRIPE_RETURN_KEYS.has(key)) {
      clean[key] = value;
    }
  }
  return clean;
}

/** The current URL's query params minus Stripe return params (browser only). */
export function currentFunnelSearch(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  for (const [key, value] of new URLSearchParams(
    window.location.search,
  ).entries()) {
    if (!STRIPE_RETURN_KEYS.has(key) && value) {
      out[key] = value;
    }
  }
  return out;
}

/**
 * Save the current URL's funnel params to sessionStorage (merged with what is
 * already stored). The SDK's full-page upsell redirect drops the query string,
 * so storage keeps the chain alive across that hop.
 */
export function persistFunnelParams(): void {
  if (typeof window === "undefined") return;
  try {
    const merged = { ...storedFunnelSearch(), ...currentFunnelSearch() };
    if (Object.keys(merged).length > 0) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    }
  } catch {
    // storage refused — the URL params still work for this page
  }
}

/** The stored funnel params (survives SDK full-page redirects that drop the query). */
export function storedFunnelSearch(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

/** Params to carry into the next funnel step: URL first, stored as fallback. */
export function funnelSearchForNavigation(): Record<string, string> {
  return { ...storedFunnelSearch(), ...currentFunnelSearch() };
}
