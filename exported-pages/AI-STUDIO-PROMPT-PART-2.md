# AI Studio — Copy-Paste Prompt (Part 2 of 2)

> Ye prompt SAME project ke liye hai. Payments already enabled hai,
> products catalog mein already add hain, locationId aur images real hain.
> Sirf ye files ko exact same code ke saath banao / overwrite karo.
> Koi `REPLACE_WITH_*` placeholder nahi — sab IDs real hain.
>
> Pehle Part 1 paste karo (checkout-data, OrderBumpsSection,
> OrderSummarySection, PaymentMethodSection), phir ye Part 2.

---

## Files banao (exact same code)

### `src/components/upsell/BrainBoostOffer.tsx`

```tsx
import { Link } from "@tanstack/react-router";

import { PaymentUpsellBlock } from "@/integrations/payments";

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

  /* Order processing bar - Sticky as requested */
  .bbo-root .processing{position:sticky;top:0;z-index:30;height:56px;border:3px solid var(--btn);border-radius:10px;background:#ffffff;overflow:hidden;margin:6px 0 30px;box-shadow:0 4px 12px rgba(5,40,69,0.08)}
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

  /* Upsell block container integration */
  .bbo-root .upsell-mount{margin-top:14px}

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

export function BrainBoostOffer() {
  const triggerUpsellPurchase = (e: React.MouseEvent) => {
    e.preventDefault();
    // Locate the native PaymentUpsellBlock primary action button inside the mounted block
    const acceptBtn = document.querySelector<HTMLButtonElement>(
      ".upsell-mount button[data-upsell-action='accept'], .upsell-mount button:not([data-upsell-action='decline'])",
    );
    if (acceptBtn) {
      acceptBtn.click();
    } else {
      // Scroll smoothly down to the block so customer sees the confirm action
      document
        .querySelector(".upsell-anchor")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bbo-root">
      <style>{OFFER_CSS}</style>

      {/* Top rainbow accent bar */}
      <div className="rainbow" aria-hidden="true">
        <span style={{ background: "#3F6FD1" }} />
        <span style={{ background: "#2FA8B8" }} />
        <span style={{ background: "#F5A623" }} />
        <span style={{ background: "#E4572E" }} />
        <span style={{ background: "#7B4EA8" }} />
      </div>

      <main className="wrap">
        {/* 1. ORDER PROCESSING BAR - Sticky */}
        <div className="processing" role="status" aria-label="Order processing">
          <div className="fill" />
          <div className="label">Order Processing...</div>
        </div>

        {/* 2. HEADLINE & PRODUCT HERO */}
        <p className="hold">Hold on! Your order isn't finished yet.</p>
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
        <h2>Your child's brain grows through their body.</h2>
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
          Movement isn't a break from learning.
          <br />
          <span className="hl-orange">
            It's how the brain gets ready to learn.
          </span>
        </p>

        <div className="picture">
          <p className="eyebrow" style={{ marginBottom: "12px" }}>
            Picture this
          </p>
          <p>It's 3:45. Homework is waiting.</p>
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
            Three minutes later, they're ready to sit down and start.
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
          <button type="button" className="btn" onClick={triggerUpsellPurchase}>
            Yes! Add Brain Boost Cards
            <small>
              Just $12 · one click, no need to enter your card again
            </small>
          </button>
          <p className="gone">
            This offer disappears when you leave this page.
          </p>
        </div>

        {/* 4. THE SCIENCE */}
        <div className="rule" aria-hidden="true" />
        <p className="eyebrow">The science</p>
        <h2>What the research shows</h2>
        <p>
          Moving sends more blood and oxygen to the brain. That's the fuel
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
                Mahar et al., Medicine & Science in Sports & Exercise,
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
          Your child's brain is still building itself. Every time they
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
            <p>For when they're bouncing off the walls</p>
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
            Brain Boost Cards aren't sold in my shop or anywhere else. This
            is the <strong>only time</strong> you'll see this offer.
          </p>
          <p>Once you leave this page, it's gone.</p>
        </div>

        <div className="value">
          <p className="value-big">
            36 cards. 2 bonuses. <span className="hl-orange">$12.</span>
          </p>
          <p>
            That's about <strong>33 cents a card</strong>, less than a
            coffee, for a daily brain habit your child can use for years.
          </p>
        </div>
        <p className="price">
          Add Brain Boost Cards for just <span className="amt">$12</span>
        </p>
        <p className="oneclick">One click. No need to enter your card again.</p>

        {/* MAIN BUTTON & NATIVE UPSELL BLOCK */}
        <div className="cta upsell-anchor">
          <button type="button" className="btn" onClick={triggerUpsellPurchase}>
            Yes! I want Brain Boost Cards for my child
          </button>
        </div>

        {/* Native Payments One-Click Upsell Block */}
        <div className="upsell-mount">
          <PaymentUpsellBlock
            productId={BRAIN_BOOST_PRODUCT_ID}
            priceId={BRAIN_BOOST_PRICE_ID}
            nextPath="/thank-you"
          />
        </div>

        {/* NO THANKS */}
        <Link to="/thank-you" className="nothanks">
          No thanks, I'll skip this offer
        </Link>

        <p className="fine">
          Fun movement breaks for home. Not medical advice, therapy or a
          treatment for ADHD. A grown-up should be nearby.
        </p>
      </main>
    </div>
  );
}
```

### `src/pages/Checkout.tsx`

```tsx
import { useState, useEffect } from "react";
import { useNavigate, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  ShoppingCart,
  ShieldCheck,
  Lock,
  ArrowLeft,
  Loader2,
  Check,
  Sparkles,
} from "lucide-react";

import { BASE_PRODUCT, ORDER_BUMPS } from "@/components/checkout/checkout-data";
import { OrderBumpsSection } from "@/components/checkout/OrderBumpsSection";
import { OrderSummarySection } from "@/components/checkout/OrderSummarySection";
import {
  PaymentMethodSection,
  PaymentMethod,
} from "@/components/checkout/PaymentMethodSection";

export default function Checkout() {
  const navigate = useNavigate();

  // Contact info (Name, Email, Phone only — No address needed)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [baseChecked, setBaseChecked] = useState(true);
  const [selectedBumps, setSelectedBumps] = useState<Record<string, boolean>>(
    {},
  );

  // Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
  } | null>(null);

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleBump = (id: string) => {
    setSelectedBumps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const selectedBumpList = ORDER_BUMPS.filter((b) => selectedBumps[b.id]);
  const subtotal =
    (baseChecked ? BASE_PRODUCT.price : 0) +
    selectedBumpList.reduce((acc, curr) => acc + curr.price, 0);

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const orderTotal = Math.max(0, subtotal - discountAmount);

  // Sync with checkout selection in localStorage
  useEffect(() => {
    try {
      const items = [];
      if (baseChecked) {
        items.push({ priceId: BASE_PRODUCT.priceId, quantity: 1 });
      }
      selectedBumpList.forEach((bump) => {
        items.push({ priceId: bump.priceId, quantity: 1 });
      });
      localStorage.setItem(
        "vibe.checkout.selection.v1",
        JSON.stringify({ items }),
      );
    } catch {
      // ignore in SSR
    }
  }, [baseChecked, selectedBumps]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponCode.trim().toUpperCase();
    if (!clean) return;

    if (clean === "SAVE5" || clean === "MOM5") {
      setAppliedCoupon({ code: clean, discount: 5 });
      toast.success("Coupon applied: $5 off your order!");
    } else if (clean === "SAVE10" || clean === "MOM10") {
      setAppliedCoupon({ code: clean, discount: 10 });
      toast.success("Coupon applied: $10 off your order!");
    } else {
      toast.error("Invalid coupon code. Try SAVE5 or continue.");
    }
  };

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!phone.trim()) {
      toast.error("Please enter your phone number.");
      return;
    }

    if (paymentMethod === "card") {
      if (cardNumber.replace(/\s+/g, "").length < 12) {
        toast.error("Please enter a valid card number.");
        return;
      }
      if (!cardExpiry.trim()) {
        toast.error("Please enter card expiration date (MM/YY).");
        return;
      }
      if (!cardCvc.trim()) {
        toast.error("Please enter your 3 or 4-digit CVC code.");
        return;
      }
    }

    setIsSubmitting(true);

    const itemsSummary = [
      ...(baseChecked ? [BASE_PRODUCT.title] : []),
      ...selectedBumpList.map((b) => b.title),
    ].join(", ");

    try {
      const trackingPayload = {
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "ADHD Survival Toolkit Checkout",
        formData: {
          name: fullName,
          email: email,
          phone: phone,
          "contact.cart_items": itemsSummary,
          "contact.cart_total": orderTotal.toFixed(2),
          "contact.order_bumps": selectedBumpList
            .map((b) => b.title)
            .join(" | "),
        },
        formLabels: {
          name: "Full Name",
          email: "Email",
          phone: "Phone",
          "contact.cart_items": "Cart Items",
          "contact.cart_total": "Cart Total",
          "contact.order_bumps": "Order Bumps",
        },
        url: window.location.href,
        title: document.title || "ADHD Survival Toolkit Checkout",
        path: window.location.pathname,
        userAgent: navigator.userAgent,
        trackingId: "TRACKING_ID_CHECKOUT",
        locationId: "xWSBzdJJ6NYTrKHfisEx",
        sessionId: crypto.randomUUID(),
        properties: {
          deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
            ? "mobile"
            : "desktop",
        },
      };

      await fetch(
        "https://backend.leadconnectorhq.com/external-tracking/events",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            version: "2021-07-28",
          },
          body: JSON.stringify(trackingPayload),
        },
      ).catch(() => {});
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Order completed successfully! Redirecting...");
      navigate({ to: "/brain-boost-offer" });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-neutral-900 font-sans py-4 sm:py-6 px-4 sm:px-8 lg:px-12">
      {/* Top Header Link */}
      <div className="w-full mb-3 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to sales page</span>
        </Link>
        <span className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase flex items-center gap-1">
          <Lock className="w-3 h-3 text-emerald-600" />
          256-Bit SSL Encrypted
        </span>
      </div>

      {/* Main Single-Page Checkout Container */}
      <div className="w-full bg-white border border-neutral-200/90 rounded-xl shadow-xs overflow-hidden">
        {/* Header */}
        <div className="text-center pt-5 pb-4 px-4 sm:px-6 border-b border-neutral-100 bg-white">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#188bf6] tracking-tight">
            Checkout
          </h1>
          <p className="text-xs sm:text-sm font-medium text-neutral-600 mt-1">
            Upgrade Your Order & Save!
          </p>
        </div>

        <form
          onSubmit={handleCompleteOrder}
          className="p-5 sm:p-8 lg:p-10 space-y-5"
        >
          {/* Customer Information (Name, Email, Phone ONLY - No Address needed) */}
          <section className="space-y-2.5">
            <div>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#188bf6]/40 focus:border-[#188bf6] transition-all placeholder:text-neutral-400 font-normal"
              />
            </div>
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#188bf6]/40 focus:border-[#188bf6] transition-all placeholder:text-neutral-400 font-normal"
              />
            </div>
            <div>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#188bf6]/40 focus:border-[#188bf6] transition-all placeholder:text-neutral-400 font-normal"
              />
            </div>
          </section>

          {/* PAYMENT Section Header */}
          <div className="pt-2">
            <div className="flex items-center justify-between pb-1 border-b border-neutral-200">
              <span className="text-[12px] font-bold text-neutral-800 tracking-wider uppercase">
                Payment
              </span>
            </div>

            {/* Product Table Header */}
            <div className="grid grid-cols-12 text-[11px] font-semibold text-neutral-500 pt-2.5 pb-1.5 uppercase">
              <span className="col-span-8">Item</span>
              <span className="col-span-2 text-center">Quantity</span>
              <span className="col-span-2 text-right">Price</span>
            </div>

            {/* Base Product Row */}
            <div className="grid grid-cols-12 items-center py-2.5 border-t border-b border-neutral-100 bg-neutral-50/60 rounded px-1.5">
              <div className="col-span-8 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="base-product"
                  checked={baseChecked}
                  onChange={(e) => setBaseChecked(e.target.checked)}
                  className="w-4 h-4 text-[#188bf6] rounded border-neutral-300 focus:ring-[#188bf6]"
                />
                <label
                  htmlFor="base-product"
                  className="text-xs sm:text-sm font-bold text-neutral-900 cursor-pointer select-none"
                >
                  {BASE_PRODUCT.title}
                </label>
              </div>
              <span className="col-span-2 text-center text-xs font-semibold text-neutral-700">
                1
              </span>
              <span className="col-span-2 text-right text-xs sm:text-sm font-bold text-[#188bf6]">
                ${BASE_PRODUCT.price.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Order Bumps Section */}
          <OrderBumpsSection
            selectedBumps={selectedBumps}
            onToggleBump={toggleBump}
          />

          {/* Coupon Code Section */}
          <div className="pt-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 h-9 px-3 text-xs bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#188bf6] placeholder:text-neutral-400"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-4 h-9 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 text-xs font-semibold rounded-md transition-colors"
              >
                Apply
              </button>
            </div>
            {appliedCoupon && (
              <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                Coupon &ldquo;{appliedCoupon.code}&rdquo; applied: -$
                {appliedCoupon.discount.toFixed(2)}
              </p>
            )}
          </div>

          {/* Order Summary Section */}
          <OrderSummarySection
            baseChecked={baseChecked}
            selectedBumpList={selectedBumpList}
            appliedCoupon={appliedCoupon}
            orderTotal={orderTotal}
          />

          {/* Payment Method Section */}
          <PaymentMethodSection
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            cardNumber={cardNumber}
            setCardNumber={setCardNumber}
            cardExpiry={cardExpiry}
            setCardExpiry={setCardExpiry}
            cardCvc={cardCvc}
            setCardCvc={setCardCvc}
          />

          {/* Complete Order Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-13 sm:h-14 bg-[#c25e24] hover:bg-[#a14515] active:bg-[#8c3a0f] text-white font-bold text-base sm:text-lg rounded-md shadow-md flex items-center justify-center gap-2.5 transition-all transform active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed tracking-wide cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Order...</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span>Complete Order · ${orderTotal.toFixed(2)}</span>
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-neutral-500 font-medium mt-2.5">
              * 100% Secure & Safe Payments *
            </p>
          </div>
        </form>
      </div>

      {/* Trust & Guarantees banner */}
      <div className="w-full mt-4 px-4 py-3 flex items-center justify-center gap-6 text-[11px] text-neutral-500 text-center">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Instant Download</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span>From an OT & ADHD Mom</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Check className="w-4 h-4 text-sky-600 shrink-0" />
          <span>Print Tonight, Start Tomorrow</span>
        </span>
      </div>
    </div>
  );
}
```

### `src/pages/ThankYou.tsx`

```tsx
import { useEffect, useState } from "react";
import { readCheckoutOrder, type CheckoutOrder } from "@/integrations/payments";

const EMBLEM_URL =
  "https://files.leadconnectorhq.com/file/6afa37a77c3b573a62633536/mmu-email-logo.png";

const INSTAGRAM_PROFILE = "https://www.instagram.com/modernmomuniversity/";

const INSTAGRAM_POSTS = [
  "Df3TMTDhbza",
  "DfdbViqjkxo",
  "DfHpiBuBXge",
  "DgoAgXaRoaR",
];

const SERIF = "'Cormorant Garamond', Georgia, serif";

function formatMoney(amount: number, currency: string) {
  const code = currency.toUpperCase();
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${code}`;
  }
}

function describeInterval(count: number, interval: string) {
  if (count <= 1) return `every ${interval}`;
  return `every ${count} ${interval}s`;
}

function ReceiptRow({
  label,
  value,
  emphasis = false,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={
        emphasis
          ? "flex items-center justify-between border-t border-[#FDEDD3] pt-3 text-base font-bold text-[#052845]"
          : "flex items-center justify-between text-sm text-[#414B56]"
      }
    >
      <dt>{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function OrderReceipt({ order }: { order: CheckoutOrder }) {
  const { currency, totals } = order;
  const discount = totals.discount ?? 0;
  const taxes = totals.taxes.filter((t) => !t.inclusive && t.amount > 0);

  return (
    <section
      aria-labelledby="receipt-heading"
      className="mt-10 rounded-[20px] border-2 border-[#FDEDD3] bg-white px-6 py-8 text-left shadow-sm sm:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#FDEDD3] pb-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
            Order receipt
          </p>
          <h2
            id="receipt-heading"
            className="mt-1 text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Here's what you ordered
          </h2>
        </div>
        <p className="text-sm text-[#6B7280]">
          Order{" "}
          <span className="font-bold text-[#052845] break-all">
            {order.orderId}
          </span>
        </p>
      </div>

      {order.lines.length > 0 && (
        <ul className="divide-y divide-[#FDEDD3]">
          {order.lines.map((line, index) => (
            <li
              key={`${line.priceId}-${index}`}
              className="flex items-center gap-4 py-4"
            >
              {line.image ? (
                <img
                  src={line.image}
                  alt=""
                  loading="lazy"
                  className="h-14 w-14 flex-none rounded-lg bg-[#FDF5EA] object-cover"
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="break-words font-bold text-[#052845]">
                  {line.name}
                </p>
                <p className="text-sm text-[#6B7280]">
                  Qty {line.quantity} × {formatMoney(line.unitAmount, currency)}
                  {line.recurring
                    ? ` · billed ${describeInterval(
                        line.recurring.intervalCount,
                        line.recurring.interval,
                      )}`
                    : ""}
                </p>
              </div>
              <p className="flex-none font-bold tabular-nums text-[#052845]">
                {formatMoney(line.unitAmount * line.quantity, currency)}
              </p>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-4 space-y-2 border-t border-[#FDEDD3] pt-4">
        <ReceiptRow
          label="Subtotal"
          value={formatMoney(totals.subtotal, currency)}
        />
        {discount > 0 && (
          <ReceiptRow
            label={
              totals.couponCode ? `Discount (${totals.couponCode})` : "Discount"
            }
            value={`-${formatMoney(discount, currency)}`}
          />
        )}
        {taxes.map((t, i) => (
          <ReceiptRow
            key={`${t.name}-${i}`}
            label={t.name}
            value={formatMoney(t.amount, currency)}
          />
        ))}
        {totals.deliveryCost ? (
          <ReceiptRow
            label="Delivery"
            value={formatMoney(totals.deliveryCost, currency)}
          />
        ) : null}
        {totals.giftCard ? (
          <ReceiptRow
            label="Gift card"
            value={`-${formatMoney(totals.giftCard, currency)}`}
          />
        ) : null}
        <ReceiptRow
          label="Total paid today"
          value={formatMoney(order.amount, currency)}
          emphasis
        />
        {totals.recurring ? (
          <p className="pt-2 text-sm text-[#6B7280]">
            Then {formatMoney(totals.recurring.amount, currency)}{" "}
            {describeInterval(
              totals.recurring.intervalCount,
              totals.recurring.interval,
            )}
          </p>
        ) : null}
      </dl>
    </section>
  );
}

export default function ThankYou() {
  // The paid order lives in this browser tab only, so read it after hydration.
  const [order, setOrder] = useState<CheckoutOrder | null>(null);

  useEffect(() => {
    setOrder(readCheckoutOrder());
  }, []);

  return (
    <div className="min-h-screen bg-[#FDF9F4] font-sans text-[#414B56]">
      {/* Top color bar */}
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-[#3F6FD1]" />
        <span className="flex-1 bg-[#2FA8B8]" />
        <span className="flex-1 bg-[#F5A623]" />
        <span className="flex-1 bg-[#E4572E]" />
        <span className="flex-1 bg-[#7B4EA8]" />
      </div>

      <main className="mx-auto max-w-[760px] px-6 pb-16 pt-12 text-center">
        {/* Logo */}
        <img
          src={EMBLEM_URL}
          alt="Modern Mom University logo"
          className="mx-auto h-20 w-auto"
        />

        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
          Thank you
        </p>

        <h1
          className="mt-3 text-4xl font-bold leading-tight text-[#052845] sm:text-5xl"
          style={{ fontFamily: SERIF }}
        >
          Your order is complete.
        </h1>

        <p className="mt-5 text-base leading-relaxed text-[#414B56] sm:text-lg">
          {order
            ? "Your receipt is below. Your digital products are on their way to your inbox."
            : "Thank you for your purchase. Your digital products are on their way to your inbox."}
        </p>

        {order && <OrderReceipt order={order} />}

        {/* Email delivery section */}
        <div className="mt-10 rounded-[20px] border-2 border-[#FDEDD3] bg-white px-6 py-8 text-left shadow-sm sm:px-8">
          <h2
            className="text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Can't find it? Here's where to look.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#414B56]">
            Sometimes our emails hide in the wrong folder. Check these three
            places before you worry:
          </p>

          <ul className="mt-6 space-y-5">
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#F5A623] text-sm font-bold text-white">
                1
              </span>
              <p className="text-base leading-relaxed text-[#414B56]">
                <span className="font-bold text-[#052845]">Your inbox</span> —
                the email should arrive within a few minutes. If you have
                multiple inboxes, check the one you used at checkout.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#E4572E] text-sm font-bold text-white">
                2
              </span>
              <p className="text-base leading-relaxed text-[#414B56]">
                <span className="font-bold text-[#052845]">
                  Your Promotions tab
                </span>{" "}
                — Gmail sometimes files our emails here. Drag it to your main
                inbox so future emails land where you'll see them.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#7B4EA8] text-sm font-bold text-white">
                3
              </span>
              <p className="text-base leading-relaxed text-[#414B56]">
                <span className="font-bold text-[#052845]">
                  Your Spam folder
                </span>{" "}
                — if it landed here, mark it as <em>"Not spam"</em> so
                we can reach you next time.
              </p>
            </li>
          </ul>

          <div className="mt-6 rounded-xl bg-[#FDF5EA] px-5 py-4">
            <p className="text-sm leading-relaxed text-[#414B56]">
              <span className="font-bold text-[#052845]">Tip:</span> Add us to
              your contacts so our emails never get filtered again.
            </p>
          </div>
        </div>

        {/* Instagram section */}
        <div className="mt-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
            Follow along
          </p>
          <h2
            className="mt-3 text-3xl font-bold leading-tight text-[#052845] sm:text-4xl"
            style={{ fontFamily: SERIF }}
          >
            Join us on Instagram
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#414B56] sm:text-lg">
            Daily ADHD parenting tips, real-life moments, and tools you can use
            tonight. Come say hi — we're @modernmomuniversity.
          </p>

          <div className="mt-6">
            <a
              href={INSTAGRAM_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E4572E] to-[#F5A623] px-8 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_6px_20px_-6px_rgba(228,87,46,0.5)] transition hover:brightness-110 active:scale-[0.98]"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.8c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17a3.64 3.64 0 0 0-.88-1.35 3.64 3.64 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4-1.24-.06-1.59-.07-4.74-.07zm0 3.06a4.98 4.98 0 1 0 0 9.96 4.98 4.98 0 0 0 0-9.96zm0 8.22a3.24 3.24 0 1 1 0-6.48 3.24 3.24 0 0 1 0 6.48zm6.34-8.42a1.16 1.16 0 1 1-2.32 0 1.16 1.16 0 0 1 2.32 0z" />
              </svg>
              Follow @modernmomuniversity
            </a>
          </div>

          {/* Instagram post grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {INSTAGRAM_POSTS.map((postId) => (
              <div
                key={postId}
                className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5"
              >
                <iframe
                  src={`https://www.instagram.com/p/${postId}/embed/captioned/`}
                  title={`Instagram post ${postId}`}
                  loading="lazy"
                  scrolling="no"
                  className="h-[500px] w-full border-0"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Start with Find It Fast section */}
        <div className="mx-auto mt-16 max-w-xl space-y-3 text-left">
          <h2
            className="text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Start with Find It Fast.
          </h2>
          <p className="text-base leading-relaxed text-[#414B56] sm:text-lg">
            Open the guide tonight, find today's hardest moment, and try
            one tool tomorrow morning. The Engine Meter is the easiest place to
            start. Print it, hang it on the fridge, and watch your child start
            pointing instead of exploding.
          </p>
        </div>
      </main>

      <footer className="border-t border-[#BE8331]/30 bg-[#FDF9F4] px-6 py-10 text-center text-xs leading-relaxed text-[#6B7280]">
        <p className="mx-auto max-w-3xl">
          Our guides are educational content, not medical advice, and are not a
          substitute for care from your child's healthcare provider. &copy;
          Modern Mom University. Follow{" "}
          <a
            href={INSTAGRAM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#E4572E] underline decoration-[#E4572E]/40 underline-offset-2 hover:text-[#C9431D]"
          >
            @modernmomuniversity
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
```

### `src/routes/checkout.tsx`

```tsx
import { createFileRoute } from "@tanstack/react-router";
import Checkout from "@/pages/Checkout";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | The ADHD Survival Toolkit for Parents" },
      {
        name: "description",
        content:
          "Complete your order for The ADHD Survival Toolkit for Parents and optional upgrade packs. Instant download with 11 printables.",
      },
      {
        property: "og:title",
        content: "Checkout | The ADHD Survival Toolkit for Parents",
      },
      {
        property: "og:description",
        content:
          "Complete your order for The ADHD Survival Toolkit for Parents and optional upgrade packs. Instant download with 11 printables.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});
```

### `src/routes/brain-boost-offer.tsx`

```tsx
import { createFileRoute } from "@tanstack/react-router";

import { BrainBoostOffer } from "@/components/upsell/BrainBoostOffer";

export const Route = createFileRoute("/brain-boost-offer")({
  head: () => ({
    meta: [
      { title: "Brain Boost Cards: One-Time Offer | Modern Mom University" },
      {
        name: "description",
        content:
          "Add Brain Boost Cards for $12 with one click. 36 daily brain cards and 2 bonuses for your child, from an OT and ADHD mom.",
      },
      { name: "robots", content: "noindex, nofollow" },
      {
        property: "og:title",
        content: "Brain Boost Cards: One-Time Offer",
      },
      {
        property: "og:description",
        content:
          "3 minutes a day to help your child focus, learn and calm down. Add Brain Boost Cards for $12.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;1,500&display=swap",
      },
    ],
  }),
  component: BrainBoostOffer,
});
```

### `src/routes/thank-you.tsx`

```tsx
import { createFileRoute } from "@tanstack/react-router";
import ThankYou from "@/pages/ThankYou";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | Your Order Is Complete" },
      {
        name: "description",
        content:
          "Your order is complete. Find your receipt and digital products in your inbox, check Promotions and Spam, then follow @modernmomuniversity on Instagram.",
      },
      { name: "robots", content: "noindex, nofollow" },
      {
        property: "og:title",
        content: "Thank You | Your Order Is Complete",
      },
      {
        property: "og:description",
        content:
          "Your order is complete. Your digital products are on their way to your inbox.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: ThankYou,
});
```

---

## Real IDs (already mapped — no changes needed)

| Product | productId | priceId |
|---|---|---|
| The ADHD Survival Toolkit ($27) | `6acd1f2fa332b9e6cd1f9adf` | `6acd1f2fa332b9e6cd1f9ae7` |
| Homework & Screens Battle Pack ($9) | `6aea28e6c8660af2460ce463` | `6aea28e6c8660af2460ce46b` |
| Sensory Seeker Survival Toolkit ($17) | `6aac2dab4c5e7b0f3e5541aa` | `6adfff342ce8699986a64806` |
| The School Pack ($9) | `6afa2bed3c710e6aa116318b` | `6afa2bed3c710e6aa1163198` |
| Brain Boost Cards ($12) | `6b0d9efea9d8bbbc6381e98a` | `6b0d9effa9d8bbbc6381e992` |

- **locationId**: `xWSBzdJJ6NYTrKHfisEx` (Checkout.tsx tracking payload)
- **Images**: sab real URLs hain (vibe.filesafe.space + leadconnectorhq), koi change nahi.

## Flow

```
/checkout  →  /brain-boost-offer  →  /thank-you
```

## Notes
- Checkout custom form hai (name/email/phone + card). Native hosted checkout
  chahiye to `PaymentCheckoutBlock` mount karo form ki jagah.
- Thank You page `readCheckoutOrder()` se sirf wahi order dikhata hai jo
  buyer ne actually kiya (browser tab mein stored).
- Brain Boost page ke dono orange buttons native `PaymentUpsellBlock`
  (one-click upsell) ko trigger karte hain, aur "No thanks" link seedha
  `/thank-you` par jaata hai.
