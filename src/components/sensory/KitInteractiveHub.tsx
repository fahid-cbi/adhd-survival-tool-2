import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const MMU_DEMO_CSS = `
.mmd{background:#F6F0E6;color:#052845;font-family:Montserrat,ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;min-height:560px;border-radius:26px;overflow:hidden;text-align:left;line-height:1.35}
.mmd *{box-sizing:border-box}
.mmd p,.mmd h3,.mmd h4{margin:0}
.mmd button{font-family:inherit;color:inherit;cursor:pointer;margin:0}
.mmd-body{padding:10px 10px 12px;display:flex;flex-direction:column;gap:9px;flex:1}
.mmd-bar{display:flex;height:7px;border-radius:99px;overflow:hidden;flex:none}
.mmd-bar i{flex:1}
.mmd-head{background:#FFFDF9;border-radius:18px;padding:10px 12px;box-shadow:0 6px 16px rgba(5,40,69,.08)}
.mmd-brand{font-size:8.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.mmd-serif{font-family:"Cormorant Garamond",Georgia,serif;font-weight:700;color:#052845}
.mmd-title{font-size:25px;line-height:1;margin-top:3px !important}
.mmd-pills{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}
.mmd-pill{background:#fff;border:1px solid rgba(5,40,69,.12);border-radius:99px;padding:2px 7px;font-size:8.5px;font-weight:600}
.mmd-h{font-size:22px;line-height:1.02}
.mmd-sub{font-size:10px;margin-top:3px !important;opacity:.9}
.mmd-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mmd-card{background:#fff;border:2px solid #F39A1E;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;padding:0;text-align:left;width:100%}
.mmd-top{padding:8px 9px 6px;display:flex;flex-direction:column;gap:5px;flex:1;width:100%}
.mmd-row{display:flex;justify-content:space-between;align-items:center;gap:4px;font-size:12px;font-weight:700;line-height:1.15}
.mmd-ico{width:20px;height:20px;border-radius:99px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;flex:none}
.mmd-art{width:52px;height:52px;border-radius:99px;background:#fff;box-shadow:0 4px 10px rgba(5,40,69,.12);display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none}
.mmd-art img{width:44px;height:44px;object-fit:contain;display:block}
.mmd-foot{display:block;width:100%;padding:6px 9px;font-size:10px;font-weight:700;line-height:1.3;color:#052845}
.mmd-back{align-self:flex-start;background:#fff;border:1px solid rgba(5,40,69,.12);border-radius:99px;padding:5px 11px;font-size:10px;font-weight:600}
.mmd-game{display:flex;align-items:center;gap:10px;padding:4px 0}
.mmd-game img{width:64px;height:64px;object-fit:contain;flex:none}
.mmd-gname{font-size:21px;line-height:1}
.mmd-btn{display:block;width:100%;background:#052845;color:#fff !important;border:0;border-radius:12px;padding:9px 10px;font-size:11px;font-weight:600;text-align:center}
.mmd-soft{background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 6px 16px rgba(5,40,69,.07)}
.mmd-k{font-size:8.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.mmd-lock{background:#fff;border:1.5px dashed rgba(5,40,69,.3);border-radius:14px;padding:8px 10px;font-size:10px;font-weight:600;text-align:center;line-height:1.4}
.mmd-nav{display:flex;gap:3px;background:#FFFDF9;padding:6px 6px 8px;margin-top:auto}
.mmd-tab{flex:1;border:0;background:transparent;border-radius:11px;padding:6px 0;font-size:8.5px;font-weight:600;text-align:center;line-height:1.1}
.mmd-tab b{display:block;font-size:11px;margin-bottom:2px;font-weight:700}
.mmd-tab.on{background:#052845;color:#fff}
.mmd-nums{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.mmd-num{background:#fff;border:2px solid;border-radius:14px;height:42px;font-family:"Cormorant Garamond",Georgia,serif !important;font-weight:700;font-size:22px;padding:0}
.mmd-txt{font-size:10.5px;line-height:1.4}
.mmd-note{background:#052845;color:#fff;border-radius:14px;padding:9px 10px;font-size:9.5px;font-weight:600;text-align:center}
`;

const MMU_COLORS = [
  { c: "#F39A1E", t: "#FEF6E6", s: "#9A5804" },
  { c: "#E4572E", t: "#FDEEE9", s: "#B83A17" },
  { c: "#2FA8B8", t: "#EAF7F9", s: "#147582" },
  { c: "#844DA4", t: "#F4EEF8", s: "#633282" },
  { c: "#3F6FD1", t: "#EEF4FD", s: "#052845" },
];

function MmuBar() {
  return (
    <div className="mmd-bar" aria-hidden="true">
      {["#3F6FD1", "#2FA8B8", "#F39A1E", "#E4572E", "#844DA4"].map((c) => (
        <i key={c} style={{ background: c }} />
      ))}
    </div>
  );
}

function MmuNav({
  tabs,
  active,
  onPick,
}: {
  tabs: [string, string][];
  active: number;
  onPick: (i: number) => void;
}) {
  return (
    <div className="mmd-nav" role="group" aria-label="Hub preview tabs">
      {tabs.map(([icon, label], i) => (
        <button
          key={label}
          type="button"
          className={i === active ? "mmd-tab on" : "mmd-tab"}
          aria-pressed={i === active}
          onClick={() => onPick(i)}
        >
          <b aria-hidden="true">{icon}</b>
          {label}
        </button>
      ))}
    </div>
  );
}

const A_IMG = "https://adhd-interactive-hub.apps.grok.bot/assets/cutouts/";

const A_LEVELS = [
  {
    n: 1,
    name: "Fine",
    feel: "Calm. Ready. Easy to be around.",
    youDo: "Notice it out loud. This is when you practice.",
    youSay: "You're a 1. Your body feels calm right now.",
    moves: [] as string[],
    c: "#1A9AB4",
    t: "#EAF7F9",
    s: "#147582",
  },
  {
    n: 2,
    name: "Bugged",
    feel: "Something is bothering me a little.",
    youDo: "Point to the thermometer. Let them name it.",
    youSay:
      "What number are you? Then: Butterfly Wing Taps or Birthday Candle Countdown?",
    moves: [
      "Butterfly Wing Taps: Cross arms and tap shoulders slowly 10 times",
      "Birthday Candle Countdown: Blow out 5 pretend candles nice and slow",
    ],
    c: "#7DB446",
    t: "#F1F8E8",
    s: "#3F6B1C",
  },
  {
    n: 3,
    name: "Frustrated",
    feel: "Grumbly. Hard to listen. Want to quit.",
    youDo: "Point to the Calm-Down Menu. Offer two choices.",
    youSay: "Want to take a walk or do a Cool Water Splash?",
    moves: ["Cool Water Splash: Splash cool water on my face 5 times"],
    c: "#F2A02E",
    t: "#FEF6E6",
    s: "#9A5804",
  },
  {
    n: 4,
    name: "Really mad",
    feel: "Fists tight. Face hot. Voice loud.",
    youDo: "Fewer words. Move with them.",
    youSay: "Thunder Drum or Stomp the Bugs?",
    moves: [
      "Thunder Drum Countdown: Tap knees loud to soft from 10 down to 1",
      "Stomp the Bugs: Stomp both feet hard 15 times",
    ],
    c: "#EE6A32",
    t: "#FDEEE9",
    s: "#B83A17",
  },
  {
    n: 5,
    name: "Exploding",
    feel: "Yelling, throwing, hitting. I can't think.",
    youDo:
      "Keep everyone safe. Stay close and calm. No teaching, no questions.",
    youSay: "You're safe. I'm right here.",
    moves: [] as string[],
    c: "#D62F2F",
    t: "#FDECEC",
    s: "#9B1C1C",
  },
];

const A_MOMENTS = [
  { label: "Bouncing off the walls", img: "06-bear-crawl-jalen.png" },
  { label: "Frozen or stuck", img: "01-alphabet-rocket-jumps-jalen.png" },
];

const A_LOCKED = [
  "",
  "Brain Boost & Calm: pick a game, each with its exact dosage.",
  "Your morning and bedtime routines, step by step.",
  "The 30-day chart: half credit, full credit, a star, and the Day 30 certificate.",
  "My Engine Meter, My Body Clues, Hard Moments, Before I React, and the Transition timer.",
];

function AdhdDemo() {
  const [tab, setTab] = useState(0);
  const [level, setLevel] = useState(4);
  const L = A_LEVELS[level - 1];

  return (
    <div className="mmd" style={{ background: "#FDF9F4" }}>
      <div className="mmd-body">
        <MmuBar />
        <div className="mmd-head">
          <p className="mmd-brand">Modern Mom University</p>
          <p className="mmd-serif mmd-title">
            <span style={{ color: "#E4572E" }}>A</span>DHD{" "}
            <span style={{ color: "#F39A1E" }}>S</span>urvival{" "}
            <span style={{ color: "#2FA8B8" }}>I</span>nteractive{" "}
            <span style={{ color: "#3F6FD1" }}>H</span>ub
          </p>
          <div className="mmd-pills">
            <span className="mmd-pill">
              Ages 4 to 10 · No Diagnosis Required
            </span>
            <span
              className="mmd-pill"
              style={{ background: "#EEF4FD", border: 0 }}
            >
              Lindsey Thomas, OTR/L
            </span>
          </div>
        </div>

        {tab !== 0 ? (
          <>
            <div
              className="mmd-card"
              style={{ borderColor: MMU_COLORS[tab].c }}
            >
              <div className="mmd-top" style={{ padding: "12px" }}>
                <p className="mmd-k">Inside your Hub</p>
                <p className="mmd-serif mmd-h">
                  {
                    [
                      "",
                      "Brain Boost & Calm",
                      "Routines",
                      "30-Day Rhythm",
                      "Toolkit tools",
                    ][tab]
                  }
                </p>
                <p className="mmd-txt">{A_LOCKED[tab]}</p>
              </div>
              <span
                className="mmd-foot"
                style={{ background: MMU_COLORS[tab].t }}
              >
                🔒 Unlocks with your toolkit
              </span>
            </div>
            <button
              type="button"
              className="mmd-back"
              onClick={() => setTab(0)}
            >
              Back to the preview
            </button>
          </>
        ) : (
          <>
            <div className="mmd-soft">
              <p className="mmd-serif mmd-h">My Feelings Thermometer</p>
              <p className="mmd-sub">
                How big is my feeling? Point to the number.
              </p>
            </div>
            <div className="mmd-nums">
              {A_LEVELS.map((x) => (
                <button
                  key={x.n}
                  type="button"
                  className="mmd-num"
                  aria-pressed={x.n === level}
                  aria-label={`Feeling number ${x.n}`}
                  onClick={() => setLevel(x.n)}
                  style={{
                    borderColor: x.c,
                    color: x.s,
                    background: x.n === level ? x.t : "#fff",
                  }}
                >
                  {x.n}
                </button>
              ))}
            </div>
            <div className="mmd-card" style={{ borderColor: L.c }}>
              <div className="mmd-top" style={{ padding: "10px 11px" }}>
                <p className="mmd-k" style={{ color: L.s }}>
                  {L.n} · {L.name}
                </p>
                <p className="mmd-txt">{L.feel}</p>
                <p className="mmd-txt" style={{ fontWeight: 700 }}>
                  You do: {L.youDo}
                </p>
                <p className="mmd-txt" style={{ fontWeight: 700 }}>
                  You say: {L.youSay}
                </p>
              </div>
              <span className="mmd-foot" style={{ background: L.t }}>
                {L.moves.length
                  ? L.moves.map((mv) => (
                      <span key={mv} style={{ display: "block" }}>
                        {mv}
                      </span>
                    ))
                  : "Clue. Count. Calm."}
              </span>
            </div>
            <p className="mmd-serif mmd-h" style={{ fontSize: 18 }}>
              What's happening right now?
            </p>
            <div className="mmd-grid">
              {A_MOMENTS.slice(0, 2).map((x, i) => (
                <div
                  key={x.label}
                  className="mmd-card"
                  style={{ borderColor: MMU_COLORS[i].c }}
                >
                  <span className="mmd-top" style={{ alignItems: "center" }}>
                    <span className="mmd-art" style={{ width: 44, height: 44 }}>
                      <img
                        src={A_IMG + x.img}
                        alt=""
                        width={38}
                        height={38}
                        loading="lazy"
                        style={{ width: 38, height: 38 }}
                      />
                    </span>
                  </span>
                  <span
                    className="mmd-foot mmd-serif"
                    style={{
                      background: MMU_COLORS[i].t,
                      color: MMU_COLORS[i].s,
                      textAlign: "center",
                      fontSize: 13,
                    }}
                  >
                    {x.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mmd-lock">
              🔒 These moments, the Calm-Down Menu, and the rejection scripts
              unlock inside your Hub.
            </p>
          </>
        )}
      </div>
      <MmuNav
        tabs={[
          ["✧", "SOS"],
          ["☺", "Kids"],
          ["☰", "Routines"],
          ["▥", "30 Days"],
          ["•••", "More"],
        ]}
        active={tab}
        onPick={setTab}
      />
    </div>
  );
}

const MMU_WAYS_CSS = `
.mmw{background:#FFF8EE;padding:56px 24px;color:#052845;font-family:Poppins,system-ui,sans-serif}
.mmw-in{max-width:42rem;margin:0 auto}
.mmw-h{font-family:"Krona One",Poppins,sans-serif;font-weight:400;font-size:24px;line-height:1.2;text-align:center;color:#052845;margin:0}
.mmw-p{text-align:center;font-weight:800;font-size:16px;line-height:1.5;margin:12px auto 0;max-width:30rem;color:#052845}
.mmw-g{display:grid;gap:18px;margin-top:28px}
@media(min-width:640px){.mmw-g{grid-template-columns:1fr 1fr}}
.mmw-c{background:#fff;border:2px solid;border-radius:22px;overflow:hidden;display:flex;flex-direction:column}
.mmw-t{padding:20px 20px 18px;flex:1}
.mmw-i{width:44px;height:44px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:22px}
.mmw-n{font-family:"Krona One",Poppins,sans-serif;font-weight:400;font-size:17px;line-height:1.3;margin:12px 0 0;color:#052845}
.mmw-d{font-size:16px;line-height:1.6;margin:10px 0 0;color:#052845}
.mmw-f{padding:10px 20px;font-weight:800;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#052845}
.mmi{background:#fff;border:2px solid #052845;border-radius:20px;padding:18px 16px}
.mmi-h{font-family:"Krona One",Poppins,sans-serif;font-weight:400;font-size:16px;color:#052845;margin:0 0 14px}
.mmi ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.mmi li{display:flex;gap:10px;align-items:flex-start;font-family:Poppins,system-ui,sans-serif;font-size:14.5px;line-height:1.45;color:#052845}
.mmi li i{flex:none;width:20px;height:20px;border-radius:99px;display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-size:11px;font-weight:800;margin-top:1px}
`;

function MmuInside({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div className="mmi">
      <h3 className="mmi-h">{title}</h3>
      <ul>
        {items.map(([lead, rest], i) => (
          <li key={lead}>
            <i aria-hidden="true" style={{ background: MMU_COLORS[i % 5].c }}>
              ✓
            </i>
            <span>
              <strong style={{ fontWeight: 800 }}>{lead}</strong>
              {rest}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MmuTwoWays({ print, tap }: { print: string; tap: string }) {
  return (
    <section className="mmw" aria-labelledby="two-ways-title">
      <div className="mmw-in">
        <h2 id="two-ways-title" className="mmw-h">
          Two ways to use it
        </h2>
        <p className="mmw-p">
          Print it for the fridge. Tap it in the hard moment.
        </p>
        <div className="mmw-g">
          <div className="mmw-c" style={{ borderColor: "#F39A1E" }}>
            <div className="mmw-t">
              <span
                className="mmw-i"
                aria-hidden="true"
                style={{ background: "#FEF6E6" }}
              >
                🖨️
              </span>
              <h3 className="mmw-n">Print it for the fridge</h3>
              <p className="mmw-d">{print}</p>
            </div>
            <div className="mmw-f" style={{ background: "#FEF6E6" }}>
              Print it
            </div>
          </div>
          <div className="mmw-c" style={{ borderColor: "#2FA8B8" }}>
            <div className="mmw-t">
              <span
                className="mmw-i"
                aria-hidden="true"
                style={{ background: "#EAF7F9" }}
              >
                📱
              </span>
              <h3 className="mmw-n">Tap it in the hard moment</h3>
              <p className="mmw-d">{tap}</p>
            </div>
            <div className="mmw-f" style={{ background: "#EAF7F9" }}>
              Tap it
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const INSIDE: [string, string][] = [
  ["Where Do I Start?", " checklist"],
  ["Engine Meter", ""],
  ["Feelings Thermometer,", " 1 to 5, with what to do at each number"],
  ["Body Clues", ""],
  ["All 15 Calm-Down Menu moves", " with their dosages"],
  ["Morning and bedtime routines", ""],
  ["Rejection scripts", ""],
  ["Hard-moment cards", ""],
  ["Before I React,", " for the moment you're about to lose it"],
  ["A transition timer", " kids can see"],
  ["My Big Feelings Plan", ""],
  ["Start Tonight", ""],
  ["30-day chart", " and the Day 30 certificate"],
];

/* Where the phone demo lives. On phones it is portalled into the hero slot,
   on tablet and desktop into the Hub section slot. One single instance. */
export const HUB_DEMO_SLOT_MOBILE = "hub-demo-slot-mobile";
export const HUB_DEMO_SLOT_DESKTOP = "hub-demo-slot-desktop";
export const HUB_DEMO_ANCHOR = "interactive-hub-demo";
const HUB_MOBILE_QUERY = "(max-width: 639px)";

/* The phone preview plus its "Try it" caption. Rendered once and moved
   between slots, so there is never a second copy on the page. */
function HubPhoneStage() {
  return (
    <div id={HUB_DEMO_ANCHOR}>
      <div className="hub-phone-stage">
        {/* Colorful halo behind the frame, plus accents above and below
            the phone (beside it on wider screens). Nothing sits over the
            screen. */}
        <span aria-hidden="true" className="hub-halo" />
        <span aria-hidden="true" className="hub-accent hub-accent--tl">
          ✦
        </span>
        <span aria-hidden="true" className="hub-accent hub-accent--tr">
          ✦
        </span>
        <span aria-hidden="true" className="hub-accent hub-accent--bl">
          ✦
        </span>
        <span aria-hidden="true" className="hub-accent hub-accent--br">
          ✦
        </span>
        <span aria-hidden="true" className="hub-accent hub-accent--side-l">
          ✦
        </span>
        <span aria-hidden="true" className="hub-accent hub-accent--side-r">
          ✦
        </span>
        <span
          aria-hidden="true"
          className="hub-confetti-dot hub-confetti-dot--1"
        />
        <span
          aria-hidden="true"
          className="hub-confetti-dot hub-confetti-dot--2"
        />
        <span
          aria-hidden="true"
          className="hub-confetti-dot hub-confetti-dot--3"
        />
        <span
          aria-hidden="true"
          className="hub-confetti-dot hub-confetti-dot--4"
        />
        <span
          aria-hidden="true"
          className="hub-confetti-dot hub-confetti-dot--5"
        />
        <span
          aria-hidden="true"
          className="hub-confetti-dot hub-confetti-dot--6"
        />
        <div className="hub-phone">
          <AdhdDemo />
        </div>
      </div>
      <p className="text-center font-poppins text-[13px] font-extrabold text-rdt-navy">
        Try it: tap a number in the phone.
      </p>
    </div>
  );
}

/* Mounts the demo into whichever slot matches the viewport. Renders nothing on
   the server and on the first client render, so server HTML and the first
   client render always match (no hydration mismatch). */
export function HubPhoneDemo() {
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(HUB_MOBILE_QUERY);
    const sync = () => {
      setSlot(
        document.getElementById(
          mq.matches ? HUB_DEMO_SLOT_MOBILE : HUB_DEMO_SLOT_DESKTOP,
        ),
      );
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!slot) return null;
  return createPortal(<HubPhoneStage />, slot);
}

/* Interactive Hub section with a tappable mini preview styled like the live
   ADHD Survival Interactive Hub. */
export function KitInteractiveHub() {
  return (
    <>
      <section
        id="interactive-hub"
        className="hub-section relative overflow-hidden px-6 py-[72px]"
      >
        {/* Playful accents around the section, never over the copy. */}
        <span aria-hidden="true" className="hub-spark hub-spark--tl">
          ✦
        </span>
        <span aria-hidden="true" className="hub-spark hub-spark--tr">
          ✦
        </span>
        <span aria-hidden="true" className="hub-spark hub-spark--bl">
          ✦
        </span>
        <span aria-hidden="true" className="hub-spark hub-spark--br">
          ✦
        </span>

        <div className="mx-auto max-w-2xl">
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Montserrat:wght@400;600;700&display=swap"
          />
          <style>{MMU_DEMO_CSS + MMU_WAYS_CSS}</style>
          <div className="flex justify-center">
            <span className="hub-eyebrow">THE INTERACTIVE HUB</span>
          </div>

          <h2 className="mt-5 text-center font-krona text-[22px] leading-[1.18] text-rdt-navy sm:text-[28px]">
            Your child just heard &ldquo;no&rdquo; and it&rsquo;s going from 0
            to 100.
          </h2>

          <div className="mx-auto mt-4 max-w-lg space-y-3 font-poppins text-[16px] leading-[1.6] text-rdt-ink sm:text-[17px]">
            <p>
              You don&rsquo;t have time to flip through a book. And talking more
              usually makes it bigger.
            </p>
            <p>
              Open the Hub and tap the Feelings Thermometer. Your child points
              to their number, and the Hub shows what helps at that number, from
              1 to 5. At a 4, that means Thunder Drum or Stomp the Bugs, just
              like your toolkit says. At a 5, it reminds you to stay close and
              say, &ldquo;You&rsquo;re safe. I&rsquo;m right here.&rdquo;
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:gap-10 md:grid-cols-2 md:items-start">
            <div className="hub-demo-col">
              {/* 640px and wider: the single phone demo (and its caption) is
                portalled in here. On phones this column is hidden, because the
                demo moves up into the hero. */}
              <div
                id={HUB_DEMO_SLOT_DESKTOP}
                className="hub-demo-slot-desktop"
              />
              <HubPhoneDemo />
            </div>

            <MmuInside title="Inside the Hub" items={INSIDE} />
          </div>

          <div className="mx-auto mt-8 max-w-lg space-y-3 font-poppins text-[16px] leading-[1.6] text-rdt-ink sm:text-[17px]">
            <p>
              If your child says &ldquo;You hate me,&rdquo; the rejection
              scripts are one tap away, so you&rsquo;re not stuck trying to find
              the words.
            </p>
            <p>
              On calm days, the Hub helps you get ahead of it. The Where Do I
              Start? checklist shows you which tool fits your child best. The
              morning and bedtime routines are there to tap through, and the
              transition timer gives your child a countdown they can see.
            </p>
            <p className="font-extrabold text-rdt-navy">
              The Hub is an app right on your phone, no download needed. Save it
              to your home screen and it&rsquo;s there when you need it.
            </p>
          </div>

          <p className="mt-6 text-center font-poppins text-[14px] font-extrabold leading-[1.55] text-rdt-deep sm:text-[15px]">
            All included for the same price. No subscription and no extra fee.
          </p>
        </div>
      </section>
      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <MmuTwoWays
        print="Hang the 4 posters at your child's eye level: My Body Clues, My Feelings Thermometer, My Engine Meter, and My Calm-Down Menu. Practice on calm days. Your child learns to point to a number or a clue, then pick a way to calm down."
        tap="The meltdown happens in the car, at grandma's, or in the middle of the store. Open the Hub and pull up the Feelings Thermometer, the Calm-Down Menu, or the exact words to say, right there on your phone."
      />
      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
    </>
  );
}
