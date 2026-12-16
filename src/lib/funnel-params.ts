// Funnel tracking-param helpers.
//
// The implementation lives in ./attribution (channel capture, localStorage +
// sessionStorage persistence, fallback classification). This module keeps the
// original funnel-params API so every existing caller keeps working.

export {
  validateFunnelSearch,
  validatePaymentReturnSearch,
  currentFunnelSearch,
  persistFunnelParams,
  storedFunnelSearch,
  funnelSearchForNavigation,
  attributionPayload,
  attributionSnapshot,
  purgeLegacyContactId,
  appendAttributionToUrl,
  syncAttributionIntoUrl,
  normalizeEmail,
  isValidEmail,
  storedEmail,
  storeEmail,
  isDebugTracking,
  isExternalTrackingLoaded,
  ATTRIBUTION_KEYS,
  UTM_KEYS,
  CLICK_ID_KEYS,
} from "./attribution";

export type { Attribution } from "./attribution";
