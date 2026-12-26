import { useEffect, useState } from "react";

/**
 * The current year, rendered only after hydration.
 *
 * `new Date().getFullYear()` inside render is a hydration hazard: the server
 * renders in UTC while the visitor's device renders in its own timezone, so
 * around a year boundary (and in any prerendered/stale HTML) the SSR markup and
 * the first client render disagree and React throws error #418 — "hydration
 * failed because the server rendered HTML didn't match the client".
 *
 * The first render here always matches the server (a fixed fallback); the real
 * year arrives in an effect, after hydration has completed.
 */
const FALLBACK_YEAR = 2026;

export function CopyrightYear() {
  const [year, setYear] = useState(FALLBACK_YEAR);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}
