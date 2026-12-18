import { Link } from "@tanstack/react-router";

import { PaymentUpsellBlock } from "@/integrations/payments";
import { useUpsellCta, type UpsellCtaState } from "@/hooks/use-upsell-cta";
import { AttributionHiddenFields } from "@/components/tracking/AttributionHiddenFields";

const BRAIN_BOOST_PRODUCT_ID = "6b0d9efea9d8bbbc6381e98a";
const BRAIN_BOOST_PRICE_ID = "6b0d9effa9d8bbbc6381e992";

// Uploaded high-res mock cards image
const CARDS_MOCK_IMAGE =
  "https://vibe.filesafe.space/1796765677444805946/attachments/1f5f906c-c49e-45ed-8d3c-1d2107062bba.jpg";
const EMBLEM_URL =
  "https://files.leadconnectorhq.com/file/6afa37a77c3b573a62633536/mmu-email-logo.png";

const OFFER_CSS = `
  :root{
    --cream:#FDF9F4; --navy:#052845; --slate:#414B56; --gold:#8E5F21; --goldline:#BE8331;
    --btn:#E4572E; --btn-dark:#C9431D;
    --wake:#F5A623; --wake-t:#FDEDD3; --power:#E4572E; --power-t:#FBE3DA; --calm:#2FA8B8; --calm-t:#DAF0F3;
    --blue:#3F6FD1; --purple:#7B4EA8;
  }
  .bbo-root *{box-sizing:border-box}
  .bbo-root{margin:0;background:var(--cream);font-family:Montserrat,Helvetica,Arial,sans-serif;color:var(--slate);font-weight:500;font-size:18px;line-height:1.55;text-align:center;-webkit-font-smoothing:antialiased;min-height:100vh}
  .bbo-root .rainbow{display:flex;height:8px}
  .bbo-root .rainbow span{flex:1}
  .bbo-root .wrap{max-width:620px;margin:0 auto;padding:22px 22px 40px}

  /* Full-width sticky order-processing header: solid cream + subtle bottom border/shadow */
  .bbo-root .bbo-sticky{position:sticky;top:0;z-index:30;width:100%;background:#FDF9F4;border-bottom:1px solid rgba(190,131,49,0.35);box-shadow:0 6px 14px -8px rgba(5,40,69,0.25);padding:12px 22px}
  .bbo-root .bbo-sticky .processing{position:relative;height:56px;max-width:620px;margin:0 auto;border:3px solid var(--btn);border-radius:10px;background:#ffffff;overflow:hidden;box-shadow:0 4px 12px rgba(5,40,69,0.08)}
  .bbo-root .processing .fill{position:absolute;inset:0 auto 0 0;width:0;background:repeating-linear-gradient(-45deg,var(--btn) 0 18px,#EB7552 18px 36px);background-size:51px 51px;animation:bbo-fill 2.2s ease-out forwards,bbo-stripes 1s linear infinite}
  .bbo-root .processing .label{position:absolute;top:0;bottom:0;left:0;width:72%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:17px;letter-spacing:.04em;color:#ffffff;text-shadow:0 1px 2px rgba(5,40,69,.35)}
  @keyframes bbo-fill{to{width:72%}}
  @keyframes bbo-stripes{to{background-position:51px 0}}
  @media (prefers-reduced-motion:reduce){.bbo-root .processing .fill{animation:none;width:72%}}

  .bbo-root .eyebrow{font-weight:800;font-size:12px;letter-spacing:.28em;color:var(--gold);margin:0 0 10px;text-transform:uppercase}
  .bbo-root h1,.bbo-root h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;color:var(--navy);line-height:1.08;margin:0}
  .bbo-root h1{font-size:44px}
  .bbo-root h2{font-size:34px;margin-bottom:14px}
  .bbo-root .lead{font-size:21px;color:var(--navy);font-weight:600;margin:16px 0 0}
  .bbo-root p{margin:0 0 16px}
  .bbo-root b,.bbo-root strong{color:var(--navy);font-weight:700}
  .bbo-root .mock{display:block;width:calc(100% + 44px);max-width:none;height:auto;margin:26px -22px 6px;border-radius:12px}
  .bbo-root .count{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:38px;line-height:1.05;color:var(--navy);margin:8px 0 0}
  .bbo-root .count .num{color:var(--btn);font-size:52px}
  .bbo-root .count-sub{font-weight:700;font-size:20px;color:var(--navy);margin:6px 0 0}
  .bbo-root .by{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:600;font-size:23px;color:var(--gold);margin:8px 0 0}
  .bbo-root .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:16px 0 0}
  .bbo-root .chips span{border-radius:999px;padding:8px 12px;color:#ffffff;font-weight:800;font-size:11.5px;letter-spacing:.08em;white-space:nowrap}
  .bbo-root .rule{width:70px;height:2px;background:var(--goldline);margin:40px auto}
  .bbo-root .lines p{margin:0 0 10px;font-size:20px;color:var(--navy);font-weight:600}
  .bbo-root .big{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:30px;line-height:1.2;color:var(--navy);margin:22px 0 0}
  .bbo-root .hl-orange{color:var(--btn)}
  .bbo-root .hl-teal{color:#2391A1}

  /* Buttons & CTA */
  .bbo-root .cta{margin:30px 0 8px}
  .bbo-root .btn{display:block;width:100%;padding:20px 16px;border:0;border-radius:14px;background:var(--btn);color:#ffffff;font-family:Montserrat,Helvetica,Arial,sans-serif;font-weight:800;font-size:19px;letter-spacing:.04em;text-transform:uppercase;text-decoration:none;cursor:pointer;box-shadow:0 6px 0 var(--btn-dark);transition:all .15s ease}
  .bbo-root .btn:hover{filter:brightness(1.05);transform:translateY(-1px)}
  .bbo-root .btn:active{transform:translateY(2px);box-shadow:0 3px 0 var(--btn-dark)}
  .bbo-root .btn small{display:block;margin-top:4px;font-weight:600;font-size:13px;letter-spacing:.02em;text-transform:none;opacity:.95}
  .bbo-root .nothanks{display:inline-block;margin-top:18px;font-size:15px;color:#8A939C;text-decoration:underline;text-underline-offset:3px;cursor:pointer;transition:color .15s}
  .bbo-root .nothanks:hover{color:var(--navy)}
  .bbo-root .price{font-weight:800;font-size:24px;color:var(--navy);margin:26px 0 0}
  .bbo-root .price .amt{color:var(--btn)}
  .bbo-root .oneclick{font-size:14px;color:var(--slate);margin:6px 0 0}

  /* Research box */
  .bbo-root .box{border-radius:18px;padding:26px 22px;text-align:left;margin:22px 0 0}
  .bbo-root .box h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:30px;color:var(--navy);text-align:center;margin:0 0 16px;line-height:1.1}
  .bbo-root .research{background:#ffffff;border:2px solid var(--calm)}
  .bbo-root .item{display:flex;gap:14px;align-items:flex-start;margin:0 0 16px}
  .bbo-root .item:last-child{margin-bottom:0}
  .bbo-root .check{flex:0 0 30px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-top:1px}
  .bbo-root .check svg{width:16px;height:16px}
  .bbo-root .item p{margin:0;font-size:17px;line-height:1.5}
  .bbo-root .src{display:block;margin-top:4px;font-size:12.5px;color:#6B7280;font-weight:600}
  .bbo-root .inside{background:var(--calm-t)}

  /* Colors */
  .bbo-root .colors{display:grid;gap:12px;margin:20px 0 0;text-align:left}
  .bbo-root .color{display:flex;align-items:center;gap:14px;border-radius:14px;padding:14px 16px}
  .bbo-root .pill{flex:0 0 auto;border-radius:999px;padding:7px 12px;color:#ffffff;font-weight:800;font-size:11.5px;letter-spacing:.12em;white-space:nowrap}
  .bbo-root .color p{margin:0;font-size:16.5px;line-height:1.35;color:var(--navy);font-weight:600}

  .bbo-root .challenge{background:var(--navy);color:#ffffff;border-radius:18px;padding:26px 22px;margin:34px 0 0}
  .bbo-root .challenge .eyebrow{color:#E0B473;margin-bottom:8px}
  .bbo-root .challenge h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:32px;line-height:1.1;margin:0 0 10px;color:#ffffff}
  .bbo-root .challenge p{margin:0;font-size:17px;color:#ffffff}

  .bbo-root .made{display:flex;align-items:center;justify-content:center;gap:12px;margin:28px 0 0;font-size:15px;font-weight:600;color:var(--navy)}
  .bbo-root .made img{max-height:54px;width:auto;border-radius:8px;background:#ffffff;object-fit:contain}

  .bbo-root .only{border:2px dashed var(--btn);border-radius:18px;padding:24px 20px;margin:36px 0 0;background:#ffffff}
  .bbo-root .only .eyebrow{color:var(--btn);margin-bottom:8px}
  .bbo-root .only h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:32px;line-height:1.1;margin:0 0 12px;color:var(--navy)}
  .bbo-root .only p{margin:0 0 8px;font-size:17px}

  .bbo-root .stat{background:#ffffff;border:2px solid var(--goldline);border-radius:18px;padding:20px 20px 16px;margin:22px 0 0}
  .bbo-root .stat-num{display:block;font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:58px;line-height:1;color:var(--btn)}
  .bbo-root .stat-txt{display:block;margin-top:6px;font-weight:700;font-size:18px;line-height:1.35;color:var(--navy)}
  .bbo-root .stat .src{margin-top:8px}
  .bbo-root .hold{font-weight:800;font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:var(--btn);margin:0 0 12px}
  .bbo-root .lead em{font-style:italic}
  .bbo-root .picture{background:#ffffff;border-left:5px solid var(--goldline);border-radius:14px;padding:22px 22px 16px;margin:30px 0 0;text-align:left}
  .bbo-root .picture p{margin:0 0 10px;font-size:17.5px;color:var(--navy);font-weight:600;line-height:1.45}
  .bbo-root .picture .dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:10px;vertical-align:1px}
  .bbo-root .picture .pic-end{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:25px;line-height:1.2;margin-top:12px}
  .bbo-root .gone{margin:12px 0 0;font-size:14px;font-weight:700;color:var(--btn)}
  .bbo-root .value{margin:34px 0 0}
  .bbo-root .value-big{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:34px;line-height:1.1;color:var(--navy);margin:0 0 10px}
  .bbo-root .review{margin:26px 0 0;padding:22px 20px;background:#ffffff;border-radius:18px;border:2px solid var(--wake-t)}
  .bbo-root .stars{color:var(--wake);font-size:22px;letter-spacing:4px}
  .bbo-root .quote{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:600;font-size:24px;line-height:1.3;color:var(--navy);margin:8px 0 10px}
  .bbo-root .who{margin:0;font-weight:700;font-size:14px;letter-spacing:.06em;color:var(--gold)}
  .bbo-root .pull{margin:18px 0 0;font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:700;font-size:23px;line-height:1.25;color:var(--navy)}
  .bbo-root .pull span{display:block;margin-top:6px;font-family:Montserrat,Helvetica,Arial,sans-serif;font-style:normal;font-weight:700;font-size:13px;letter-spacing:.06em;color:var(--gold)}
  .bbo-root .fine{font-size:12.5px;color:#6B7280;line-height:1.5;margin:34px 0 0}

  /* Upsell block container integration (the SDK mounts into #upsell-section) */
  .bbo-root #upsell-section{margin-top:14px}
  .bbo-root #upsell-section:empty{display:none}
  /* Style the native SDK accept button as the orange CTA (light DOM only).
     The SDK renders accept first inside __offer-actions, so :first-child is the
     accept control; every other button stays a quiet link. */
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:first-child,
  .bbo-root #upsell-section button[data-upsell-action='accept']{
    display:block;width:100%;padding:20px 16px;border:0;border-radius:14px;
    background:var(--btn);color:#fff;font-family:Montserrat,Helvetica,Arial,sans-serif;
    font-weight:800;font-size:19px;letter-spacing:.04em;text-transform:uppercase;
    cursor:pointer;box-shadow:0 6px 0 var(--btn-dark);transition:all .15s ease;margin:0 0 10px
  }
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:first-child:hover,
  .bbo-root #upsell-section button[data-upsell-action='accept']:hover{
    filter:brightness(1.05);transform:translateY(-1px)
  }
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:first-child:disabled{
    opacity:.8;cursor:progress;transform:none
  }
  .bbo-root #upsell-section .ghl-payment-checkout__offer-actions button:not(:first-child),
  .bbo-root #upsell-section button[data-upsell-action='decline']{
    display:inline-block;width:auto;margin:6px auto 0;background:transparent;color:#8A939C;
    font-size:15px;text-decoration:underline;text-underline-offset:3px;box-shadow:none;padding:4px 8px
  }
  /* The SDK's own error text stays visible: it is the real reason a charge failed. */
  .bbo-root #upsell-section .ghl-payment-checkout__error{
    display:block;margin:0 0 12px;padding:12px 14px;border-radius:12px;
    background:#FDECEA;border:1px solid var(--btn);color:#8A2B14;
    font-size:15px;font-weight:600;text-align:left
  }
  /* Our own CTA processing + error states */
  .bbo-root .btn[disabled]{opacity:.8;cursor:progress;transform:none;box-shadow:0 3px 0 var(--btn-dark)}
  .bbo-root .cta-error{margin:12px 0 0;padding:12px 14px;border-radius:12px;background:#FDECEA;border:1px solid var(--btn);color:#8A2B14;font-size:15px;font-weight:600;text-align:left}
  /* The SDK's raw "offer is no longer available" card is replaced by the page's
     own on-brand notice, so the orange CTAs never sit next to a broken offer. */
  .bbo-root #upsell-section .ghl-payment-checkout__empty{display:none}
  .bbo-root .offer-unavailable{border:2px dashed var(--goldline);border-radius:18px;padding:22px 20px;margin:22px 0 0;background:#ffffff}
  .bbo-root .offer-unavailable p{margin:0 0 10px;font-size:16px;line-height:1.5}
  .bbo-root .offer-unavailable .btn{margin-top:8px}

  /* Clean panel that keeps the sealed native accept control on screen and
     clickable, right below the first orange CTA. Never hidden off-screen. */
  .bbo-root .upsell-panel{border:2px solid var(--goldline);border-radius:18px;padding:16px 16px 18px;margin:18px 0 0;background:#ffffff;text-align:center}
  .bbo-root .upsell-panel .panel-note{margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--gold)}
  .bbo-root .upsell-panel #upsell-section{margin-top:0}
  .bbo-root .cta .btn[aria-busy='true']{cursor:progress}
  .bbo-root .cta .btn[aria-busy='true'] small{opacity:.9}

  @media (max-width:420px){
    .bbo-root .value-big{font-size:30px}
    .bbo-root .count{font-size:33px}
    .bbo-root .count .num{font-size:46px}
    .bbo-root .chips span{font-size:10px;padding:7px 8px;letter-spacing:.05em}
    .bbo-root{font-size:17px}
    .bbo-root h1{font-size:38px}
    .bbo-root h2{font-size:30px}
    .bbo-root .big{font-size:27px}
    .bbo-root .btn{font-size:17px}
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
 * One orange CTA. It shows a real processing state with a hard watchdog behind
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
  sub: string;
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
            <small>{sub}</small>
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
    triggerNativeAccept,
    scrollToNotice,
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

      {/* 1. ORDER PROCESSING BAR - full-width sticky header */}
      <header className="bbo-sticky">
        <div className="processing" role="status" aria-label="Order processing">
          <div className="fill" />
          <div className="label">Order Processing...</div>
        </div>
      </header>

      <main className="wrap">
        {/* 2. HEADLINE & PRODUCT HERO */}
        <p className="hold">Hold on! Your order isn&apos;t finished yet.</p>
        <h1>3 minutes a day to help your child focus, learn and calm down.</h1>
        <p className="lead">
          You just got the toolkit that shows you <em>why</em>.
          <br />
          Brain Boost Cards are the{" "}
          <strong className="hl-orange">daily practice</strong> that trains
          their brain to do it.
        </p>

        {/* Provided cards fan mock image */}
        <img
          className="mock"
          src={CARDS_MOCK_IMAGE}
          alt="Five Brain Boost Cards fanned out: Wake Up, Power Up and Calm Down moves starring the Brain Boost Crew"
        />

        <p className="count">
          <span className="num">36</span> OT-designed movement cards
        </p>
        <p className="count-sub">
          to wake up, power up and calm down the brain.
        </p>
        <p className="by">Designed by an occupational therapist.</p>
        <div className="chips">
          <span style={{ background: "var(--wake)" }}>12 WAKE UP</span>
          <span style={{ background: "var(--power)" }}>12 POWER UP</span>
          <span style={{ background: "var(--calm)" }}>12 CALM DOWN</span>
        </div>
        <p className="pull">
          &ldquo;He&rsquo;s more focused and zoned in on the task.&rdquo;
          <span>Amber, mom in London ★★★★★</span>
        </p>

        {/* 3. IS THIS YOUR CHILD */}
        <div className="rule" aria-hidden="true" />
        <p className="eyebrow">What every parent should know</p>
        <h2>Your child&apos;s brain grows through their body.</h2>
        <div className="lines">
          <p>
            Before a child can sit still, focus or calm down, their brain needs
            movement.
          </p>
          <p>
            But kids sit for hours: at school, at homework, in the car, on
            screens.
          </p>
        </div>
        <div className="stat">
          <span className="stat-num">1 in 5</span>
          <span className="stat-txt">
            Only about 1 in 5 kids gets the hour of movement a day they need.
          </span>
          <span className="src">
            Physical Activity Alliance, U.S. Report Card, 2024
          </span>
        </div>
        <p className="big">
          Movement isn&apos;t a break from learning.
          <br />
          <span className="hl-orange">
            It&apos;s how the brain gets ready to learn.
          </span>
        </p>

        <div className="picture">
          <p className="eyebrow" style={{ marginBottom: "12px" }}>
            Picture this
          </p>
          <p>It&apos;s 3:45. Homework is waiting.</p>
          <p>
            Instead of the bouncing and the stalling, your child grabs three
            cards.
          </p>
          <p>
            <span className="dot" style={{ background: "var(--wake)" }} />A
            Ninja Punch to wake up the brain.
          </p>
          <p>
            <span className="dot" style={{ background: "var(--power)" }} />A
            Gorilla Stomp to burn off the wiggles.
          </p>
          <p>
            <span className="dot" style={{ background: "var(--calm)" }} />A Star
            Breath to settle down.
          </p>
          <p className="pic-end">
            Three minutes later, they&apos;re ready to sit down and start.
          </p>
        </div>

        <div className="review">
          <div className="stars" aria-label="5 stars">
            ★★★★★
          </div>
          <p className="quote">
            &ldquo;My son loves going through the cards looking for his favorite
            character, and then he does those exercises. He does 3 minutes
            before homework, and{" "}
            <span className="hl-orange">
              now he gets through homework quicker because he’s more focused and
              zoned in on the task.
            </span>
            &rdquo;
          </p>
          <p className="who">Amber, mom in London</p>
        </div>

        {/* EARLY BUTTON (One-Click Upsell) */}
        <div className="cta">
          <UpsellCtaButton
            ctaState={ctaState}
            ctaError={ctaError}
            onClick={triggerNativeAccept}
            label="Yes! Add Brain Boost Cards"
            sub="Just $12 · one click, no need to enter your card again"
            showError
          />
          <p className="gone">
            This offer disappears when you leave this page.
          </p>
        </div>

        {/* Sealed native one-click accept control, always visible and clickable
            in its own clean panel right below the first orange CTA. It is never
            hidden off-screen, so a real user gesture always reaches it. */}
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

        {/* 4. THE SCIENCE */}
        <div className="rule" aria-hidden="true" />
        <p className="eyebrow">The science</p>
        <h2>What the research shows</h2>
        <p>
          Moving sends more blood and oxygen to the brain. That&apos;s the fuel
          it needs to <strong>pay attention, slow down and listen.</strong>
        </p>

        <div className="box research">
          <h3>Movement before learning works</h3>
          <div className="item">
            <span className="check" style={{ background: "var(--wake)" }}>
              <CheckIcon />
            </span>
            <p>
              After <strong>20 minutes of moving</strong>, kids paid better
              attention and scored higher in <strong>reading and math.</strong>{" "}
              That was true for kids with and without ADHD.
              <span className="src">
                Pontifex et al., Journal of Pediatrics, 2013
              </span>
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              In classrooms, short movement breaks helped kids stay on task, and{" "}
              <strong>the kids who struggled most improved the most.</strong>
              <span className="src">
                Mahar et al., Medicine &amp; Science in Sports &amp; Exercise,
                2006
              </span>
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--power)" }}>
              <CheckIcon />
            </span>
            <p>
              And for kids with ADHD, regular movement improved{" "}
              <strong>self-control, working memory and switching tasks.</strong>
              <span className="src">Meta-analysis, PLOS ONE, 2023</span>
            </p>
          </div>
        </div>

        {/* 5. NEUROPLASTICITY + CONSISTENCY */}
        <div className="rule" aria-hidden="true" />
        <p className="eyebrow">Neuroplasticity</p>
        <h2>
          Once is a break.
          <br />
          Every day is training.
        </h2>
        <p>
          Your child&apos;s brain is still building itself. Every time they
          practice a skill, the brain makes that pathway{" "}
          <strong>stronger.</strong>
        </p>
        <p className="big">
          <span className="hl-teal">
            A few minutes every day is how focus, self-control and calm get
            stronger.
          </span>
        </p>

        {/* 6. HOW IT WORKS */}
        <div className="rule" aria-hidden="true" />
        <p className="eyebrow">How it works</p>
        <h2>The 3-minute Brain Boost Break</h2>
        <p>
          Your child picks <strong>one card from each color</strong>, in order:
        </p>
        <div className="colors">
          <div className="color" style={{ background: "var(--wake-t)" }}>
            <span className="pill" style={{ background: "var(--wake)" }}>
              1 · WAKE UP
            </span>
            <p>For foggy mornings and before homework</p>
          </div>
          <div className="color" style={{ background: "var(--power-t)" }}>
            <span className="pill" style={{ background: "var(--power)" }}>
              2 · POWER UP
            </span>
            <p>For when they&apos;re bouncing off the walls</p>
          </div>
          <div className="color" style={{ background: "var(--calm-t)" }}>
            <span className="pill" style={{ background: "var(--calm)" }}>
              3 · CALM DOWN
            </span>
            <p>For big feelings and bedtime</p>
          </div>
        </div>
        <p style={{ marginTop: "20px" }}>
          Do it <strong>2 to 3 times a day</strong>, before the hard parts:
          before school, before homework, before bed.
        </p>

        <div className="challenge">
          <p className="eyebrow">Included</p>
          <h3>The 2-Week Brain Boost Challenge</h3>
          <p>
            One Brain Boost Break every day for 2 weeks. Color in the tracker
            and watch what changes.
          </p>
        </div>

        {/* 7. INSIDE */}
        <div className="box inside">
          <h3>Inside Brain Boost Cards</h3>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              <strong>36 illustrated move cards</strong> in 3 colors
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              <strong>The Brain Boost Crew:</strong> 6 kids your child will want
              to copy
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              <strong>Easier and Challenge versions</strong> on every card
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              <strong>Partner cards</strong> so siblings can join in
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              <strong>Printable deck plus a phone version</strong> your child
              can tap through anywhere
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              <strong>Bonus:</strong> Figure 8 Race Track and the 2-week tracker
            </p>
          </div>
          <div className="item">
            <span className="check" style={{ background: "var(--calm)" }}>
              <CheckIcon />
            </span>
            <p>
              <strong>A grown-up guide</strong> with the research behind the
              cards
            </p>
          </div>
        </div>

        <p className="big" style={{ fontSize: "26px" }}>
          No screens. No equipment.
          <br />
          Your child picks the card, so they actually{" "}
          <span className="hl-orange">want</span> to do it.
        </p>

        <div className="made">
          <img src={EMBLEM_URL} alt="Modern Mom University" />
          <span>
            Made by an occupational therapist
            <br />
            and mom of two boys with ADHD
          </span>
        </div>

        {/* 8. ONLY HERE */}
        <div className="only">
          <p className="eyebrow">Limited-time offer</p>
          <h3>Only on this page. Only right now.</h3>
          <p>
            Brain Boost Cards aren&apos;t sold in my shop or anywhere else. This
            is the <strong>only time</strong> you&apos;ll see this offer.
          </p>
          <p>Once you leave this page, it&apos;s gone.</p>
        </div>

        <div className="value">
          <p className="value-big">
            36 cards. 2 bonuses. <span className="hl-orange">$12.</span>
          </p>
          <p>
            That&apos;s about <strong>33 cents a card</strong>, less than a
            coffee, for a daily brain habit your child can use for years.
          </p>
        </div>
        <p className="price">
          Add Brain Boost Cards for just <span className="amt">$12</span>
        </p>
        <p className="oneclick">One click. No need to enter your card again.</p>

        {/* SECOND ORANGE CTA — triggers native One-Click Upsell ($12) */}
        <div className="cta">
          <UpsellCtaButton
            ctaState={ctaState}
            ctaError={ctaError}
            onClick={triggerNativeAccept}
            label="Yes! I want Brain Boost Cards for my child"
            sub="Just $12 · one click, no need to enter your card again"
          />
        </div>

        {/* Honest fallback when the SDK has no payment session to charge */}
        {offerState === "unavailable" && (
          <div id="offer-unavailable" className="offer-unavailable">
            <p>
              <strong>
                This one-click offer couldn&apos;t be loaded for this order.
              </strong>
            </p>
            <p>
              Your toolkit order is already paid. Continue to your downloads and
              we&apos;ll email your receipt.
            </p>
            <Link to="/thank-you" search={thanksSearch} className="btn">
              Continue to your downloads
            </Link>
          </div>
        )}

        {/* NO THANKS */}
        <Link
          to="/thank-you"
          search={thanksSearch}
          className="nothanks block text-center my-3"
        >
          No thanks, I&apos;ll skip this offer
        </Link>

        <p className="fine">
          Fun movement breaks for home. Not medical advice, therapy or a
          treatment for ADHD. A grown-up should be nearby.
        </p>
      </main>
    </div>
  );
}
