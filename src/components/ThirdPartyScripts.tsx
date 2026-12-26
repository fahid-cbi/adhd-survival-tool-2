import { useEffect } from "react";

/**
 * Loads the third-party analytics/tracking tags AFTER hydration.
 *
 * Why not inline them in the document head/body:
 * TanStack Start hydrates the whole document (`<html>` is rendered by the root
 * shell), so React compares the server HTML against the first client render for
 * <head> as well as <body>. Clarity, Meta Pixel and the M4Suite tags all insert
 * their own nodes (script/style/iframe) as soon as they execute. When one of
 * them won the race against hydration — which happens on fast connections and
 * cached sessions, i.e. intermittently — React found extra nodes it had not
 * rendered and threw error #418 ("hydration failed because the server rendered
 * HTML didn't match the client").
 *
 * Running them from an effect (after the hydration commit) removes the race
 * entirely: the tags still load on every route, exactly once, and nothing can
 * mutate the tree React is hydrating.
 */

const CLARITY_ID = "zv71a7dsoc";
const META_PIXEL_ID = "1051045441239381";
const M4_TRACKING_ID = "tk_de4cbd38ef664e138d3fa5ec000f5883";

/** Guards against a second injection (StrictMode double-effect, remounts). */
let injected = false;

function addScript(src: string, attrs: Record<string, string> = {}) {
  const el = document.createElement("script");
  el.async = true;
  el.src = src;
  for (const [name, value] of Object.entries(attrs)) {
    el.setAttribute(name, value);
  }
  document.body.appendChild(el);
}

type ClarityQueue = ((...args: unknown[]) => void) & { q?: unknown[] };

function injectClarity() {
  const w = window as unknown as { clarity?: ClarityQueue };
  if (typeof w.clarity === "function") return;
  const clarity = function (...args: unknown[]) {
    (clarity.q = clarity.q ?? []).push(args);
  } as ClarityQueue;
  w.clarity = clarity;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  const first = document.getElementsByTagName("script")[0];
  if (first?.parentNode) first.parentNode.insertBefore(script, first);
  else document.head.appendChild(script);
}

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

function injectMetaPixel() {
  const w = window as unknown as {
    fbq?: Fbq;
    _fbq?: Fbq;
    __mmuMetaPixelInit?: boolean;
  };
  if (w.__mmuMetaPixelInit) return;
  w.__mmuMetaPixelInit = true;

  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as unknown as Fbq;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    w.fbq = fbq;
    w._fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }

  w.fbq("init", META_PIXEL_ID);
  w.fbq("track", "PageView");
}

export function ThirdPartyScripts() {
  useEffect(() => {
    if (injected) return;
    injected = true;
    // One task after the hydration commit: the tree React is hydrating is
    // already settled, so these tags cannot cause a mismatch.
    window.setTimeout(() => {
      injectClarity();
      injectMetaPixel();
      addScript("https://link.m4suite.com/js/external-tracking.js", {
        "data-tracking-id": M4_TRACKING_ID,
      });
      addScript("https://link.m4suite.com/js/form_embed.js");
    }, 0);
  }, []);

  return null;
}
