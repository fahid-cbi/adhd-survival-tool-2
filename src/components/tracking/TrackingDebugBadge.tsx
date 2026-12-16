import { useEffect, useState } from "react";

import {
  attributionSnapshot,
  firstTouchAttribution,
  isDebugTracking,
  isExternalTrackingLoaded,
} from "@/lib/attribution";

/**
 * QA-only floating badge. Renders only with `?debug_tracking=1` and can be
 * dismissed for the rest of the session. `contact_id` is intentionally not
 * shown — it is no longer tracked anywhere in the funnel.
 */
const ROWS: { key: string; label: string }[] = [
  { key: "utm_source", label: "utm_source" },
  { key: "utm_medium", label: "utm_medium" },
  { key: "utm_campaign", label: "utm_campaign" },
  { key: "utm_content", label: "utm_content" },
  { key: "tid", label: "tid" },
];

export function TrackingDebugBadge() {
  const [visible, setVisible] = useState(false);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [firstTouch, setFirstTouch] = useState<Record<string, string>>({});
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (!isDebugTracking()) return;
    setFields(attributionSnapshot());
    setFirstTouch(firstTouchAttribution());
    setScriptLoaded(isExternalTrackingLoaded());
    setVisible(true);
  }, []);

  if (!visible) return null;

  const display = (value: string | undefined) =>
    value === undefined || value.trim() === "" ? "(blank)" : value;

  return (
    <aside
      aria-label="Tracking debug"
      className="fixed bottom-3 left-3 z-[9999] max-w-[280px] rounded-lg border border-border bg-background/95 p-3 text-left text-[11px] leading-snug text-foreground shadow-lg backdrop-blur"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Tracking debug
        </span>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss tracking debug"
          className="rounded px-1 text-sm font-bold text-muted-foreground hover:text-foreground"
        >
          ×
        </button>
      </div>

      <dl className="space-y-0.5">
        {ROWS.map(({ key, label }) => (
          <div key={key} className="flex justify-between gap-2">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="max-w-[150px] truncate font-semibold">
              {display(fields[key])}
            </dd>
          </div>
        ))}
        <div className="flex justify-between gap-2 border-t border-border pt-1">
          <dt className="text-muted-foreground">first-touch source</dt>
          <dd className="max-w-[150px] truncate font-semibold">
            {display(firstTouch.utm_source)}
          </dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted-foreground">external-tracking.js</dt>
          <dd
            className={
              scriptLoaded
                ? "font-semibold text-primary"
                : "font-semibold text-destructive"
            }
          >
            {scriptLoaded ? "loaded" : "missing"}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
