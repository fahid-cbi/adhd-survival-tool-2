// Channel attribution + funnel parameter persistence.
//
// Captures utm_* / tid / contact_id / click ids on the first page load, mirrors
// them into BOTH localStorage and sessionStorage, classifies fallback sources
// (TikTok click id or referrer, then direct), and carries the stored values
// across every internal step of the funnel
// (/ -> /choose -> /checkout -> /brain-boost-offer -> /thank-you) while always
// stripping the Stripe return params that would break checkout routing.

const STRIPE_RETURN_KEYS = new Set([
  "payment_intent",
  "payment_intent_client_secret",
  "setup_intent",
  "redirect_status",
]);

/**
 * Transient QA flags: valid for the page that received them only. They are
 * never persisted or carried into the next funnel step, so `?debug_tracking=1`
 * cannot make the debug badge sticky across the funnel.
 */
const NON_PERSISTED_KEYS = new Set(["debug_tracking"]);

/** The attribution params we persist and carry between funnel steps. */
export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "tid",
  "contact_id",
  "cid",
  "ttclid",
  "fbclid",
] as const;

export type Attribution = Record<string, string>;

const LOCAL_KEY = "attribution.v1";
const SESSION_KEY = "funnel.params.v1";
const FIRST_KEY = "attribution.first.v1";
const EMAIL_KEY = "checkout.email.v1";

function browserStorage(kind: "local" | "session"): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return kind === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    // storage blocked (sandboxed iframe / private mode)
    return null;
  }
}

function readStore(kind: "local" | "session", key: string): Attribution {
  const store = browserStorage(kind);
  if (!store) return {};
  try {
    const raw = store.getItem(key);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const out: Attribution = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === "string" && v) out[k] = v;
      else if (typeof v === "number" || typeof v === "boolean")
        out[k] = String(v);
    }
    return out;
  } catch {
    return {};
  }
}

function writeStore(
  kind: "local" | "session",
  key: string,
  value: Attribution,
): void {
  const store = browserStorage(kind);
  if (!store) return;
  try {
    store.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or refused — the URL params still work for this page
  }
}

/**
 * Route validateSearch: strips Stripe return params, keeps everything else
 * (utm_*, tid, contact_id, ...) so they ride along in the URL between steps.
 * Use it on the steps BEFORE payment (/, /choose, /checkout) only.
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

/**
 * Route validateSearch for the POST-payment steps (/brain-boost-offer,
 * /thank-you). Payment-return params (payment_intent, setup_intent,
 * redirect_status, ...) are kept intact here: the sealed one-click upsell block
 * needs them to finish the charge, so stripping them would break the offer.
 */
export function validatePaymentReturnSearch(
  search: Record<string, unknown>,
): Record<string, unknown> {
  return { ...search };
}

/** The current URL's query params minus Stripe return params (browser only). */
export function currentFunnelSearch(): Attribution {
  if (typeof window === "undefined") return {};
  const out: Attribution = {};
  try {
    for (const [key, value] of new URLSearchParams(
      window.location.search,
    ).entries()) {
      if (
        !STRIPE_RETURN_KEYS.has(key) &&
        !NON_PERSISTED_KEYS.has(key) &&
        value
      ) {
        out[key] = value;
      }
    }
  } catch {
    // unreadable location — nothing to carry
  }
  return out;
}

/** Everything persisted so far: localStorage first, sessionStorage on top. */
export function storedFunnelSearch(): Attribution {
  return {
    ...readStore("local", LOCAL_KEY),
    ...readStore("session", SESSION_KEY),
  };
}

/**
 * First-touch attribution: the channel that originally brought this visitor in.
 * Written once (in both storages) and never overwritten, so latest-touch
 * campaigns cannot erase the source that earned the visit.
 */
export function firstTouchAttribution(): Attribution {
  return {
    ...readStore("local", FIRST_KEY),
    ...readStore("session", FIRST_KEY),
  };
}

/**
 * Fallback channel classification when utm_source is missing:
 *  - ttclid present or a tiktok.com referrer  -> tiktok / social
 *  - no referrer at all and no utm_source     -> direct / website
 * A previously stored utm_source always wins, so a returning visitor keeps the
 * channel that first brought them in.
 */
function classifySource(
  merged: Attribution,
  incoming: Attribution,
): Attribution {
  if (merged.utm_source) return merged;
  const referrer = typeof document === "undefined" ? "" : document.referrer;
  const clickId = incoming.ttclid ?? merged.ttclid;
  if (clickId || /tiktok\.com/i.test(referrer)) {
    return {
      ...merged,
      utm_source: "tiktok",
      utm_medium: merged.utm_medium ?? "social",
    };
  }
  if (!referrer && !incoming.utm_source) {
    return {
      ...merged,
      utm_source: "direct",
      utm_medium: merged.utm_medium ?? "website",
    };
  }
  return merged;
}

/**
 * Capture the current URL's params, merge them over what is already stored,
 * classify the channel, and mirror the result into localStorage AND
 * sessionStorage. Returns the merged record.
 */
export function persistFunnelParams(): Attribution {
  if (typeof window === "undefined") return {};
  const incoming = currentFunnelSearch();
  const merged = classifySource(
    { ...storedFunnelSearch(), ...incoming },
    incoming,
  );
  if (Object.keys(merged).length > 0) {
    // Latest touch — refreshed on every funnel step, in BOTH storages.
    writeStore("local", LOCAL_KEY, merged);
    writeStore("session", SESSION_KEY, merged);
    // First touch — written once, never overwritten, in BOTH storages.
    if (Object.keys(firstTouchAttribution()).length === 0) {
      writeStore("local", FIRST_KEY, merged);
      writeStore("session", FIRST_KEY, merged);
    }
  }
  return merged;
}

/** Params to carry into the next funnel step: URL first, stored as fallback. */
export function funnelSearchForNavigation(): Attribution {
  const incoming = currentFunnelSearch();
  return classifySource({ ...storedFunnelSearch(), ...incoming }, incoming);
}

/** Only the attribution keys, ready for hidden fields / payloads. */
export function attributionPayload(): Attribution {
  const merged = funnelSearchForNavigation();
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = merged[key];
    if (value) out[key] = value;
  }
  return out;
}

/** Append the stored attribution to an outbound (payment-link) URL. */
export function appendAttributionToUrl(rawUrl: string): string {
  if (typeof window === "undefined") return rawUrl;
  try {
    const url = new URL(rawUrl, window.location.origin);
    for (const [key, value] of Object.entries(funnelSearchForNavigation())) {
      if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
    }
    return url.toString();
  } catch {
    return rawUrl;
  }
}

/**
 * Write the stored attribution into the address bar without triggering a
 * router navigation, so every step of the funnel keeps the params even when a
 * CTA or the payment SDK drops them.
 */
export function syncAttributionIntoUrl(): void {
  if (typeof window === "undefined") return;
  const merged = persistFunnelParams();
  try {
    const url = new URL(window.location.href);
    let changed = false;
    for (const [key, value] of Object.entries(merged)) {
      if (!value) continue;
      if (url.searchParams.get(key) !== value) {
        url.searchParams.set(key, value);
        changed = true;
      }
    }
    if (changed) {
      window.history.replaceState(
        window.history.state,
        "",
        `${url.pathname}${url.search}${url.hash}`,
      );
    }
  } catch {
    // history refused — the stored params still travel with Link navigation
  }
}

/** Normalize an email before it is stored or submitted anywhere. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** A usable email address (already normalized by the caller or here). */
export function isValidEmail(email: string): boolean {
  const normalized = normalizeEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized);
}

/** The email captured earlier in the funnel, if any. */
export function storedEmail(): string {
  const store = browserStorage("session");
  if (!store) return "";
  try {
    const raw = store.getItem(EMAIL_KEY) ?? "";
    return isValidEmail(raw) ? normalizeEmail(raw) : "";
  } catch {
    return "";
  }
}

/** Store a normalized email so later steps can match the same contact. */
export function storeEmail(email: string): string {
  const normalized = normalizeEmail(email);
  const store = browserStorage("session");
  if (store && isValidEmail(normalized)) {
    try {
      store.setItem(EMAIL_KEY, normalized);
    } catch {
      // ignore
    }
  }
  return normalized;
}

/** `?debug_tracking=1` turns on the floating QA badge. */
export function isDebugTracking(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return (
      new URLSearchParams(window.location.search).get("debug_tracking") === "1"
    );
  } catch {
    return false;
  }
}

/** Whether the M4Suite external-tracking script actually loaded. */
export function isExternalTrackingLoaded(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const entries = performance.getEntriesByType(
      "resource",
    ) as PerformanceResourceTiming[];
    if (entries.some((entry) => entry.name.includes("external-tracking.js"))) {
      return true;
    }
  } catch {
    // resource timing unavailable — fall back to the script tag
  }
  return Boolean(document.querySelector('script[src*="external-tracking.js"]'));
}
