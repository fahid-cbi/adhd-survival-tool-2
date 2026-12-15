import React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import {
  BoldText,
  Chip,
  ChunkyCard,
  Highlighter,
  PhotoBlob,
  PillTag,
  RdtButton,
  Sparkle,
  Sticker,
  TestimonialCard,
  ValueRow,
} from "./RdtUI";

const IMG_LINDSEY =
  "https://vibe.filesafe.space/1791786433923042602/attachments/f908d055-a5db-4941-9bd0-8fc8460e3093.jpg";
const IMG_PRODUCT =
  "https://vibe.filesafe.space/1791786433923042602/attachments/eb194081-961f-4c84-be7b-7c000fa94387.png";

/* ============ SECTION 6: PROOF ============ */
const TESTIMONIALS = [
  {
    quote:
      "My son doesn\u2019t always have the words when he\u2019s upset, but now he walks over to the Feelings Thermometer and points. He\u2019ll tell me \u2018I\u2019m at a 5\u2019 or \u2018I\u2019m at a 2,\u2019 and we use the Engine Meter to talk about whether his body is too fast or just right. **Instead of a meltdown, we have a conversation.**",
    name: "Monica, mom of a boy with ADHD, Australia",
    shadow: "teal" as const,
  },
  {
    quote:
      "My son is 5 and doesn\u2019t have an ADHD diagnosis yet, but **the picture boards have been a huge help with his big emotions and meltdowns.** He loves going over to the Body Clues board and telling me his heart is racing or his face feels hot, then picking something from the Calm-Down Menu. And with the morning and bedtime routines, we look at the board together instead of me reminding him of every step.",
    name: "Liz, mom of a 5-year-old, California",
    shadow: "orange" as const,
  },
  {
    quote:
      "**She loves the Calm Down Menu.** She goes to it and picks something she can do. The Body Clues board has helped too, so she has pictures to point to for how her body is feeling.",
    name: "Sarah, mom of a 7-year-old girl",
    shadow: "teal" as const,
  },
];

export const SectionProofRdt = () => (
  <section className="bg-rdt-yellow px-6 py-[72px] relative overflow-hidden">
    <Sticker emoji="🌡️" className="right-4 -top-3" bg="white" />
    <Sparkle color="teal" size={32} className="top-12 left-6" />
    <div className="max-w-2xl mx-auto relative">
      <h2 className="font-krona uppercase text-rdt-deep text-center text-[24px] sm:text-[28px] leading-[1.15]">
        Kids Are Pointing to &ldquo;I&rsquo;m at a 5&rdquo; Instead of Melting
        Down.
      </h2>
      <p className="font-poppins text-rdt-ink text-[18px] mt-5 text-center leading-[1.6]">
        Here&rsquo;s what moms are saying after using the toolkit:
      </p>

      <div className="mt-8 space-y-6">
        {TESTIMONIALS.map((t) => (
          <TestimonialCard
            key={t.name}
            quote={t.quote}
            name={t.name}
            shadow={t.shadow}
          />
        ))}
      </div>
    </div>
  </section>
);

/* ============ WHO MADE THIS ============ */
export const SectionWhoMadeThisRdt = () => (
  <section className="bg-rdt-aqua px-6 py-[72px] relative overflow-hidden">
    <Sparkle color="orange" size={36} className="top-10 right-6" />
    <div className="max-w-2xl mx-auto relative">
      <div className="flex justify-center">
        <PillTag>WHO MADE THIS</PillTag>
      </div>

      <div className="mt-8 relative">
        <Sticker emoji="⭐" className="-left-3 -top-3" bg="white" />
        <PhotoBlob
          src={IMG_LINDSEY}
          alt="Lindsey Thomas with her two boys, fully in frame"
          blobColor="teal"
        />
      </div>

      <h2 className="font-krona text-rdt-deep text-[28px] leading-[1.15] mt-8">
        Hi, I&rsquo;m Lindsey.
      </h2>

      <p className="font-poppins text-rdt-ink text-[18px] mt-5 leading-[1.6]">
        I&rsquo;m an occupational therapist of 16 years and a mom to two boys
        with ADHD.
      </p>
      <p className="font-poppins text-rdt-ink text-[18px] mt-5 leading-[1.6]">
        When they were little, I did everything &ldquo;right&rdquo; and still
        ended most days with another meltdown.
      </p>

      <div className="flex flex-wrap gap-2 mt-6 justify-center">
        <Chip>Leaving the house</Chip>
        <Chip>School on a Monday</Chip>
        <Chip>Bedtime</Chip>
        <Chip>Every transition</Chip>
      </div>

      <p className="font-poppins text-rdt-ink text-[18px] mt-6 leading-[1.6]">
        The hardest stretch was ages 4 to 7, before the diagnosis and before
        school supports.
      </p>

      <div className="mt-7 flex justify-center">
        <Highlighter>
          Nobody had a plan for those years. That&rsquo;s who this toolkit is
          for.
        </Highlighter>
      </div>

      <p className="font-poppins text-rdt-ink text-[18px] mt-7 leading-[1.6]">
        I was parenting them the way you&rsquo;d parent kids without ADHD. Once
        I understood how their brains actually work, things changed.
      </p>

      <p
        className="font-gochi text-rdt-orange text-[26px] mt-6"
        style={{ transform: "rotate(-2deg)" }}
      >
        This toolkit is what I wish I&rsquo;d had back then.
      </p>

      <p className="font-poppins text-rdt-ink/80 text-[14px] mt-6 leading-[1.6]">
        I don&rsquo;t work in pediatrics. This is what I learned as a parent,
        plus my OT training and a 35-hour ADHD course, and tested in my own
        house.
      </p>

      <p className="font-krona text-rdt-deep text-[16px] mt-6">
        Lindsey Thomas, OTR/L. Founder, Modern Mom University.
      </p>
    </div>
  </section>
);

/* ============ SECTION 7: PURCHASE ============ */
const VALUE_ROWS = [
  { item: "The 90-page ADHD Survival Plan", price: "$39" },
  { item: "7 picture boards your child can point to", price: "$29" },
  { item: "4 parent tools with word-for-word scripts", price: "$19" },
];

export const SectionPurchaseRdt = ({
  onCheckout,
}: {
  onCheckout: () => void;
}) => (
  <section className="bg-rdt-deep px-6 py-[72px] relative overflow-hidden text-white">
    <Sparkle color="yellow" size={36} className="top-10 left-6" />
    <Sparkle color="yellow" size={28} className="top-1/3 right-8" />
    <div className="max-w-2xl mx-auto relative">
      <h2 className="font-krona uppercase text-white text-center text-[26px] sm:text-[28px] leading-[1.15]">
        Help your child calm down. And stop living on edge.
      </h2>

      <div className="mt-8">
        <ChunkyCard shadow="orange" className="text-rdt-ink">
          <p className="font-krona text-rdt-teal text-[18px] mb-4">
            Here&rsquo;s everything you get inside The ADHD Survival Toolkit:
          </p>
          <ul className="space-y-3 font-poppins text-rdt-ink text-[16px] leading-[1.5]">
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona shrink-0">✦</span>
              <span>
                7 picture boards that help your child notice, name and calm big
                feelings
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-orange font-krona shrink-0">✦</span>
              <span>4 parent tools with word-for-word scripts</span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-teal font-krona shrink-0">✦</span>
              <span>The 90-page ADHD Survival Plan</span>
            </li>
            <li className="flex gap-3">
              <span className="text-rdt-orange font-krona shrink-0">✦</span>
              <span>Instant download. Print tonight, use tomorrow.</span>
            </li>
          </ul>
        </ChunkyCard>
      </div>

      <p className="font-poppins text-white/90 text-[18px] mt-7 leading-[1.6]">
        So the next time...
      </p>

      <div className="mt-5 flex justify-end">
        <div
          className="max-w-[88%] bg-white border-[3px] border-rdt-teal rounded-2xl rounded-br-md px-5 py-4 font-krona text-rdt-teal text-[14px] sm:text-[16px] leading-[1.3]"
          style={{
            transform: "rotate(-1deg)",
            boxShadow: "8px 8px 0 var(--rdt-yellow)",
          }}
        >
          YOU SAY NO, AND YOU CAN SEE THE MELTDOWN COMING.
        </div>
      </div>

      <p className="font-poppins text-white/90 text-[18px] mt-6 leading-[1.6]">
        ...your child has a board to point to, and you know what to say. Not
        guessing.
      </p>

      <p className="font-poppins text-white text-[16px] mt-8 mb-4">
        What each piece would cost on its own:
      </p>

      <div className="space-y-3">
        {VALUE_ROWS.map((row) => (
          <ValueRow key={row.item} item={row.item} price={row.price} />
        ))}
        <div className="flex items-center justify-between bg-rdt-yellow border-[3px] border-rdt-ink rounded-2xl px-5 py-4">
          <span className="font-poppins font-extrabold text-rdt-ink text-[15px] sm:text-[16px]">
            Total value
          </span>
          <span className="font-krona text-rdt-ink text-[20px] sm:text-[22px] shrink-0 ml-4">
            $87
          </span>
        </div>
      </div>

      <p className="font-poppins font-semibold text-white text-[18px] mt-8">
        Total value: $87
      </p>

      <p className="font-poppins font-semibold text-white text-[18px] mt-1 mb-4">
        Yours today for only
      </p>

      <p className="font-krona font-semibold text-rdt-bright-yellow text-[48px] sm:text-[64px] leading-none">
        $27
      </p>

      <div className="mt-6">
        <div className="bg-rdt-yellow border-[3px] border-rdt-ink rounded-2xl px-5 py-4 font-poppins text-rdt-ink text-[16px] leading-[1.6]">
          One private OT session costs about $150, if you can even get in. This
          isn&rsquo;t therapy and doesn&rsquo;t replace it. It&rsquo;s something
          you can use while you wait, for less than a fifth of one session.
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center">
        <RdtButton onClick={onCheckout} label="YES, I WANT FEWER MELTDOWNS" />
      </div>

      <div className="mt-8 flex justify-center">
        <div className="chunky p-5 max-w-md flex items-start gap-4">
          <div
            className="flex items-center justify-center w-14 h-14 rounded-full border-[3px] border-rdt-ink bg-rdt-yellow shrink-0 text-2xl"
            aria-hidden="true"
          >
            🤝
          </div>
          <div>
            <p className="font-krona text-rdt-ink text-[15px] uppercase mb-2">
              The Good Fit Promise
            </p>
            <p className="font-poppins text-rdt-ink text-[15px] leading-[1.5]">
              Use it with your child for a week. If it&rsquo;s not a good fit
              for your family, email me within 14 days, tell me what you tried,
              and I&rsquo;ll refund you.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ============ THIS IS FOR YOU IF ============ */
const FOR_YOU_ITEMS = [
  "Your child is 4 to 10 and has ADHD, or you suspect it",
  "Their feelings go from 0 to 100 and take over the whole day",
  "You\u2019re tired of walking on eggshells every time you say no",
  "You want tools you can use tonight, not a 300-page book",
];

const NOT_FOR_YOU_ITEMS: React.ReactNode[] = [
  "You\u2019re looking for a diagnosis. This is education, not an evaluation.",
  "Your child is under 4. This toolkit is written for ages 4 to 10.",
  <>
    Your biggest struggle is a child who crashes, climbs and never stops moving.
    That&rsquo;s the{" "}
    <a
      href="https://sensory.modernmomuniversity.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-extrabold text-rdt-teal underline"
    >
      Sensory Seeker Survival Toolkit
    </a>
    .
  </>,
];

export const SectionForYouRdt = () => (
  <section className="bg-white px-6 py-[72px]">
    <div className="max-w-2xl mx-auto space-y-6">
      {/* For you */}
      <div className="bg-rdt-yellow rounded-3xl border-[3px] border-rdt-ink shadow-hard-teal p-6 sm:p-7">
        <h3 className="font-krona uppercase text-rdt-deep text-[20px] mb-4">
          This is for you if
        </h3>
        <ul className="space-y-3">
          {FOR_YOU_ITEMS.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                className="flex items-center justify-center w-7 h-7 rounded-full border-[2px] border-rdt-ink bg-rdt-teal text-white shrink-0 mt-0.5 text-sm"
                aria-hidden="true"
              >
                ✓
              </span>
              <span className="font-poppins text-rdt-ink text-[16px] leading-[1.5]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Not for you */}
      <div className="chunky shadow-hard-orange p-6 sm:p-7">
        <h3 className="font-krona uppercase text-rdt-deep text-[20px] mb-4">
          This isn&rsquo;t for you if
        </h3>
        <ul className="space-y-3">
          {NOT_FOR_YOU_ITEMS.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="flex items-center justify-center w-7 h-7 rounded-full border-[2px] border-rdt-ink bg-rdt-orange text-white shrink-0 mt-0.5 text-sm"
                aria-hidden="true"
              >
                ✕
              </span>
              <span className="font-poppins text-rdt-ink text-[16px] leading-[1.5]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* ============ QUESTIONS MOMS ASK ============ */
const FAQS = [
  {
    q: "What ages is this for?",
    a: "Ages 4 to 10. The boards are all pictures, so kids who can\u2019t read yet can still point.",
  },
  {
    q: "My child is 3. Will this work?",
    a: "Some of it will. Many 3-year-olds can use the Calm-Down Menu and the routine boards with your help. The number boards, like the Feelings Thermometer and Engine Meter, usually click closer to age 4. You\u2019ll grow into the rest.",
  },
  {
    q: "Is this a physical book?",
    a: "No. It\u2019s a digital download you print at home.",
  },
  {
    q: "Can I read it on my phone?",
    a: "Yes. The boards are made to be printed and hung up.",
  },
  {
    q: "Does my child need a diagnosis?",
    a: "No. If you suspect ADHD, you can start today.",
  },
  {
    q: "I don\u2019t have time to read a whole book.",
    a: "You don\u2019t have to. Start with one board tonight. Every printable has a short note at the bottom telling you how to use it.",
  },
  {
    q: "Is this medical advice?",
    a: "No. It\u2019s educational content, not medical advice, and not a substitute for care from your child\u2019s healthcare provider.",
  },
  {
    q: "How is this different from the Sensory Seeker Survival Toolkit?",
    a: (
      <>
        This one is for big feelings, meltdowns and routines. The{" "}
        <a
          href="https://sensory.modernmomuniversity.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-extrabold text-rdt-teal underline"
        >
          Sensory Seeker toolkit
        </a>{" "}
        is for the kid who crashes, climbs and never stops moving.
      </>
    ),
  },
  {
    q: "What if it doesn\u2019t work for my child?",
    a: "Use it for a week. If it\u2019s not a good fit for your family, email me at modernmomuniversity@gmail.com within 14 days, tell me what you tried, and I\u2019ll refund you.",
  },
];

export const SectionQuestionsRdt = () => (
  <section className="bg-rdt-aqua px-6 py-[72px]">
    <div className="max-w-2xl mx-auto">
      <h2 className="font-krona uppercase text-rdt-deep text-[24px] sm:text-[28px] leading-[1.15] mb-8 text-center">
        Questions moms ask
      </h2>

      <AccordionPrimitive.Root type="single" collapsible className="space-y-4">
        {FAQS.map((item, idx) => (
          <AccordionPrimitive.Item
            key={item.q}
            value={`q-${idx}`}
            className="chunky overflow-hidden"
          >
            <AccordionPrimitive.Header>
              <AccordionPrimitive.Trigger className="flex items-center justify-between w-full gap-4 p-5 text-left font-poppins font-extrabold text-rdt-deep text-[16px] sm:text-[17px] leading-[1.4] [&[data-state=open]>span]:rotate-45">
                {item.q}
                <span
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-rdt-orange text-white font-krona text-xl shrink-0 transition-transform duration-200"
                  aria-hidden="true"
                >
                  +
                </span>
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <p className="font-poppins text-rdt-ink text-[16px] leading-[1.6] px-5 pb-5">
                {item.a}
              </p>
            </AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        ))}
      </AccordionPrimitive.Root>
    </div>
  </section>
);

/* ============ FINAL CLOSE ============ */
export const SectionFinalCloseRdt = ({
  onCheckout,
}: {
  onCheckout: () => void;
}) => (
  <section className="bg-rdt-yellow px-6 py-[72px] relative overflow-hidden">
    <Sticker
      emoji="🐯"
      className="left-1/2 -translate-x-1/2 -top-3"
      bg="white"
    />
    <Sparkle color="teal" size={32} className="top-16 right-6" />
    <Sparkle color="orange" size={24} className="bottom-24 left-8" />
    <div className="max-w-2xl mx-auto text-center relative">
      <h2 className="font-krona uppercase text-rdt-ink text-[24px] sm:text-[28px] leading-[1.15]">
        The next time you say no, your child can{" "}
        <span className="text-rdt-teal">point to a number</span> instead of
        melting down.
      </h2>

      <div className="mt-6 space-y-2 font-poppins text-rdt-ink text-[18px] leading-[1.6]">
        <p>Download it in two minutes.</p>
        <p>Print the Feelings Thermometer and the Calm-Down Menu tonight.</p>
        <p>Show your child their new boards tomorrow.</p>
      </div>

      <div className="mt-8">
        <div className="relative max-w-[420px] mx-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-3 z-0 bg-rdt-teal"
            style={{ borderRadius: "42% 58% 58% 42% / 58% 42% 58% 42%" }}
          />
          <div className="relative z-10 chunky shadow-hard-ink p-3">
            <img
              src={IMG_PRODUCT}
              alt="The ADHD Survival Toolkit printables mockup"
              loading="lazy"
              className="block w-full h-auto rounded-[16px] object-contain"
            />
          </div>
        </div>
      </div>

      <p className="font-poppins font-semibold text-rdt-navy text-[16px] mt-8">
        Valued at $87. Yours today for only
      </p>

      <p className="font-krona text-rdt-ink text-[26px] mt-2">
        The ADHD Survival Toolkit | <span className="text-rdt-deep">$27</span>
      </p>

      <div className="mt-6 flex flex-col items-center">
        <RdtButton onClick={onCheckout} label="YES, I WANT FEWER MELTDOWNS" />
        <p className="font-poppins text-rdt-ink text-[15px] mt-4">
          Instant download. Print tonight.
        </p>
      </div>

      <div className="mt-8 max-w-xl mx-auto text-left">
        <p
          className="font-gochi text-rdt-deep text-[26px]"
          style={{ transform: "rotate(-2deg)" }}
        >
          P.S. Start with the Feelings Thermometer.
        </p>
        <p className="font-poppins text-rdt-ink text-[16px] mt-3 leading-[1.6]">
          Hang it on the fridge. On a calm day, ask &ldquo;What number are you
          right now?&rdquo; so your child knows it before the next big feeling.
        </p>
      </div>
    </div>
  </section>
);
