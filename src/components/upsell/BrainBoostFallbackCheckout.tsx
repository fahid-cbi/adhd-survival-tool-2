import { useEffect, useRef, useState } from "react";

import {
  PaymentCheckoutBlock,
  type CheckoutOrder,
} from "@/integrations/payments";
import {
  prepareBrainBoostSelection,
  saveBaseOrder,
} from "@/lib/upsell-fallback";

/**
 * The $12 Brain Boost Cards add-on as a real, tappable checkout.
 *
 * The sealed one-click block can only charge a saved card. Wallet buyers and
 * orders without a one-click token get this instead: the same $12 product in
 * the sealed checkout block, with the billing address hidden. It mounts only
 * when the buyer (or the 3-second watchdog) asks for it, and it puts the
 * buyer's real checkout selection back when it unmounts.
 */
export function BrainBoostFallbackCheckout({
  onPaid,
}: {
  /** Runs with the paid order once the $12 add-on is paid. */
  onPaid: (order: CheckoutOrder) => void;
}) {
  const [ready, setReady] = useState(false);
  const restoreRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // The block reads the selection once, on mount, so write it first and only
    // then render the block.
    saveBaseOrder();
    restoreRef.current = prepareBrainBoostSelection();
    setReady(true);

    const restore = () => {
      restoreRef.current?.();
      restoreRef.current = null;
    };
    // A full page load away skips React's cleanup, so put the buyer's real
    // selection back on unload too — it is never left pointing at the add-on.
    window.addEventListener("pagehide", restore);
    return () => {
      window.removeEventListener("pagehide", restore);
      restore();
    };
  }, []);

  if (!ready) return null;

  return (
    <PaymentCheckoutBlock
      fields={{ address: "hidden" }}
      onSuccess={(order) => onPaid(order)}
    />
  );
}
