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
import { HUB_DEMO_ANCHOR, HUB_DEMO_SLOT_MOBILE } from "./KitInteractiveHub";
import { NyeCodeLine, NyePriceLine } from "../NewYearSaleBanner";

const PHOTO_ENGINE_METER_HERO =
  "https://vibe.filesafe.space/1791786433923042602/attachments/b562031b-a019-404e-b4ed-b7249a46d2e8.jpg";

/* Hero reel: vertical 9:16 video from the media library + its cover frame.
   Exported so the landing route can preload the poster at high priority. */
export const HERO_VIDEO_SRC =
  "https://files.leadconnectorhq.com/file/6b2083a8a157ae6c9d834021/adhd-reel-3-steps-1.mp4";

export const HERO_VIDEO_POSTER =
  "https://files.leadconnectorhq.com/file/6b2083d2fab100c120ea05e0/adhd-reel-3-steps-poster-1.jpg";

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
        <div className="max-w-2xl mx-auto text-center relative hero-mflow">
          <div className="flex justify-center ho-1">
            <div className="relative inline-flex flex-col items-center">
              <Sticker
                emoji="🐯"
                compact
                bg="yellow"
                className="left-1/2 -translate-x-1/2 -top-[44px]"
              />
              <span className="inline-flex flex-col items-center justify-center bg-white border-[3px] border-rdt-ink rounded-[20px] px-3 sm:px-6 py-2 font-poppins font-extrabold text-[10.5px] sm:text-[12px] tracking-[0.03em] sm:tracking-[0.12em] uppercase text-rdt-ink shadow-hard-ink-sm text-center leading-tight max-w-full">
                <span className="block">
                  ADHD SURVIVAL TOOLKIT + INTERACTIVE HUB
                </span>
                <span className="block mt-0.5">
                  AGES 4 TO 10 · NO DIAGNOSIS REQUIRED
                </span>
              </span>
            </div>
          </div>

          {/* Interactive Hub teaser pill */}

          <h1 className="ho-2 font-krona text-rdt-deep text-[28px] min-[360px]:text-[30px] sm:text-[34px] leading-[1.15] mt-5 sm:mt-12">
            You said no, and now{" "}
            <span className="text-rdt-orange">
              the whole afternoon is gone.
            </span>
          </h1>

          <p className="ho-7 font-poppins text-rdt-ink text-[16px] sm:text-[18px] leading-[1.55] mt-4 max-w-md mx-auto">
            <strong className="block font-extrabold text-rdt-navy text-[18px] sm:text-[20px] leading-[1.35] mb-2">
              Print it for the fridge. Tap it in the hard moment.
            </strong>
            Hang the posters where your child can point to how big the feeling
            is, and keep the matching Interactive Hub on your phone for the
            moment it blows up. The Hub is an app right on your phone, no
            download needed.
          </p>

          <a
            href="#interactive-hub"
            className="hub-hero-banner ho-4"
            onClick={(e) => {
              const target =
                document.getElementById(HUB_DEMO_ANCHOR) ??
                document.getElementById("interactive-hub");
              if (target) {
                e.preventDefault();
                target.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "auto"
                    : "smooth",
                  block: "start",
                });
              }
            }}
            style={{
              width: "100%",
              margin: "16px auto 0",
              boxSizing: "border-box",
              padding: "12px 14px",
              borderRadius: "16px",
              border: "3px solid var(--rdt-ink)",
              backgroundColor: "var(--rdt-yellow)",
              color: "var(--rdt-navy)",
              boxShadow: "4px 4px 0 var(--rdt-orange)",
              fontFamily: '"Poppins", system-ui, sans-serif',
              fontSize: "20px",
              fontWeight: 800,
              lineHeight: 1.25,
              textAlign: "center",
              display: "block",
              textDecoration: "none",
              cursor: "pointer",
              textWrap: "balance",
            }}
          >
            <span style={{ display: "block", textWrap: "balance" }}>
              NEW: Interactive Phone Hub
            </span>{" "}
            <span style={{ display: "block", textWrap: "balance" }}>
              Included FREE ($19 value)
            </span>
            <span
              style={{
                display: "block",
                marginTop: "5px",
                fontSize: "13px",
                fontWeight: 700,
                lineHeight: 1.3,
                textDecoration: "underline",
                textUnderlineOffset: "2px",
              }}
            >
              See it <span aria-hidden="true">↓</span>
            </span>
          </a>

          {/* Mobile-only home for the Interactive Hub phone demo. On phones
              (max-width: 639px) the single demo instance is portalled in here
              so it sits right under the banner; 640px and wider keep it inside
              the Hub section, so this slot stays out of the layout there. */}
          <div
            id={HUB_DEMO_SLOT_MOBILE}
            className="hub-demo-slot-mobile ho-5"
          />

          {/* Price line + primary CTA sit above the video so the offer is
              above the fold on a phone. Same checkout handler as everywhere. */}
          <p className="ho-8 font-poppins font-extrabold text-rdt-navy text-[16px] sm:text-[18px] mt-4 sm:mt-6 leading-[1.4]">
            $27 · Launch price with the Interactive Hub included · Instant
            download
          </p>

          <div className="ho-6 mt-4 sm:mt-6 flex flex-col items-center">
            <NyeCodeLine />
            <RdtButton
              onClick={onCheckout}
              label="YES, I WANT FEWER MELTDOWNS"
            />

            {/* One short hero testimonial, directly under the first buy
                button. Tapping it smooth-scrolls to the full
                "What moms are saying" section. Compact: no card, no stars. */}
            <button
              type="button"
              onClick={() => {
                const target = document.getElementById("what-moms-are-saying");
                if (!target) return;
                const reduce = window.matchMedia(
                  "(prefers-reduced-motion: reduce)",
                ).matches;
                target.scrollIntoView({
                  behavior: reduce ? "auto" : "smooth",
                  block: "start",
                });
                if (reduce) return;
                // Images above this section can finish loading mid-scroll and
                // pull it up, so re-align once the smooth scroll settles.
                window.setTimeout(
                  () =>
                    target.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    }),
                  900,
                );
              }}
              className="mt-4 flex max-w-[320px] cursor-pointer flex-col items-center text-center"
            >
              <span
                aria-hidden="true"
                className="flex h-[5px] w-10 shrink-0 overflow-hidden rounded-full"
              >
                <i className="hub-c-coral flex-1" />
                <i className="hub-c-gold flex-1" />
                <i className="hub-c-teal flex-1" />
                <i className="hub-c-purple flex-1" />
                <i className="hub-c-sky flex-1" />
              </span>
              <span className="mt-2 font-poppins italic text-rdt-ink text-[14px] sm:text-[15px] leading-[1.5]">
                &ldquo;By far the most comprehensive and practical resources
                I've come across.&rdquo;
              </span>
              <span className="mt-1 font-poppins text-rdt-ink/70 text-[12px] leading-[1.4]">
                Ananta, verified buyer
              </span>
            </button>
          </div>

          {/* On phones the promise line moves below the price line, so it is a
              sibling here; on tablet and desktop it still sits right under the
              button. */}
          <p className="ho-9 font-poppins font-extrabold text-rdt-deep text-[14px] sm:text-[15px] mt-3">
            14-Day Good Fit Promise
          </p>

          {/* Hero reel — the frame hugs the 9:16 video itself: no card, no padding.
              The reel is clickable and runs the exact same checkout handler
              (persistFunnelParams + navigate) as the CTA buttons above/below.
              The fixed 9:16 aspect-ratio plus a min-height reserve the frame's
              full height before the video paints, so nothing jumps on mobile. */}
          <div className="ho-3 mt-6 sm:mt-9 flex justify-center">
            <button
              type="button"
              onClick={onCheckout}
              aria-label="Get The ADHD Survival Toolkit for Parents, go to checkout"
              className="group relative block w-[85vw] max-w-[380px] aspect-[9/16] min-h-[420px] cursor-pointer overflow-hidden rounded-[24px] border-[3px] border-rdt-ink bg-rdt-ink p-0 shadow-hard-ink"
            >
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
                aria-label="Three steps to help your child name a big feeling, short video"
                className="absolute inset-0 block h-full w-full object-contain"
              />
            </button>
          </div>

          {/* Price + CTA sit directly under the video. */}
          <p className="font-poppins font-extrabold text-rdt-navy text-[18px] sm:text-[20px] mt-7 leading-[1.5]">
            ADHD Survival Toolkit + Interactive Hub
          </p>

          <p className="font-poppins font-semibold text-rdt-navy text-[16px] mt-7">
            Valued at $106. Launch price with the Interactive Hub included
          </p>

          <p className="font-krona font-semibold text-rdt-navy text-[48px] sm:text-[64px] leading-none mt-2">
            $27
          </p>

          <NyePriceLine className="mt-2" />

          <div className="mt-6 flex flex-col items-center">
            <NyeCodeLine />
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
