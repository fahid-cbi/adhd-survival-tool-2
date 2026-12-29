import { useCallback, useEffect, useRef, useState } from "react";

/**
 * "Interactive Hub" mini demo for the landing page.
 *
 * A compact 320px phone frame that shows a tiny, honest slice of the mobile web
 * app that ships with the toolkit: one sample game with a 3 second demo, and a
 * picture morning routine the visitor can check off. Everything is client
 * interactive only after a tap, so the server HTML and the first client render
 * are identical (no hydration mismatch).
 *
 * All motion is CSS and is switched off under prefers-reduced-motion.
 */

const THUNDER_CHAR =
  "https://adhd-interactive-hub.apps.grok.bot/assets/cutouts/02-thunder-drum-max.png";

const MORNING_STEPS = [
  {
    id: "wake",
    label: "Wake Up and Stretch",
    src: "https://adhd-interactive-hub.apps.grok.bot/assets/routines/morning-1-wake-up-and-stretch.png",
  },
  {
    id: "dressed",
    label: "Get Dressed",
    src: "https://adhd-interactive-hub.apps.grok.bot/assets/routines/morning-2-get-dressed.png",
  },
  {
    id: "breakfast",
    label: "Eat Breakfast",
    src: "https://adhd-interactive-hub.apps.grok.bot/assets/routines/morning-3-eat-breakfast.png",
  },
] as const;

const LOCKED_GAMES = ["Rocket Star Jumps", "Crab Walk Race", "+28 more"];

const BULLETS = [
  {
    lead: "Kids Mode Timers with Sound:",
    rest: "countdowns, chimes, and character animations kids love following.",
  },
  {
    lead: "Picture Morning and Bedtime Routines:",
    rest: "tap to check off each step, no nagging.",
  },
  {
    lead: "My Big Feelings Plan + 1-Tap Parent Scripts:",
    rest: "know exactly what to say in the hard moment.",
  },
  {
    lead: "All Printable PDFs in One Tap:",
    rest: "your 56 page Workbook, 11\u00d714 Wall Posters, and print-at-home sheets inside the Printables tab.",
  },
];

/** Deterministic confetti layout (no Math.random, so SSR and client agree). */
const CONFETTI = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 6.4 + 4) % 96}%`,
  delay: `${(i % 8) * 0.11}s`,
  color: [
    "hub-c-coral",
    "hub-c-gold",
    "hub-c-teal",
    "hub-c-purple",
    "hub-c-sky",
  ][i % 5],
}));

function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="9"
      height="9"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect x="4" y="10" width="16" height="11" rx="2.5" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="10"
      height="10"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 13l4.5 4.5L19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KitInteractiveHub() {
  const [tab, setTab] = useState<"kids" | "morning">("kids");
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(3);
  const [done, setDone] = useState(false);
  const [runId, setRunId] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const timers = useRef<number[]>([]);
  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const startDemo = useCallback(() => {
    clearTimers();
    setDone(false);
    setRunning(true);
    setCount(3);
    setRunId((id) => id + 1);
    timers.current.push(window.setTimeout(() => setCount(2), 1000));
    timers.current.push(window.setTimeout(() => setCount(1), 2000));
    timers.current.push(
      window.setTimeout(() => {
        setRunning(false);
        setDone(true);
      }, 3000),
    );
  }, [clearTimers]);

  const toggleStep = useCallback((id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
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
        <div className="flex justify-center">
          <span className="hub-eyebrow">
            NEW FOR 2027 · INCLUDED FREE WITH YOUR TOOLKIT
          </span>
        </div>

        <h2 className="mt-5 text-center font-krona text-[22px] leading-[1.18] text-rdt-navy sm:text-[28px]">
          The ADHD Survival Interactive Hub (Right on Your Phone)
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-center font-poppins text-[16px] leading-[1.6] text-rdt-ink sm:text-[17px]">
          Everything in the toolkit now comes with your own mobile web app at no
          extra cost. Save it to your phone home screen for the hard moments.
        </p>

        <div className="mt-10 grid gap-8 sm:gap-10 md:grid-cols-2 md:items-center">
          {/* ---------- PHONE ---------- */}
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
              <div className="hub-screen">
                <div className="hub-rainbow" aria-hidden="true">
                  <i className="hub-c-coral" />
                  <i className="hub-c-gold" />
                  <i className="hub-c-teal" />
                  <i className="hub-c-purple" />
                  <i className="hub-c-sky" />
                </div>

                <div className="hub-head">
                  <span className="hub-title">ADHD Survival Hub</span>
                  <span className="hub-preview">Interactive Preview</span>
                </div>

                <div
                  className="hub-tabs"
                  role="tablist"
                  aria-label="Interactive Hub preview"
                >
                  <button
                    type="button"
                    role="tab"
                    id="hub-tab-kids"
                    aria-selected={tab === "kids"}
                    aria-controls="hub-panel-kids"
                    tabIndex={tab === "kids" ? 0 : -1}
                    onClick={() => setTab("kids")}
                    className={`hub-tab${tab === "kids" ? " is-active" : ""}`}
                  >
                    Kids Mode
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="hub-tab-morning"
                    aria-selected={tab === "morning"}
                    aria-controls="hub-panel-morning"
                    tabIndex={tab === "morning" ? 0 : -1}
                    onClick={() => setTab("morning")}
                    className={`hub-tab${tab === "morning" ? " is-active" : ""}`}
                  >
                    Morning Routine
                  </button>
                </div>

                {tab === "kids" ? (
                  <div
                    className="hub-panel"
                    role="tabpanel"
                    id="hub-panel-kids"
                    aria-labelledby="hub-tab-kids"
                  >
                    <div className="hub-glow">
                      <img
                        src={THUNDER_CHAR}
                        alt="Thunder Drum Countdown game character"
                        width={136}
                        height={136}
                        loading="lazy"
                        decoding="async"
                        className={`hub-char${running ? " is-bouncing" : ""}`}
                      />
                    </div>

                    <p className="hub-game">Thunder Drum Countdown</p>
                    <p className="hub-caption">
                      Tap knees loud to soft from 10 down to 1.
                    </p>

                    <div className="hub-demo">
                      <span
                        key={runId}
                        className={`hub-ring${running ? " is-running" : ""}`}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 40 40" width="38" height="38">
                          <circle
                            className="hub-ring__track"
                            cx="20"
                            cy="20"
                            r="15"
                            fill="none"
                            strokeWidth="4"
                          />
                          <circle
                            className="hub-ring__bar"
                            cx="20"
                            cy="20"
                            r="15"
                            fill="none"
                            strokeWidth="4"
                            strokeLinecap="round"
                            transform="rotate(-90 20 20)"
                          />
                        </svg>
                        <span className="hub-ring__num">
                          {running ? count : 3}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={startDemo}
                        aria-label="Try the 3 second Thunder Drum Countdown demo"
                        className="hub-demo-btn"
                      >
                        Try 3-Second Demo ▶
                      </button>
                    </div>

                    {done ? (
                      <>
                        <div className="hub-confetti" aria-hidden="true">
                          {CONFETTI.map((bit, i) => (
                            <span
                              key={i}
                              className={`hub-confetti__bit ${bit.color}`}
                              style={{
                                left: bit.left,
                                animationDelay: bit.delay,
                              }}
                            />
                          ))}
                        </div>
                        <p className="hub-banner" role="status">
                          Nice job! 30+ more OT games inside the full Hub
                        </p>
                      </>
                    ) : null}

                    <div className="hub-locked">
                      {LOCKED_GAMES.map((game) => (
                        <span key={game}>
                          <LockIcon />
                          {game}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className="hub-panel"
                    role="tabpanel"
                    id="hub-panel-morning"
                    aria-labelledby="hub-tab-morning"
                  >
                    <p className="hub-game">Morning Routine</p>
                    <p className="hub-caption">
                      Tap each step as your child finishes it.
                    </p>

                    <div className="hub-steps">
                      {MORNING_STEPS.map((step) => {
                        const isChecked = Boolean(checked[step.id]);
                        return (
                          <button
                            key={step.id}
                            type="button"
                            aria-pressed={isChecked}
                            aria-label={`${step.label}${isChecked ? ", checked off" : ""}`}
                            onClick={() => toggleStep(step.id)}
                            className={`hub-step${isChecked ? " is-checked" : ""}`}
                          >
                            <img
                              src={step.src}
                              alt=""
                              width={96}
                              height={96}
                              loading="lazy"
                              decoding="async"
                              className="hub-step__img"
                            />
                            <span className="hub-step__label">
                              {step.label}
                            </span>
                            {isChecked ? (
                              <span className="hub-step__tick">
                                <CheckIcon />
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    <p className="hub-locked-row">
                      <LockIcon /> Shoes On, Backpack, Bedtime Routine + 30-Day
                      Rhythm inside your Hub
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ---------- BULLETS ---------- */}
          <div>
            <ul className="space-y-5">
              {BULLETS.map((bullet) => (
                <li key={bullet.lead} className="hub-bullet">
                  <span aria-hidden="true" className="hub-dot">
                    ✦
                  </span>
                  <p className="font-poppins text-[15px] leading-[1.55] text-rdt-ink sm:text-[16px]">
                    <strong className="font-extrabold text-rdt-navy">
                      {bullet.lead}
                    </strong>{" "}
                    {bullet.rest}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-center font-poppins text-[14px] font-extrabold leading-[1.55] text-rdt-deep sm:text-[15px]">
          All included for the same price. No subscription, no app store
          download, no extra fee.
        </p>
      </div>
    </section>
  );
}
