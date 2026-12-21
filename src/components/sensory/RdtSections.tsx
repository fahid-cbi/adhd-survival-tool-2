import React from "react";
import {
  AquaHighlighter,
  CarouselItem,
  ChatBubble,
  Chip,
  ChunkyCard,
  Highlighter,
  InkDivider,
  MockupFrame,
  NumberBadge,
  PhotoBlob,
  RdtButton,
  Sparkle,
  StickyNote,
  Sticker,
  SwipeCarousel,
  TickerBar,
  UseItWhen,
} from "./RdtUI";

const PHOTO_ENGINE_METER_HERO =
  "https://vibe.filesafe.space/1791786433923042602/attachments/b562031b-a019-404e-b4ed-b7249a46d2e8.jpg";

/* Hero reel: vertical 9:16 video from the media library + its cover frame. */
const HERO_VIDEO_SRC =
  "https://files.leadconnectorhq.com/file/6b2083a8a157ae6c9d834021/adhd-reel-3-steps-1.mp4";

const HERO_VIDEO_POSTER =
  "https://files.leadconnectorhq.com/file/6b2083d2fab100c120ea05e0/adhd-reel-3-steps-poster-1.jpg";

/* Simple inline checkmark in brand orange — no emoji. */
const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="3.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 mt-[3px] text-rdt-orange"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/* ============ SECTION 1: HERO ============ */
export function SectionHero({ onCheckout }: { onCheckout: () => void }) {
  const heroVideoRef = React.useRef<HTMLVideoElement>(null);

  // Autoplay can be refused (iOS low-power mode, some in-app browsers). Nudge it
  // once the data is there; the poster stays visible if playback is blocked.
  React.useEffect(() => {
    const el = heroVideoRef.current;
    if (!el) return;
    const tryPlay = () => {
      void el.play().catch(() => {});
    };
    tryPlay();
    el.addEventListener("loadeddata", tryPlay);
    return () => el.removeEventListener("loadeddata", tryPlay);
  }, []);

  return (
    <>
      <TickerBar />
      <section className="bg-rdt-aqua px-6 pt-[76px] pb-[72px] overflow-x-hidden relative">
        <Sparkle color="orange" size={36} className="top-6 right-4" />
        <div className="max-w-2xl mx-auto text-center relative">
          <div className="flex justify-center">
            <div className="relative inline-flex flex-col items-center">
              <Sticker
                emoji="🐯"
                compact
                bg="yellow"
                className="left-1/2 -translate-x-1/2 -top-[44px]"
              />
              <span className="inline-flex flex-col items-center justify-center bg-white border-[3px] border-rdt-ink rounded-full px-4 sm:px-6 py-2 font-poppins font-extrabold text-[9px] sm:text-[12px] tracking-[0.1em] sm:tracking-[0.18em] uppercase text-rdt-ink shadow-hard-ink-sm text-center leading-tight max-w-full">
                <span className="block whitespace-nowrap">
                  FOR KIDS WITH ADHD OR SIGNS OF IT
                </span>
                <span className="block whitespace-nowrap">
                  <span className="text-rdt-orange">✦</span> AGES 4 TO 10
                </span>
              </span>
            </div>
          </div>

          <h1 className="font-krona text-rdt-deep text-[30px] min-[360px]:text-[34px] leading-[1.15] mt-8 sm:mt-12">
            Help Your Child Handle Big Feelings, So One &ldquo;No&rdquo;
            Doesn&rsquo;t{" "}
            <span className="text-rdt-orange">Ruin the Whole Day</span>.
          </h1>

          {/* Hero reel — the frame hugs the 9:16 video itself: no card, no padding. */}
          <div className="mt-6 sm:mt-9 flex justify-center">
            <div className="w-[85vw] max-w-[380px] overflow-hidden rounded-[24px] border-[3px] border-rdt-ink shadow-hard-ink">
              <video
                ref={heroVideoRef}
                src={HERO_VIDEO_SRC}
                poster={HERO_VIDEO_POSTER}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                controls={false}
                disablePictureInPicture
                aria-label="Three steps to help your child name a big feeling — short video"
                className="block aspect-[9/16] w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Price + CTA sit directly under the video. */}
          <p className="font-poppins font-extrabold text-rdt-navy text-[18px] sm:text-[20px] mt-7 leading-[1.5]">
            Christmas break is coming. Have a plan before they&rsquo;re home all
            day.
          </p>

          {/* What's inside — moved up from the purchase section so moms see the
              value before they see the price. */}
          <div className="mt-7 text-left">
            <ChunkyCard shadow="ink">
              <p className="font-krona text-rdt-deep text-[17px] sm:text-[18px] leading-[1.3]">
                Here&rsquo;s everything you get:
              </p>
              <ul className="mt-4 space-y-3 font-poppins text-rdt-ink text-[17px] sm:text-[18px] leading-[1.5]">
                <li className="flex gap-3">
                  <CheckIcon />
                  <span>
                    4 picture posters your child points to: My Body Clues, My
                    Feelings Thermometer, My Calm-Down Menu and My Engine Meter
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon />
                  <span>
                    <strong className="font-extrabold text-rdt-orange">
                      BONUS
                    </strong>
                    : big 11x14 wall versions of all 4 posters
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon />
                  <span>Morning and bedtime picture routines</span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon />
                  <span>
                    A 7-day plan to teach the posters, then a 30-day plan with a
                    chart and a certificate
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon />
                  <span>
                    11 Hard Moments pages (meltdowns, shutdowns, mornings,
                    bedtime, after school, rejection), each with the exact words
                    to say
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon />
                  <span>
                    Grown-up printables: Before I React, the Script Card and
                    When It Feels Like Rejection
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckIcon />
                  <span>
                    How the ADHD brain is different, plus a 5-minute move to do
                    before homework
                  </span>
                </li>
              </ul>
            </ChunkyCard>
          </div>

          <p className="font-poppins font-semibold text-rdt-navy text-[16px] mt-7">
            Valued at $87. Yours today for only
          </p>

          <p className="font-krona font-semibold text-rdt-navy text-[48px] sm:text-[64px] leading-none mt-2">
            $27
          </p>

          <p className="font-poppins text-rdt-navy text-[15px] mt-3">
            That&rsquo;s less than $1 a day for the 30-day plan.
          </p>

          <div className="mt-6 flex flex-col items-center">
            <RdtButton
              onClick={onCheckout}
              label="YES, I WANT FEWER MELTDOWNS"
            />
            <p className="font-poppins text-rdt-ink text-[15px] mt-4">
              Instant download. Print tonight.
            </p>
            <p className="font-poppins text-rdt-ink/80 text-[14px] mt-2">
              By Lindsey Thomas, OTR/L{" "}
              <span className="text-rdt-orange">✦</span> OT for 16 years{" "}
              <span className="text-rdt-orange">✦</span> Mom of two boys with
              ADHD
            </p>
          </div>

          <p
            className="font-gochi text-rdt-orange text-[26px] mt-7 leading-snug"
            style={{ transform: "rotate(-2deg)" }}
          >
            Their boards. Their words. Their way to calm down.
          </p>

          <p className="font-poppins text-rdt-ink text-[18px] mt-5 leading-[1.6]">
            Even if you&rsquo;re still waiting on a diagnosis, an OT spot or
            school supports.
          </p>
        </div>
      </section>
      <InkDivider />
    </>
  );
}

/* ============ SECTION 2: THE PROBLEM ============ */
export const SectionProblem = () => (
  <section className="bg-rdt-aqua px-6 py-[72px] relative overflow-hidden">
    <Sparkle color="orange" size={32} className="top-10 right-6" />
    <Sparkle color="teal" size={24} className="top-1/2 left-4" />
    <Sparkle color="yellow" size={40} className="top-4 right-2" />
    <div className="max-w-2xl mx-auto">
      <h2 className="font-krona uppercase text-rdt-deep text-center text-[28px] leading-[1.15]">
        If you&rsquo;re walking on eggshells, scared that one &ldquo;no&rdquo;
        will set off a meltdown, this is for you.
      </h2>

      <p className="font-poppins text-rdt-ink text-[18px] mt-7 leading-[1.6]">
        We were on vacation.
      </p>
      <p className="font-poppins text-rdt-ink text-[18px] mt-4 leading-[1.6]">
        I said no to a second ice cream.
      </p>

      <div className="mt-7">
        <PhotoBlob
          src={PHOTO_ENGINE_METER_HERO}
          alt="A young boy smiling and pointing to the owl on the My Engine Meter printable, fully in frame"
        />
      </div>

      <div className="mt-7 space-y-3">
        <ChatBubble side="mom">
          &ldquo;No more ice cream today, buddy.&rdquo;
        </ChatBubble>
        <ChatBubble side="kid">Screaming.</ChatBubble>
        <ChatBubble side="kid">Crying.</ChatBubble>
        <ChatBubble side="kid">Throwing things.</ChatBubble>
      </div>

      <div className="mt-8 flex justify-center">
        <Highlighter>Half the day, gone. Over one ice cream.</Highlighter>
      </div>

      <p className="font-poppins text-rdt-ink text-[18px] mt-7 leading-[1.6]">
        Kids with ADHD can go from 0 to 100 in a second.
      </p>
      <p className="font-poppins text-rdt-ink text-[18px] mt-4 leading-[1.6]">
        A small &ldquo;no&rdquo; turns into a huge meltdown. And the whole
        family&rsquo;s day goes with it.
      </p>

      <p className="font-poppins text-rdt-ink text-[18px] mt-7 leading-[1.6]">
        So you start to:
      </p>
      <div className="flex flex-wrap gap-2.5 mt-4 justify-center">
        <Chip>Avoid saying no</Chip>
        <Chip>Brace for the next meltdown</Chip>
        <Chip>Tiptoe around every little thing</Chip>
      </div>

      <div className="mt-7 space-y-4">
        <ChunkyCard shadow="orange" className="py-4">
          <p className="font-poppins font-extrabold text-rdt-ink text-[17px]">
            You&rsquo;re exhausted.
          </p>
        </ChunkyCard>
        <ChunkyCard shadow="orange" className="py-4">
          <p className="font-poppins font-extrabold text-rdt-ink text-[17px]">
            You feel like you&rsquo;re failing as a parent.
          </p>
        </ChunkyCard>
        <ChunkyCard shadow="orange" className="py-4">
          <p className="font-poppins font-extrabold text-rdt-ink text-[17px]">
            You don&rsquo;t know what to do anymore.
          </p>
        </ChunkyCard>
      </div>

      <p
        className="font-gochi text-rdt-orange text-[26px] mt-8 leading-snug text-center"
        style={{ transform: "rotate(-2deg)" }}
      >
        You&rsquo;d try anything that helps.
      </p>

      <p className="font-poppins text-rdt-ink text-[18px] mt-7 leading-[1.6]">
        And the help you&rsquo;re waiting for?
      </p>

      <div className="mt-5 space-y-4">
        <ChunkyCard shadow="teal" className="py-4">
          <p className="font-poppins font-extrabold text-rdt-ink text-[17px]">
            The OT wait list is long.
          </p>
        </ChunkyCard>
        <ChunkyCard shadow="teal" className="py-4">
          <p className="font-poppins font-extrabold text-rdt-ink text-[17px]">
            School says they don&rsquo;t qualify for support.
          </p>
        </ChunkyCard>
        <ChunkyCard shadow="teal" className="py-4">
          <p className="font-poppins font-extrabold text-rdt-ink text-[17px]">
            They&rsquo;re too young for a diagnosis, so nobody can tell you
            anything yet.
          </p>
        </ChunkyCard>
      </div>

      <div className="mt-8 flex justify-center">
        <Highlighter>So you&rsquo;re figuring it out alone.</Highlighter>
      </div>

      <div className="mt-8">
        <ChunkyCard shadow="orange" className="bg-rdt-deep">
          <p className="font-poppins text-white text-[18px] leading-[1.5]">
            Here&rsquo;s what nobody told you:
          </p>
          <p className="font-krona text-white text-[24px] sm:text-[26px] leading-[1.2] mt-4">
            YOUR CHILD ISN&rsquo;T TRYING TO GIVE YOU A HARD TIME. THEY&rsquo;RE{" "}
            <span className="text-rdt-yellow">HAVING</span> A HARD TIME.
          </p>
          <p className="font-poppins text-white/90 text-[17px] leading-[1.6] mt-5">
            When a feeling gets big, they don&rsquo;t know what&rsquo;s
            happening in their body. And they don&rsquo;t have the words for it.
            So it comes out as screaming, hitting and throwing.
          </p>
        </ChunkyCard>
      </div>

      <div className="mt-8 space-y-6">
        <div className="relative">
          <Sticker emoji="🧠" className="-top-8 -left-2" />
          <ChunkyCard shadow="orange" className="pt-12 px-6">
            <p className="font-krona text-rdt-ink text-[18px] leading-[1.25]">
              Their brain is still catching up.
            </p>
            <p className="font-poppins text-rdt-ink text-[16px] mt-3 leading-[1.6]">
              The part of the brain that helps kids stop, think and use their
              words matures about 3 years later in kids with ADHD.* So big
              feelings come out through their body, not their words.
            </p>
          </ChunkyCard>
        </div>

        <div className="relative">
          <Sticker emoji="👀" className="-top-8 -left-2" />
          <ChunkyCard shadow="orange" className="pt-12 px-6">
            <p className="font-krona text-rdt-ink text-[18px] leading-[1.25]">
              They need to SEE it.
            </p>
            <p className="font-poppins text-rdt-ink text-[16px] mt-3 leading-[1.6]">
              In the middle of a meltdown, talking doesn&rsquo;t work. A picture
              does. Your child points to the 5 or the tiger when they
              can&rsquo;t find the words. After it&rsquo;s over, you ask,
              &ldquo;What number were you at?&rdquo; They point. You talk.
            </p>
          </ChunkyCard>
        </div>

        <div className="relative">
          <Sticker emoji="🏠" className="-top-8 -left-2" />
          <ChunkyCard shadow="orange" className="pt-12 px-6">
            <p className="font-krona text-rdt-ink text-[18px] leading-[1.25]">
              Why it&rsquo;s worse at home.
            </p>
            <p className="font-poppins text-rdt-ink text-[16px] mt-3 leading-[1.6]">
              Kids melt down most where they feel safest, and that&rsquo;s with
              you. Lots of kids, especially girls, hold it together all day at
              school. The meltdowns at home don&rsquo;t mean you&rsquo;re doing
              it wrong. They mean your child feels safe with you.
            </p>
          </ChunkyCard>
        </div>
      </div>

      <p className="font-poppins text-rdt-ink/70 text-[13px] mt-8 leading-[1.5]">
        *Shaw et al., PNAS, 2007. In kids with ADHD, the brain&rsquo;s outer
        layer, especially the front areas that handle attention and planning,
        reached its peak thickness about 3 years later than in other kids.{" "}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/18024590/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-rdt-teal"
        >
          Shaw et al., PNAS, 2007
        </a>
      </p>
    </div>
  </section>
);

/* ============ SECTION 3: WHAT YOU WANT ============ */
export const SectionWantYou = () => (
  <section className="bg-rdt-yellow px-6 py-[72px] relative">
    <Sticker emoji="🐰" className="right-3 -top-3" bg="white" />
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="font-krona uppercase text-rdt-deep text-[28px] leading-[1.15]">
        You want a calmer kid and a calmer you. Without bracing for a meltdown
        every time you say no.
      </h2>

      <p
        className="font-gochi text-rdt-deep text-[26px] mt-7"
        style={{ transform: "rotate(-2deg)" }}
      >
        Imagine being able to:
      </p>

      <div className="mt-7">
        <ChunkyCard shadow="teal" className="text-left">
          <ul className="space-y-4 font-poppins text-rdt-ink text-[17px] leading-[1.5]">
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona">✦</span>
              <span>Say no without it ruining the whole day</span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-orange font-krona">✦</span>
              <span>
                Hear &ldquo;I&rsquo;m at a 3&rdquo; before it turns into a full
                meltdown at a 5
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona">✦</span>
              <span>
                Watch your child go to their Calm-Down Menu and pick something
                on their own
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-orange font-krona">✦</span>
              <span>
                Know exactly what to say when your child says &ldquo;You hate
                me&rdquo;
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona">✦</span>
              <span>
                Stop feeling like you&rsquo;re failing, and know what to do next
              </span>
            </li>
          </ul>
        </ChunkyCard>
      </div>
    </div>
  </section>
);
