import { Link } from "@tanstack/react-router";

import { PaymentUpsellBlock } from "@/integrations/payments";

const BRAIN_BOOST_PRODUCT_ID = "6b0d9efea9d8bbbc6381e98a";
const BRAIN_BOOST_PRICE_ID = "6b0d9effa9d8bbbc6381e992";
const EMBLEM_URL =
  "https://vibe.filesafe.space/1791786433923042602/attachments/1be7a80e-4709-4056-b2ad-21f7dc5a7698.jpg";

const OFFER_CSS = `
.bbo{--cream:#FDF9F4;--navy:#052845;--slate:#414B56;--gold:#8E5F21;--goldline:#BE8331;--btn:#E4572E;--btn-dark:#C9431D;--wake:#F5A623;--wake-t:#FDEDD3;--calm:#2FA8B8;--calm-t:#DAF0F3;background:var(--cream);color:var(--slate);font-family:Montserrat,Helvetica,Arial,sans-serif;font-weight:500;font-size:18px;line-height:1.55;text-align:center;-webkit-font-smoothing:antialiased;min-height:100vh}
.bbo *{box-sizing:border-box}
.bbo .rainbow{display:flex;height:8px}
.bbo .rainbow span{flex:1}
.bbo .c1{background:#3F6FD1}.bbo .c2{background:#2FA8B8}.bbo .c3{background:#F5A623}.bbo .c4{background:#E4572E}.bbo .c5{background:#7B4EA8}
.bbo .wrap{max-width:620px;margin:0 auto;padding:22px 22px 40px}
.bbo .processing{position:sticky;top:0;z-index:20;height:56px;border:3px solid var(--btn);border-radius:10px;background:#ffffff;overflow:hidden;margin:6px 0 30px}
.bbo .processing .fill{position:absolute;inset:0 auto 0 0;width:0;background:repeating-linear-gradient(-45deg,var(--btn) 0 18px,#EB7552 18px 36px);background-size:51px 51px;animation:bbo-fill 2.2s ease-out forwards,bbo-stripes 1s linear infinite}
.bbo .processing .label{position:absolute;top:0;bottom:0;left:0;width:72%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:17px;letter-spacing:.04em;color:#ffffff;text-shadow:0 1px 2px rgba(5,40,69,.35)}
@keyframes bbo-fill{to{width:72%}}
@keyframes bbo-stripes{to{background-position:51px 0}}
@media (prefers-reduced-motion:reduce){.bbo .processing .fill{animation:none;width:72%}}
.bbo .eyebrow{font-weight:800;font-size:12px;letter-spacing:.28em;color:var(--gold);margin:0 0 10px;text-transform:uppercase}
.bbo h1,.bbo h2,.bbo h3{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;color:var(--navy);line-height:1.08;margin:0}
.bbo h1{font-size:44px}
.bbo h2{font-size:34px;margin-bottom:14px}
.bbo h3{font-size:30px;margin:0 0 16px}
.bbo p{margin:0 0 16px}
.bbo b,.bbo strong{color:var(--navy);font-weight:700}
.bbo .hold{font-weight:800;font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:var(--btn);margin:0 0 12px}
.bbo .lead{font-size:21px;color:var(--navy);font-weight:600;margin:16px 0 0}
.bbo .lead em{font-style:italic}
.bbo .hl-orange{color:var(--btn)}
.bbo .made{display:flex;align-items:center;justify-content:center;gap:12px;margin:28px 0 0;font-size:15px;font-weight:600;color:var(--navy)}
.bbo .made img{width:44px;height:44px;border-radius:50%;background:#ffffff;object-fit:cover}
.bbo .only{border:2px dashed var(--btn);border-radius:18px;padding:24px 20px;margin:36px 0 0;background:#ffffff}
.bbo .only .eyebrow{color:var(--btn);margin-bottom:8px}
.bbo .only h3{font-size:32px;line-height:1.1;margin:0 0 12px}
.bbo .only p{margin:0 0 8px;font-size:17px}
.bbo .value{margin:34px 0 0}
.bbo .value-big{font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:34px;line-height:1.1;color:var(--navy);margin:0 0 10px}
.bbo .price{font-weight:800;font-size:24px;color:var(--navy);margin:26px 0 0}
.bbo .price .amt{color:var(--btn)}
.bbo .oneclick{font-size:14px;color:var(--slate);margin:6px 0 0}
.bbo .cta{margin:30px 0 8px}
.bbo .nothanks{display:inline-block;margin-top:18px;font-size:15px;color:#8A939C;text-decoration:underline;text-underline-offset:3px}
.bbo .fine{font-size:12.5px;color:#6B7280;line-height:1.5;margin:34px 0 0}
@media (max-width:420px){
  .bbo{font-size:17px}
  .bbo h1{font-size:38px}
  .bbo h2{font-size:30px}
  .bbo .value-big{font-size:30px}
  .bbo .lead{font-size:19px}
}
`;

export function BrainBoostOffer() {
  return (
    <div className="bbo">
      <style>{OFFER_CSS}</style>

      <div className="rainbow" aria-hidden="true">
        <span className="c1" />
        <span className="c2" />
        <span className="c3" />
        <span className="c4" />
        <span className="c5" />
      </div>

      <main className="wrap">
        <div className="processing" role="status" aria-label="Order processing">
          <div className="fill" />
          <div className="label">Order Processing...</div>
        </div>

        <p className="hold">Hold on! Your order isn&apos;t finished yet.</p>
        <h1>3 minutes a day to help your child focus, learn and calm down.</h1>
        <p className="lead">
          You just got the toolkit that shows you <em>why</em>.
          <br />
          Brain Boost Cards are the{" "}
          <strong className="hl-orange">daily practice</strong> that trains
          their brain to do it.
        </p>

        <div className="made">
          <img src={EMBLEM_URL} alt="Modern Mom University" />
          <span>
            Made by an occupational therapist
            <br />
            and mom of two boys with ADHD
          </span>
        </div>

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

        <div className="cta">
          <PaymentUpsellBlock
            productId={BRAIN_BOOST_PRODUCT_ID}
            priceId={BRAIN_BOOST_PRICE_ID}
            nextPath="/thank-you"
          />
        </div>

        <Link to="/thank-you" className="nothanks">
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
