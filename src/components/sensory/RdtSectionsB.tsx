import React from "react";
import {
  AquaHighlighter,
  ChatBubble,
  Chip,
  ChunkyCard,
  CarouselItem,
  Highlighter,
  NumberBadge,
  PillTag,
  RdtButton,
  Sparkle,
  StickyNote,
  Sticker,
  SwipeCarousel,
  UseItWhen,
} from "./RdtUI";
import { LightboxImage } from "./ImageLightbox";
import { NyeCodeLine } from "../NewYearSaleBanner";

const IMG_PRODUCT_FULL =
  "https://vibe.filesafe.space/1791786433923042602/attachments/eb194081-961f-4c84-be7b-7c000fa94387.png";

const PARENT_CAROUSEL = [
  {
    src: "https://files.leadconnectorhq.com/file/6b185462869c241de921f0fc/parent-01-before-i-react.png",
    alt: "Before I React parent calm-down card",
  },
  {
    src: "https://files.leadconnectorhq.com/file/6b18546240775720819df116/parent-02-script-card.png",
    alt: "The Script Card parent tool",
  },
  {
    src: "https://files.leadconnectorhq.com/file/6b185462472163a9ecea1816/parent-03-when-it-feels-like-rejection.png",
    alt: "When It Feels Like Rejection parent script card",
  },
  {
    src: "https://files.leadconnectorhq.com/file/6b18546267610dae7f56af9f/parent-04-one-week-tracker.png",
    alt: "The One-Week Tracker parent tool",
  },
];

/* ============ SECTION 4: MEET THE TOOLKIT ============ */
export const SectionMeetToolkit = ({
  onCheckout,
}: {
  onCheckout: () => void;
}) => (
  <section className="bg-rdt-teal px-6 py-[72px] relative overflow-hidden">
    <Sticker emoji="🦉" className="left-4 -top-3" bg="white" />
    <Sparkle color="orange" size={36} className="top-10 right-4" />
    <Sparkle color="yellow" size={28} className="bottom-20 left-6" />
    <div className="max-w-2xl mx-auto text-center relative">
      <h2 className="font-krona uppercase text-rdt-ink text-[24px] sm:text-[28px] leading-[1.15]">
        Meltdowns get easier when your child can see what they&rsquo;re feeling
        and pick what to do next.
      </h2>

      <div className="mt-8 flex flex-col items-center gap-2">
        <p
          className="font-gochi text-rdt-deep text-[26px]"
          style={{ transform: "rotate(-2deg)" }}
        >
          Meet
        </p>
        <Highlighter>
          <span className="text-[26px] sm:text-[32px]">
            The ADHD Survival Toolkit.
          </span>
        </Highlighter>
      </div>

      <p className="font-poppins text-rdt-ink text-[18px] mt-7 leading-[1.6]">
        A printable toolkit for kids 4 to 10 with ADHD, or suspected ADHD.
      </p>
      <p className="font-poppins text-rdt-ink text-[18px] mt-4 leading-[1.6]">
        It helps your child notice big feelings early, put words to them, and
        calm down.
      </p>

      <div className="mt-8">
        <div className="relative max-w-[420px] mx-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-2 z-0 bg-rdt-yellow"
            style={{ borderRadius: "42% 58% 58% 42% / 58% 42% 58% 42%" }}
          />
          <div className="relative z-10 chunky shadow-hard-ink p-3">
            <LightboxImage
              src={IMG_PRODUCT_FULL}
              alt="The ADHD Survival Toolkit printables and guide cover"
              width={2524}
              height={1133}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto rounded-[16px] object-contain"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <Highlighter>The picture boards are made for your child.</Highlighter>
        <p className="font-poppins text-rdt-ink text-[18px] leading-[1.6] max-w-xl">
          They&rsquo;re theirs to point to and use. That helps them learn to
          calm down on their own, not only when you tell them to.
        </p>
      </div>

      <div className="mt-8 text-left">
        <ChunkyCard shadow="orange">
          <p className="font-krona text-rdt-deep text-[20px] leading-[1.2] mb-5">
            With the toolkit, you&rsquo;ll be able to:
          </p>
          <ul className="space-y-4 font-poppins text-rdt-ink text-[17px] leading-[1.5]">
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona shrink-0">✦</span>
              <span>
                Help your child notice the body clues that come before a
                meltdown, like a fast heart, tight fists, or feeling slow and
                tired
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-orange font-krona shrink-0">✦</span>
              <span>
                Give them words for what they feel, even when they can&rsquo;t
                find their own
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona shrink-0">✦</span>
              <span>
                Let them pick their own way to calm down, so it isn&rsquo;t one
                more thing you&rsquo;re telling them to do
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-orange font-krona shrink-0">✦</span>
              <span>
                Make a plan together on a calm day, so you both know what to do
                next time
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona shrink-0">✦</span>
              <span>
                Get through mornings, homework and bedtime with less fighting
              </span>
            </li>
          </ul>
        </ChunkyCard>
      </div>

      <div className="mt-8 flex flex-col items-center">
        <NyeCodeLine />
        <RdtButton onClick={onCheckout} label="YES, I WANT FEWER MELTDOWNS" />
      </div>
    </div>
  </section>
);

/* ============ SECTION 5: WHAT'S INSIDE ============ */

type BoardImage = { src: string; alt: string };

type BoardData = {
  num: string;
  title: string;
  subtitle: string;
  desc?: string;
  chips?: string[];
  useWhen: string;
  images?: BoardImage[];
};

const KID_BOARD_DATA: BoardData[] = [
  {
    num: "01",
    title: "MY FEELINGS THERMOMETER",
    subtitle: "Catch it at a 2 or 3, before it\u2019s a 5.",
    desc: "A 1 to 5 scale with a picture and a \u201Cthen I can\u201D for every level. Your child points to their number when they can\u2019t find the words.",
    useWhen:
      "you see it building and want to ask \u201CWhat number are you?\u201D instead of \u201CWhat\u2019s wrong?\u201D",
    images: [
      {
        src: "https://files.leadconnectorhq.com/file/6b185464e2f2c92c59d581c3/kid-01-feelings-thermometer.png",
        alt: "The My Feelings Thermometer picture board, a 1 to 5 scale with a picture for every level",
      },
    ],
  },
  {
    num: "02",
    title: "MY CALM-DOWN MENU",
    subtitle: "Your child picks what helps.",
    desc: "15 calm-down moves in 3 rows: Get It Out, Slow It Down, and Quiet Reset. Your child points to one and tries it. It\u2019s their choice, so it works better than you telling them what to do.",
    chips: [
      "Thunder Drum Countdown: tap knees loud to soft from 10 down to 1",
      "Stomp the Bugs: stomp both feet hard 15 times",
      "Butterfly Wing Taps: tap shoulders slowly 10 times",
      "Blanket Burrito: wrap up snug for 2 minutes",
      "Cool Water Splash: splash cool water on my face 5 times",
    ],
    useWhen:
      "they\u2019re upset and anything YOU suggest gets an automatic no.",
    images: [
      {
        src: "https://files.leadconnectorhq.com/file/6b18546440775720819df185/kid-02-calm-down-menu.png",
        alt: "My Calm-Down Menu picture board",
      },
    ],
  },
  {
    num: "03",
    title: "MY ENGINE METER",
    subtitle: "So your child can show you how their body feels right now.",
    desc: "Way too fast, too fast, just right, or too slow. They point to the animal that matches their body. Each one comes with what they can do next, like Hungry Bear Crawl down the hall and back, or Alphabet Rocket Jumps from A to Z.",
    chips: [
      "\uD83D\uDC2F Tiger",
      "\uD83D\uDC30 Rabbit",
      "\uD83E\uDD89 Owl",
      "\uD83E\uDDA5 Sloth",
    ],
    useWhen:
      "they can\u2019t sit still, or they\u2019re slumped on the couch and can\u2019t get going.",
    images: [
      {
        src: "https://files.leadconnectorhq.com/file/6b185464227d05b3b63ac98b/kid-03-engine-meter.png",
        alt: "My Engine Meter picture board",
      },
    ],
  },
  {
    num: "04",
    title: "MY BODY CLUES",
    subtitle: "Learn the signs before the meltdown.",
    desc: "Big feelings show up in the body first. This board teaches your child to notice them, then gives them words for what they feel.",
    chips: [
      "Heart Pounding",
      "Tight Fists",
      "Hot Face",
      "Tummy Ache",
      "Go Quiet",
    ],
    useWhen:
      "\u201CI don\u2019t know what\u2019s wrong\u201D is all you\u2019re getting.",
    images: [
      {
        src: "https://files.leadconnectorhq.com/file/6b18546423d7e7372b501c56/kid-04-body-clues.png",
        alt: "My Body Clues picture board",
      },
    ],
  },
  {
    num: "05",
    title: "MY BIG FEELINGS PLAN",
    subtitle: "Make the plan together, before the next meltdown.",
    desc: "On a calm day, you and your child fill it in: their early clues, their calm spot, what helps, and the signal they\u2019ll give you.",
    chips: ["Early clues", "Calm spot", "What helps", "Our signal"],
    useWhen: "things are calm, so you both know what to do next time.",
    images: [
      {
        src: "https://files.leadconnectorhq.com/file/6b18546440775720819df151/kid-05-big-feelings-plan.png",
        alt: "My Big Feelings Plan picture board",
      },
    ],
  },
  {
    num: "06",
    title: "MY MORNING ROUTINE + MY BEDTIME ROUTINE",
    subtitle: "Fewer fights over the same steps every day.",
    desc: "Picture steps from waking up to out the door, and from pajamas to lights out.",
    useWhen:
      "you hear yourself say \u201Cbrush your teeth\u201D for the third time.",
    images: [
      {
        src: "https://files.leadconnectorhq.com/file/6b18546279edb307ddadb3a4/kid-06-morning-routine.png",
        alt: "My Morning Routine picture board",
      },
      {
        src: "https://files.leadconnectorhq.com/file/6b185462227d05b3b63ac91e/kid-07-bedtime-routine.png",
        alt: "My Bedtime Routine picture board",
      },
    ],
  },
];

const PARENT_TOOL_DATA: BoardData[] = [
  {
    num: "07",
    title: "BEFORE I REACT",
    subtitle: "For the moment YOU\u2019RE about to lose it.",
    desc: "Notice it, pick one quick reset, say one sentence. Plus what to say to make up after you\u2019ve already yelled.",
    useWhen: "your voice is rising and you know it.",
  },
  {
    num: "08",
    title: "WHEN IT FEELS LIKE REJECTION",
    subtitle: "What to say when they say \u201CYou hate me.\u201D",
    desc: "Word-for-word answers for \u201CI\u2019m so stupid,\u201D \u201CEveryone\u2019s mad at me\u201D and \u201CNobody likes me,\u201D plus what NOT to say.",
    useWhen:
      "something small turns into \u201Ceveryone hates me\u201D and you freeze.",
  },
  {
    num: "09",
    title: "THE SCRIPT CARD",
    subtitle: "Fewer words, lower voice.",
    desc: "What to say instead, during meltdowns, shutdowns, transitions and getting started.",
    useWhen:
      "\u201CHow many times do I have to tell you\u201D is about to come out of your mouth.",
  },
  {
    num: "10",
    title: "MY 30-DAY CHART",
    subtitle: "See the progress, one day at a time.",
    desc: "Color half the box if you helped and all of it if they did it on their own. Star any day your child used Clue. Count. Calm. on their own.",
    useWhen: "you want to KNOW whether it\u2019s working instead of guessing.",
  },
];

const PLAN_CARD: BoardData = {
  num: "11",
  title: "THE 56-PAGE ADHD SURVIVAL TOOLKIT",
  subtitle: "For every hard part of the day.",
  desc: "Every topic covers what it looks like, why it happens, what to do, and the exact words to say. Plus Brain Boost, the 5-minute move before homework, with games like Figure-8 Rainbow Breath (trace a big sideways 8, 5 times).",
  chips: [
    "Meltdowns + big feelings",
    "Rejection + worry",
    "Mornings, after school + homework",
    "Screens + bedtime",
    "Room, movement, food + sleep",
    "Why \u201Cjust do it\u201D doesn\u2019t work",
    "When they still don\u2019t",
    "School, 504/IEP + friends",
    "Medication",
  ],
  useWhen:
    "you want to understand what\u2019s going on, not just get through tonight.",
};

const PEEK_PAIRS = [
  {
    when: "\u201CYou hate me.\u201D",
    you: "\u201CI love you, all the time. I didn\u2019t like what happened. That\u2019s different.\u201D",
  },
  {
    when: "\u201CI\u2019m so stupid.\u201D",
    you: "\u201CYou\u2019re not stupid. You made a mistake, and mistakes are how brains learn.\u201D",
  },
  {
    when: "\u201CEveryone\u2019s mad at me.\u201D",
    you: "\u201CThat feels huge right now. I\u2019m not mad at you. Let\u2019s look at what really happened.\u201D",
  },
];

function BoardImageFrame({ src, alt }: BoardImage) {
  return (
    <div className="relative max-w-[420px] mx-auto">
      <div
        aria-hidden="true"
        className="absolute -inset-2 z-0 bg-rdt-yellow"
        style={{ borderRadius: "42% 58% 58% 42% / 58% 42% 58% 42%" }}
      />
      <div className="relative z-10 chunky shadow-hard-ink p-3">
        <LightboxImage
          src={src}
          alt={alt}
          width={1237}
          height={1600}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto rounded-[16px] object-contain"
        />
      </div>
    </div>
  );
}

function BoardCard({
  num,
  title,
  subtitle,
  desc,
  chips,
  useWhen,
  images,
  variant,
  children,
}: BoardData & {
  variant: "kid" | "parent" | "deep";
  children?: React.ReactNode;
}) {
  const isDeep = variant === "deep";
  const isOdd = parseInt(num) % 2 === 1;
  const blockBg = isDeep
    ? "bg-rdt-deep"
    : variant === "parent"
      ? "bg-rdt-aqua"
      : "bg-rdt-yellow";
  const badgeBg = (isDeep || variant === "parent" ? "yellow" : "aqua") as
    "aqua" | "yellow";
  const titleColor = isDeep ? "text-white" : "text-rdt-ink";
  const subtitleColor = isDeep ? "text-rdt-yellow" : "text-rdt-deep";
  const descColor = isDeep ? "text-white/90" : "text-rdt-ink";
  const cardClass = isDeep ? "chunky shadow-hard-orange" : "rounded-3xl";

  return (
    <div
      className={`relative ${cardClass} ${blockBg} pt-16 pb-7 px-6 sm:pt-20 sm:pb-8 sm:px-8`}
    >
      <NumberBadge
        number={num}
        bg={badgeBg}
        className={isOdd ? "-top-8 left-4" : "-top-8 right-4"}
      />
      {isDeep && <Sticker emoji="⭐" className="-right-3 -top-3" bg="yellow" />}
      <h3
        className={`font-krona uppercase text-[22px] sm:text-[24px] leading-[1.2] ${titleColor}`}
      >
        {title}
      </h3>
      <p
        className={`font-poppins font-extrabold text-[16px] mt-3 ${subtitleColor}`}
      >
        {subtitle}
      </p>
      {desc && (
        <p
          className={`font-poppins text-[16px] mt-3 leading-[1.6] ${descColor}`}
        >
          {desc}
        </p>
      )}
      {chips && chips.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {chips.map((c) => (
            <Chip key={c}>{c}</Chip>
          ))}
        </div>
      )}
      {images && images.length > 0 && (
        <div className="mt-6 space-y-6">
          {images.map((img) => (
            <BoardImageFrame key={img.src} src={img.src} alt={img.alt} />
          ))}
        </div>
      )}
      {children}
      <UseItWhen>{useWhen}</UseItWhen>
    </div>
  );
}

export const SectionWhatsInsideRdt = () => (
  <section className="bg-white px-6 py-[72px] relative overflow-hidden">
    <Sparkle color="teal" size={32} className="top-10 right-6" />
    <Sparkle color="orange" size={24} className="top-1/2 left-4" />
    <Sparkle color="yellow" size={40} className="bottom-20 right-8" />
    <div className="max-w-2xl mx-auto relative">
      <h2 className="font-krona uppercase text-rdt-ink text-center text-[24px] sm:text-[28px] leading-[1.15]">
        Hard moments get a whole lot easier when your child can point and you
        already know what to say.
      </h2>

      <div className="mt-7 flex justify-center">
        <AquaHighlighter>
          Here&rsquo;s what&rsquo;s inside The ADHD Survival Toolkit:
        </AquaHighlighter>
      </div>

      {/* FOR YOUR CHILD: 4 WALL POSTERS */}
      <div className="mt-10 flex justify-center">
        <PillTag>FOR YOUR CHILD: 4 WALL POSTERS</PillTag>
      </div>

      <div className="mt-6 flex justify-center">
        <p
          className="font-gochi text-rdt-orange text-[26px]"
          style={{ transform: "rotate(-2deg)" }}
        >
          Notice it. Name it. Calm it.
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {KID_BOARD_DATA.slice(0, 4).map((board) => (
          <BoardCard key={board.num} {...board} variant="kid" />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <PillTag>PLUS THE PLAN + ROUTINE PRINTABLES</PillTag>
      </div>

      <div className="mt-10 space-y-12">
        {KID_BOARD_DATA.slice(4).map((board) => (
          <BoardCard key={board.num} {...board} variant="kid" />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <PillTag>FOR YOU: 4 PARENT TOOLS</PillTag>
      </div>

      {/* Card 07 */}
      <div className="mt-10 space-y-12">
        <BoardCard {...PARENT_TOOL_DATA[0]} variant="parent" />
      </div>

      {/* Card 08 + chat bubble pairs + small text */}
      <div className="mt-12 space-y-12">
        <BoardCard {...PARENT_TOOL_DATA[1]} variant="parent" />
      </div>
      <div className="mt-10">
        <h3 className="font-krona text-rdt-deep text-[20px] leading-[1.2] text-center">
          The exact words for &ldquo;You hate me,&rdquo; so you&rsquo;re not
          stuck freezing.
        </h3>
        <div className="mt-6 space-y-6">
          {PEEK_PAIRS.map((pair) => (
            <div key={pair.when} className="space-y-2">
              <ChatBubble side="kid">{pair.when}</ChatBubble>
              <ChatBubble side="mom">{pair.you}</ChatBubble>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-rdt-ink/70 mt-5">
          From <em>When It Feels Like Rejection</em>, one of the printables
          inside.
        </p>
      </div>

      {/* Cards 09-10 */}
      <div className="mt-12 space-y-12">
        {PARENT_TOOL_DATA.slice(2).map((tool) => (
          <BoardCard key={tool.num} {...tool} variant="parent" />
        ))}
      </div>

      {/* Parent tool swipe carousel */}
      <div className="mt-12">
        <SwipeCarousel>
          {PARENT_CAROUSEL.map((k) => (
            <CarouselItem key={k.alt}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 z-0 bg-rdt-yellow"
                  style={{ borderRadius: "42% 58% 58% 42% / 58% 42% 58% 42%" }}
                />
                <div className="relative z-10 chunky shadow-hard-ink p-3">
                  <LightboxImage
                    src={k.src}
                    alt={k.alt}
                    width={1237}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                    className="block w-full h-auto rounded-[16px] object-contain"
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </SwipeCarousel>
      </div>

      {/* Card 11: 56-page toolkit */}
      <div className="mt-12">
        <BoardCard {...PLAN_CARD} variant="deep" />
      </div>

      {/* Sticky note tip */}
      <div className="mt-10">
        <StickyNote>
          Print on cardstock and slide them into sheet protectors. Your child
          points, you wipe and reuse.
        </StickyNote>
      </div>
    </div>
  </section>
);
