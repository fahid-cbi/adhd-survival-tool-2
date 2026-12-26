import { Link } from "@tanstack/react-router";

import { PaymentUpsellBlock } from "@/integrations/payments";
import { useUpsellCta, type UpsellCtaState } from "@/hooks/use-upsell-cta";
import { AttributionHiddenFields } from "@/components/tracking/AttributionHiddenFields";
import { BrainBoostFallbackCheckout } from "./BrainBoostFallbackCheckout";

const BRAIN_BOOST_PRODUCT_ID = "6b0d9efea9d8bbbc6381e98a";
const BRAIN_BOOST_PRICE_ID = "6b0d9effa9d8bbbc6381e992";

// Uploaded high-res mock cards image
const CARDS_MOCK_IMAGE =
  "https://vibe.filesafe.space/1796765677444805946/attachments/1f5f906c-c49e-45ed-8d3c-1d2107062bba.jpg";

const OFFER_CSS = `
  :root{
    --cream:#FDF9F4; --navy:#052845; --slate:#414B56; --gold:#8E5F21; --goldline:#BE8331;
    --btn:#E4572E; --btn-dark:#C9431D; --calm:#2FA8B8; --calm-t:#DAF0F3;
  }
  .bbo-root *{box-sizing:border-box}
  .bbo-root{margin:0;background:var(--cream);font-family:Montserrat,Helvetica,Arial,sans-serif;color:var(--slate);font-weight:500;font-size:16px;line-height:1.55;text-align:center;-webkit-font-smoothing:antialiased;min-height:100vh}
  .bbo-root .rainbow{display:flex;height:8px}
  .bbo-root .rainbow span{flex:1}
  .bbo-root .wrap{max-width:560px;margin:0 auto;padding:18px 18px 56px}

  /* Slim calm confirmation bar (replaces the tall progress header) */
  .bbo-root .confirm-bar{position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:center;gap:8px;background:var(--cream);border-bottom:1px solid rgba(190,131,49,0.35);box-shadow:0 4px 12px -8px rgba(5,40,69,0.25);padding:10px 16px}
  .bbo-root .confirm-bar .tick{flex:0 0 auto;width:18px;height:18px;border-radius:50%;background:var(--calm);color:#ffffff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;line-height:1}
  .bbo-root .confirm-bar p{margin:0;font-size:13px;font-weight:700;color:var(--navy);line-height:1.35;text-align:left}

  /* Compact hero */
  .bbo-root h1{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;color:var(--navy);line-height:1.1;margin:0;font-size:34px}
  .bbo-root .sub{font-size:16px;font-weight:600;color:var(--navy);line-height:1.45;margin:10px 0 0}
  .bbo-root .mock{display:block;width:100%;height:192px;object-fit:contain;margin:14px auto 0;border-radius:12px}

  /* CTA */
  .bbo-root .cta{margin:20px 0 0}
  .bbo-root .btn{display:block;width:100%;padding:16px 14px;border:0;border-radius:12px;background:var(--btn);color:#ffffff;font-family:Montserrat,Helvetica,Arial,sans-serif;font-weight:800;font-size:17px;letter-spacing:.01em;text-decoration:none;cursor:pointer;box-shadow:0 4px 0 var(--btn-dark);transition:all .15s ease}
  .bbo-root .btn:hover{filter:brightness(1.05);transform:translateY(-1px)}
  .bbo-root .btn:active{transform:translateY(2px);box-shadow:0 2px 0 var(--btn-dark)}
  .bbo-root .btn small{display:block;margin-top:4px;font-weight:600;font-size:12.5px;letter-spacing:.01em;opacity:.95}
  .bbo-root .btn[disabled]{opacity:.85;cursor:progress;transform:none;box-shadow:0 2px 0 var(--btn-dark)}
  .bbo-root .oneclick{font-size:12.5px;color:var(--slate);margin:8px 0 0}
  .bbo-root .nothanks{display:inline-block;margin-top:10px;font-size:14px;color:#8A939C;text-decoration:underline;text-underline-offset:3px;cursor:pointer;transition:color .15s}
  .bbo-root .nothanks:hover{color:var(--navy)}
  .bbo-root .cta-error{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:#FDECEA;border:1px solid var(--btn);color:#8A2B14;font-size:14px;font-weight:600;text-align:left}

  /* Short scannable body cards */
  .bbo-root .card{background:#ffffff;border:2px solid var(--calm-t);border-radius:16px;padding:20px 16px;margin:28px 0 0;text-align:left}
  .bbo-root .card h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:24px;line-height:1.15;color:var(--navy);margin:0 0 12px;text-align:center}
  .bbo-root .card ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
  .bbo-root .card li{display:flex;gap:10px;align-items:flex-start;font-size:15.5px;line-height:1.45;color:var(--navy);font-weight:600}
  .bbo-root .card li .check{flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:var(--calm);display:flex;align-items:center;justify-content:center;margin-top:1px}
  .bbo-root .card li .check svg{width:12px;height:12px}
  .bbo-root .why p{margin:0;font-size:15.5px;line-height:1.55;color:var(--slate);font-weight:500;text-align:left}

  /* Final offer box */
  .bbo-root .final{border:2px dashed var(--btn);border-radius:16px;background:#ffffff;padding:22px 16px;margin:32px 0 0}
  .bbo-root .final .final-price{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:26px;line-height:1.15;color:var(--navy);margin:0 0 14px}
  .bbo-root .final .final-price .amt{color:var(--btn)}
  .bbo-root .final .btn{margin:0}

  /* Sealed native one-click accept control: mounted once, visible, clickable */
  .bbo-root .upsell-panel{margin:16px 0 0;padding:12px 10px;border:1px solid var(--goldline);border-radius:12px;background:#FFFDFA}
  .bbo-root .upsell-panel .panel-note{margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--gold)}
  .bbo-root #upsell-section{margin-top:0}
  .bbo-root #upsell-section:empty{display:none}
  /* Style the native SDK accept button as the coral CTA (light DOM only).
     The SDK renders accept first inside __offer-actions, so :first-child is the
     accept control; every other button stays a quiet link. */
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:first-child,
  .bbo-root #upsell-section button[data-upsell-action='accept']{
    display:block;width:100%;padding:16px 14px;border:0;border-radius:12px;
    background:var(--btn);color:#fff;font-family:Montserrat,Helvetica,Arial,sans-serif;
    font-weight:800;font-size:17px;letter-spacing:.01em;
    cursor:pointer;box-shadow:0 4px 0 var(--btn-dark);transition:all .15s ease;margin:0 0 10px
  }
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:first-child:hover,
  .bbo-root #upsell-section button[data-upsell-action='accept']:hover{
    filter:brightness(1.05);transform:translateY(-1px)
  }
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:first-child:disabled{
    opacity:.85;cursor:progress;transform:none
  }
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:not(:first-child),
  .bbo-root #upsell-section button[data-upsell-action='decline']{
    display:inline-block;width:auto;margin:6px auto 0;background:transparent;color:#8A939C;
    font-size:14px;text-decoration:underline;text-underline-offset:3px;box-shadow:none;padding:4px 8px
  }
  /* The SDK's own error text stays visible: it is the real reason a charge failed. */
  .bbo-root #upsell-section .ghl-payment-checkout__error{
    display:block;margin:0 0 12px;padding:10px 12px;border-radius:12px;
    background:#FDECEA;border:1px solid var(--btn);color:#8A2B14;
    font-size:14px;font-weight:600;text-align:left
  }
  /* The SDK's raw "offer is no longer available" card is replaced by the page's
     own on-brand notice, so the CTAs never sit next to a broken offer. */
  .bbo-root #upsell-section .ghl-payment-checkout__empty{display:none}
  /* Wallet / broken one-click fallback: the real $12 checkout */
  .bbo-root .wallet-link{display:inline-block;margin:10px 0 0;padding:0;border:0;background:none;font-family:inherit;font-size:13px;font-weight:600;line-height:1.45;color:var(--calm);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
  .bbo-root .wallet-link:hover{color:var(--navy)}
  .bbo-root .fallback{border:2px solid var(--calm-t);border-radius:16px;background:#ffffff;padding:20px 16px;margin:28px 0 0;text-align:left}
  .bbo-root .fallback h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:23px;line-height:1.15;color:var(--navy);margin:0 0 8px;text-align:center}
  .bbo-root .fallback .fallback-note{margin:0 0 16px;font-size:14px;line-height:1.5;color:var(--slate);text-align:center}

  .bbo-root .fine{font-size:12px;color:#6B7280;line-height:1.5;margin:30px 0 0}

  @media (max-width:420px){
    .bbo-root{font-size:15.5px}
    .bbo-root h1{font-size:27px}
    .bbo-root .sub{font-size:15px}
    .bbo-root .mock{height:180px}
    .bbo-root .btn{font-size:16px;padding:15px 12px}
    .bbo-root .card{padding:16px 14px}
    .bbo-root .card h2{font-size:22px}
    .bbo-root .card li{font-size:15px}
    .bbo-root .why p{font-size:15px}
    .bbo-root .final .final-price{font-size:24px}
  }
`;

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * One coral CTA. It shows a real processing state with a hard watchdog behind
 * it (see useUpsellCta) and surfaces the SDK's own error text, so it can never
 * sit on "Processing your $12 add-on…" forever.
 */
function UpsellCtaButton({
  ctaState,
  ctaError,
  onClick,
  label,
  sub,
  showError = false,
}: {
  ctaState: UpsellCtaState;
  ctaError: string;
  onClick: () => void;
  label: string;
  /** Optional second line inside the button; omitted on the compact CTAs. */
  sub?: string;
  /** Only the primary CTA prints the error, so it never shows twice. */
  showError?: boolean;
}) {
  const processing = ctaState === "processing";
  return (
    <>
      <button
        type="button"
        className="btn"
        onClick={onClick}
        disabled={processing}
        aria-busy={processing}
      >
        {processing ? (
          <>
            Processing your $12 add-on…
            <small>Hang tight — don&apos;t close this page.</small>
          </>
        ) : (
          <>
            {label}
            {sub ? <small>{sub}</small> : null}
          </>
        )}
      </button>
      {showError && ctaState === "error" && ctaError ? (
        <p className="cta-error" role="alert">
          {ctaError}
        </p>
      ) : null}
    </>
  );
}

export function BrainBoostOffer() {
  // The CTA state machine (processing watchdog, error text, native fallback)
  // lives in its own hook so this file stays presentation-only.
  const {
    offerState,
    ctaState,
    ctaError,
    upsellKey,
    thanksSearch,
    fallbackVisible,
    triggerNativeAccept,
    showFallback,
    handleFallbackPaid,
  } = useUpsellCta();

  return (
    <div className="bbo-root">
      <style>{OFFER_CSS}</style>
      {/* Attribution fields (utm_*, tid, click ids) for the upsell step */}
      <AttributionHiddenFields formId="brain-boost-offer" />

      {/* Top rainbow accent bar */}
      <div className="rainbow" aria-hidden="true">
        <span style={{ background: "#3F6FD1" }} />
        <span style={{ background: "#2FA8B8" }} />
        <span style={{ background: "#F5A623" }} />
        <span style={{ background: "#E4572E" }} />
        <span style={{ background: "#7B4EA8" }} />
      </div>

      {/* Slim calm confirmation bar */}
      <header className="confirm-bar" role="status">
        <span className="tick" aria-hidden="true">
          ✓
        </span>
        <p>
          Your toolkit is confirmed! One quick add-on before your downloads:
        </p>
      </header>

      <main className="wrap">
        {/* Compact hero */}
        <h1>3 minutes a day to help your child focus, learn, and calm down.</h1>
        <p className="sub">
          Add the 36 OT-designed Brain Boost Cards (Printable + Phone Version)
          for just $12.
        </p>

        <img
          className="mock"
          src={CARDS_MOCK_IMAGE}
          alt="Five Brain Boost Cards fanned out: Wake Up, Power Up and Calm Down moves starring the Brain Boost Crew"
        />

        {/* CTA 1 — triggers native One-Click Upsell ($12) */}
        <div className="cta">
          <UpsellCtaButton
            ctaState={ctaState}
            ctaError={ctaError}
            onClick={triggerNativeAccept}
            label="Yes! Add Brain Boost Cards — $12"
            showError
          />
          <p className="oneclick">
            One-click add — no need to re-enter your card
          </p>
          {/* Wallet buyers (Apple Pay / Google Pay) cannot be charged one-click.
              This reveals the real $12 checkout on a genuine tap. */}
          <button type="button" className="wallet-link" onClick={showFallback}>
            Paid with Apple Pay or want to use a different payment method? Pay
            $12 here
          </button>
          <div>
            <Link to="/thank-you" search={thanksSearch} className="nothanks">
              No thanks, take me to my downloads
            </Link>
          </div>
        </div>

        {/* Short scannable body */}
        <section className="card inside" aria-labelledby="bbo-inside">
          <h2 id="bbo-inside">What&apos;s Inside</h2>
          <ul>
            <li>
              <span className="check" aria-hidden="true">
                <CheckIcon />
              </span>
              <span>
                36 OT-designed movement &amp; sensory reset cards (Wake Up,
                Power Up, and Calm Down)
              </span>
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <CheckIcon />
              </span>
              <span>
                Printable deck + instant Phone Version so you have them anywhere
              </span>
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <CheckIcon />
              </span>
              <span>
                3 minutes or less per card — zero prep, zero equipment
              </span>
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <CheckIcon />
              </span>
              <span>
                Includes &ldquo;Easier&rdquo; and &ldquo;Challenge&rdquo; tweaks
                for every card
              </span>
            </li>
          </ul>
        </section>

        <section className="card why" aria-labelledby="bbo-why">
          <h2 id="bbo-why">Why It Works</h2>
          <p>
            Movement and heavy work regulate a busy nervous system faster than
            talking through a meltdown. Your toolkit shows you why — Brain Boost
            Cards give you the 3-minute daily practice you can grab in the
            moment.
          </p>
        </section>

        {/* Final offer box — the sealed native block is mounted here, once */}
        <section className="final" aria-labelledby="bbo-final">
          <p className="final-price" id="bbo-final">
            <span className="amt">$12</span> one-time add-on
          </p>
          <UpsellCtaButton
            ctaState={ctaState}
            ctaError={ctaError}
            onClick={triggerNativeAccept}
            label="Yes! Add Brain Boost Cards — $12"
          />

          {/* Sealed native one-click accept control, always visible and clickable
              as the guaranteed fallback. Never hidden off-screen. */}
          <div id="upsell-panel" className="upsell-panel">
            <p className="panel-note">
              {offerState === "unavailable"
                ? "One-click add-on unavailable for this order"
                : "One-click add-on · charged to the card you just used"}
            </p>
            <div id="upsell-section" className="upsell-anchor">
              <PaymentUpsellBlock
                key={upsellKey}
                productId={BRAIN_BOOST_PRODUCT_ID}
                priceId={BRAIN_BOOST_PRICE_ID}
                nextPath="/thank-you"
              />
            </div>
          </div>

          <Link to="/thank-you" search={thanksSearch} className="nothanks">
            No thanks, take me to my downloads
          </Link>
        </section>

        {/* The real $12 checkout: wallet buyers, and every order the one-click
            block cannot charge. Revealed by the page's own link or by the
            3-second watchdog; the buyer's main order is never touched. */}
        {fallbackVisible && (
          <section
            id="offer-fallback"
            className="fallback"
            aria-labelledby="bbo-fallback"
          >
            <h2 id="bbo-fallback">Pay $12 for Brain Boost Cards</h2>
            <p className="fallback-note">
              Same 36 cards. Enter your details and pay $12 — your toolkit order
              is already paid and stays exactly as it is.
            </p>
            <BrainBoostFallbackCheckout onPaid={handleFallbackPaid} />
          </section>
        )}

        <p className="fine">
          Fun movement breaks for home. Not medical advice, therapy or a
          treatment for ADHD. A grown-up should be nearby.
        </p>
      </main>
    </div>
  );
}
