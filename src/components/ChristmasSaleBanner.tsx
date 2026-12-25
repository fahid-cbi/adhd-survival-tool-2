import { useEffect, useState } from "react";

/**
 * Christmas Flash Sale banner — compact one/two-line strip.
 *
 * Sits at the very top of the landing page, full width, above all existing
 * content. The countdown ticks live to Dec 25, 2026 at 11:59 PM ET and the
 * banner removes itself the moment that time passes.
 *
 * Styling lives in `src/styles.css` (`.mmu-xmas*`) so no colors are hardcoded
 * in this component.
 */

/** 2026-12-26T00:00:00-05:00 === Dec 25, 2026 at 11:59 PM ET. */
const SALE_END_MS = new Date("2026-12-26T00:00:00-05:00").getTime();

const LIGHT_COUNT = 12;

function formatRemaining(msLeft: number) {
  const totalSeconds = Math.floor(msLeft / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `⏰ ${hours}h ${minutes}m ${seconds}s left`;
}

export function ChristmasSaleBanner() {
  // `null` until mounted so the server and first client render agree.
  const [msLeft, setMsLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const remaining = SALE_END_MS - Date.now();
      setMsLeft(remaining > 0 ? remaining : 0);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Auto-hide once the sale window closes.
  if (msLeft === 0) return null;

  return (
    <div className="mmu-xmas" role="region" aria-label="Christmas Flash Sale">
      <div className="mmu-xmas__lights" aria-hidden="true">
        {Array.from({ length: LIGHT_COUNT }).map((_, index) => (
          <i key={index} />
        ))}
      </div>
      <p className="mmu-xmas__line">
        Christmas Flash Sale · $10 off with code GIFT10 · Ends Dec 25 at 11:59
        PM ET
        <span className="mmu-xmas__cd">
          {msLeft === null ? "" : formatRemaining(msLeft)}
        </span>
      </p>
    </div>
  );
}
