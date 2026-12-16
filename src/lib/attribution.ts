// Channel attribution + funnel parameter persistence.
//
// Captures utm_* / tid / click ids on the first page load, mirrors them into
// BOTH localStorage and sessionStorage, classifies fallback sources (TikTok
// click id or referrer, then direct), and carries the stored values across
// every internal step of the funnel
// (/ -> /choose -> /checkout -> /brain-boost-offer -> /thank-you) while always
// stripping the Stripe return params that would break checkout routing.
//
// `contact_id` is deliberately NOT tracked: a shared link or an old session
// could otherwise attach a purchase to the wrong contact. Legacy values are
// purged on load (see purgeLegacyContactId).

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

/**
 * Keys that are never captured, stored, carried, or submitted. `contact_id`
 * lives here so a shared link or stale session can never bind a purchase to
 * somebody else's contact record.
 */
const DROPPED_KEYS = new Set(["contact_id", "contactId"]);

/** The utm_* parameters we capture, persist and carry between funnel steps. */
export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

/** Click identifiers that arrive with ad traffic. */
export const CLICK_ID_KEYS = ["cid", "ttclid", "fbclid"] as const;

/** The attribution params we persist and carry between funnel steps. */
export const ATTRIBUTION_KEYS = [...UTM_KEYS, "tid", ...CLICK_ID_KEYS] as const;

export type Attribution = Record<string, string>;

const LOCAL_KEY = "attribution.v1";
const SESSION_KEY = "funnel.params.v1";
const FIRST_KEY = "attribution.first.v1";
const EMAIL_KEY = "checkout.email.v1";

/** A value that is actually worth persisting or appending to a URL. */
function filled(value: string | undefined): boolean {
  return typeof value === "string" && value.trim() !== "";
}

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
      if (DROPPED_KEYS.has(k)) continue;
      // Empty strings are kept on purpose: a blank utm_source is a real state
      // (keyword/campaign traffic) and must not be re-classified as "direct".
      if (typeof v === "string") out[k] = v;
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
 * Delete every legacy `contact_id` trace: the bare storage keys and the key
 * inside any stored attribution JSON object. Runs on every funnel page load so
 * an old session or a shared link cannot attach a purchase to the wrong
 * contact.
 */
export function purgeLegacyContactId(): void {
  for (const kind of ["local", "session"] as const) {
    const store = browserStorage(kind);
    if (!store) continue;
    try {
      store.removeItem("contact_id");
      store.removeItem("contactId");
      for (const key of [LOCAL_KEY, SESSION_KEY, FIRST_KEY]) {
        const raw = store.getItem(key);
        if (!raw) continue;
        const parsed: unknown = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") continue;
        const record = parsed as Record<string, unknown>;
        let touched = false;
        for (const dropped of DROPPED_KEYS) {
          if (dropped in record) {
            Reflect.deleteProperty(record, dropped);
            touched = true;
          }
        }
        if (touched) store.setItem(key, JSON.stringify(record));
      }
    } catch {
      // storage blocked or unreadable — nothing to purge
    }
  }
}

/**
 * Route validateSearch: strips Stripe return params and the dropped
 * `contact_id` key, keeps everything else (utm_*, tid, ...) so they ride along
 * in the URL between steps. Use it on the steps BEFORE payment
 * (/, /choose, /checkout) only.
 */
export function validateFunnelSearch(
  search: Record<string, unknown>,
): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(search)) {
    if (!STRIPE_RETURN_KEYS.has(key) && !DROPPED_KEYS.has(key)) {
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
 * `contact_id` is still dropped.
 */
export function validatePaymentReturnSearch(
  search: Record<string, unknown>,
): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(search)) {
    if (!DROPPED_KEYS.has(key)) clean[key] = value;
  }
  return clean;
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
        !DROPPED_KEYS.has(key) &&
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

/** Any utm_* parameter other than utm_source marks campaign/keyword traffic. */
function hasCampaignSignal(record: Attribution): boolean {
  return (
    filled(record.utm_medium) ||
    filled(record.utm_campaign) ||
    filled(record.utm_content) ||
    filled(record.utm_term)
  );
}

function hasClickId(record: Attribution): boolean {
  return CLICK_ID_KEYS.some((key) => filled(record[key]));
}

/**
 * Fallback channel classification.
 *
 *  1. An explicit utm_source on the incoming link always wins.
 *  2. A link carrying utm_campaign / utm_content / utm_term / utm_medium but no
 *     utm_source is keyword traffic: utm_source stays BLANK. A previously
 *     stored "direct" (or any stale source) is cleared so keyword traffic is
 *     never mislabelled as direct.
 *  3. A stored source survives, except a stale "direct" that campaign traffic
 *     has since disproved.
 *  4. No source anywhere: ttclid or a tiktok.com referrer -> tiktok / social.
 *  5. Only when utm_source, every utm_* param, every click id AND the referrer
 *     are all empty -> direct / website.
 *  6. Otherwise the source stays blank (never invented).
 */
function classifySource(
  merged: Attribution,
  incoming: Attribution,
): Attribution {
  if (filled(incoming.utm_source)) {
    return { ...merged, utm_source: incoming.utm_source };
  }

  if (hasCampaignSignal(incoming)) {
    const next: Attribution = { ...merged, utm_source: "" };
    // "website" is only ever the direct fallback; drop it with the source.
    if (next.utm_medium === "website") next.utm_medium = "";
    return next;
  }

  if (filled(merged.utm_source)) {
    if (merged.utm_source === "direct" && hasCampaignSignal(merged)) {
      return { ...merged, utm_source: "" };
    }
    return merged;
  }

  const referrer = typeof document === "undefined" ? "" : document.referrer;

  if (filled(merged.ttclid) || /tiktok\.com/i.test(referrer)) {
    return {
      ...merged,
      utm_source: "tiktok",
      utm_medium: filled(merged.utm_medium) ? merged.utm_medium : "social",
    };
  }

  if (
    !referrer &&
    !hasCampaignSignal(merged) &&
    !hasClickId(merged) &&
    !filled(merged.utm_source)
  ) {
    return {
      ...merged,
      utm_source: "direct",
      utm_medium: filled(merged.utm_medium) ? merged.utm_medium : "website",
    };
  }

  return { ...merged, utm_source: "" };
}

/**
 * The merged attribution record including blank values — used by the QA badge
 * so it can show an explicitly blank utm_source.
 */
export function attributionSnapshot(): Attribution {
  const incoming = currentFunnelSearch();
  return classifySource({ ...storedFunnelSearch(), ...incoming }, incoming);
}

/**
 * Capture the current URL's params, merge them over what is already stored,
 * classify the channel, and mirror the result into localStorage AND
 * sessionStorage. Returns the merged record.
 */
export function persistFunnelParams(): Attribution {
  if (typeof window === "undefined") return {};
  purgeLegacyContactId();
  const merged = attributionSnapshot();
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

/**
 * Params to carry into the next funnel step: URL first, stored as fallback.
 * Empty values are dropped, so a blank utm_source never becomes a stray
 * `utm_source=` parameter on an internal link.
 */
export function funnelSearchForNavigation(): Attribution {
  const out: Attribution = {};
  for (const [key, value] of Object.entries(attributionSnapshot())) {
    if (filled(value)) out[key] = value;
  }
  return out;
}

/** Only the attribution keys, ready for hidden fields / payloads. */
export function attributionPayload(): Attribution {
  const merged = funnelSearchForNavigation();
  const out: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = merged[key];
    if (filled(value)) out[key] = value;
  }
  return out;
}

/** Append the stored attribution to an outbound (payment-link) URL. */
export function appendAttributionToUrl(rawUrl: string): string {
  if (typeof window === "undefined") return rawUrl;
  try {
    const url = new URL(rawUrl, window.location.origin);
    for (const [key, value] of Object.entries(funnelSearchForNavigation())) {
      if (filled(value) && !url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    }
    return url.toString();
  } catch {
    return rawUrl;
  }
}

/**
 * Write the stored attribution into the address bar without triggering a
 * router navigation, so every step of the funnel keeps the params even when a
 * CTA or the payment SDK drops them. Any legacy `contact_id` is removed.
 */
export function syncAttributionIntoUrl(): void {
  if (typeof window === "undefined") return;
  const merged = persistFunnelParams();
  try {
    const url = new URL(window.location.href);
    let changed = false;
    for (const dropped of DROPPED_KEYS) {
      if (url.searchParams.has(dropped)) {
        url.searchParams.delete(dropped);
        changed = true;
      }
    }
    for (const [key, value] of Object.entries(merged)) {
      if (!filled(value)) continue;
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
