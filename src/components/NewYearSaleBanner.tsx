import { useEffect, useState } from "react";

/**
 * Temporary New Year's flash sale (home landing page only).
 *
 * Everything sale related is gated on a fixed absolute UTC cutoff so the page
 * returns exactly to normal once the sale ends. The gate is client-only on
 * purpose: the server never renders sale markup, so there is no hydration
 * mismatch and no flash of expired content on a late visit.
 */
export const NYE_EXPIRY_MS = Date.parse("2027-01-02T05:00:00Z");

function isLive(): boolean {
  return Date.now() < NYE_EXPIRY_MS;
}

/** True while the sale is running. Re-checks every second and on tab focus. */
export function useNyeSaleActive(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const check = () => {
      const live = isLive();
      setActive(live);
      if (!live) stop();
    };

    const start = () => {
      stop();
      check();
      if (isLive()) timer = window.setInterval(check, 1000);
    };

    start();

    const onVisibility = () => {
      if (document.visibilityState === "visible") start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return active;
}

/** "26h 12m 10s left" while the sale is running, otherwise an empty string. */
function useNyeCountdown(): string {
  const [label, setLabel] = useState("");

  useEffect(() => {
    let timer: number | undefined;

    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const tick = () => {
      const ms = NYE_EXPIRY_MS - Date.now();
      if (ms <= 0) {
        setLabel("");
        stop();
        return;
      }
      const total = Math.floor(ms / 1000);
      setLabel(
        `${Math.floor(total / 3600)}h ${Math.floor((total % 3600) / 60)}m ${
          total % 60
        }s left`,
      );
    };

    const start = () => {
      stop();
      tick();
      if (isLive()) timer = window.setInterval(tick, 1000);
    };

    start();

    const onVisibility = () => {
      if (document.visibilityState === "visible") start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return label;
}

const BURSTS = ["a", "b", "c", "d", "e"] as const;

export function NewYearSaleBanner() {
  const active = useNyeSaleActive();
  const countdown = useNyeCountdown();

  if (!active) return null;

  return (
    <div
      className="nye-banner"
      role="region"
      aria-label="New Year's flash sale"
    >
      <div className="nye-banner__fx" aria-hidden="true">
        {BURSTS.map((burst) => (
          <span key={burst} className={`nye-burst nye-burst--${burst}`}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        ))}
        <span className="nye-emoji nye-emoji--a">🎆</span>
        <span className="nye-emoji nye-emoji--b">🎇</span>
      </div>

      <div className="nye-banner__inner">
        <p className="nye-banner__head">
          24-Hour New Year&apos;s Flash{" "}
          <span className="nye-banner__head-nowrap">
            Sale <span aria-hidden="true">🎆</span>
          </span>
        </p>
        <p className="nye-banner__body">
          Take $10 off with{" "}
          <span className="nye-banner__code-wrap">
            code <span className="nye-banner__code">NYE10</span>
          </span>
          .
        </p>
        <p className="nye-banner__deadline">
          <span>Ends January 1 at midnight.</span>
          <span className="nye-banner__count" aria-live="off">
            {countdown}
          </span>
        </p>
      </div>
    </div>
  );
}

/**
 * "$27 → Only $17 with code NYE10" under a toolkit price.
 * `tone="dark"` brightens the orange so it stays readable on navy sections.
 */
export function NyePriceLine({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const active = useNyeSaleActive();
  if (!active) return null;

  return (
    <p
      className={`nye-price${tone === "dark" ? " nye-price--on-dark" : ""} ${className}`}
    >
      <span className="nye-price__was">$27</span>
      <span className="nye-price__arrow" aria-hidden="true">
        →
      </span>
      <span className="nye-price__now">
        Only $17 with code <span className="nye-code-pill">NYE10</span>
      </span>
    </p>
  );
}

/**
 * Small "Use code NYE10 for $10 off" line that sits directly above every main
 * buy button. Navy label with bold cream text and the bright orange code pill.
 * `tone="dark"` inverts the label on navy/teal sections so it stays readable.
 * Hides with the rest of the sale at the fixed UTC cutoff.
 */
export function NyeCodeLine({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const active = useNyeSaleActive();
  if (!active) return null;

  return (
    <p
      className={`nye-code-line${tone === "dark" ? " nye-code-line--on-dark" : ""} ${className}`}
    >
      <span>
        Use code <span className="nye-code-pill">NYE10</span> for $10 off
      </span>
    </p>
  );
}
