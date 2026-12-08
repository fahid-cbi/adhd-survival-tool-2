import type { ReactNode } from "react";
import { CtaButton, ImagePlaceholder, PhotoFrame } from "./SensoryUI";

type Tool = { name: string; desc: string; body: string; useWhen: string };

const CHILD_BOARDS: Tool[] = [
  {
    name: "My Engine Meter",
    desc: "so your child can show you how fast their body is going",
    body: "Tiger, rabbit, owl or sloth. Your child points to the one that matches their body, and each animal comes with what they can do next.",
    useWhen:
      "they’re bouncing off the walls before school, or melting into the couch at homework time.",
  },
  {
    name: "My Feelings Thermometer",
    desc: "catch it at a 2 or 3, before it’s a 5",
    body: "A 1 to 5 scale with a picture and a “then I can” for every level.",
    useWhen:
      "you see the warning signs and want to ask “What number are you?” instead of “What’s wrong?”",
  },
  {
    name: "My Body Clues",
    desc: "spot the meltdown before it starts",
    body: "Pictures of how a big feeling shows up in the body first: hot face, tight fists, heart pounding.",
    useWhen: "“I don’t know what’s wrong” is all you’re getting.",
  },
  {
    name: "My Calm-Down Menu",
    desc: "they pick what helps",
    body: "Pictures of real calm-down tools, like wall push-ups, blanket burrito, cold water and pinwheel breaths. Your child points to one and tries it.",
    useWhen: "they’re upset and anything YOU suggest gets an automatic no.",
  },
  {
    name: "My Morning Routine and My Bedtime Routine",
    desc: "the steps, without you repeating them",
    body: "Picture steps from waking up to shoes on, and from pajamas to lights out.",
    useWhen: "you hear yourself say “brush your teeth” for the third time.",
  },
  {
    name: "My Big Feelings Plan",
    desc: "your child’s own plan, made together on a calm day",
    body: "Their early clues, their calm spot, what helps, and the signal they’ll give you.",
    useWhen:
      "things are calm, so the plan is ready before the next hard moment.",
  },
];

const PARENT_TOOLS: Tool[] = [
  {
    name: "Before I React",
    desc: "for the moment YOU’RE about to lose it",
    body: "Notice it, pick one quick reset, and say one sentence. It also has the words to repair things if you already yelled.",
    useWhen: "your voice is rising and you know it.",
  },
  {
    name: "The Script Card",
    desc: "fewer words, lower voice",
    body: "What to say instead of what you usually say, for transitions, getting started, shutdowns and meltdowns.",
    useWhen:
      "“How many times do I have to tell you” is about to come out of your mouth.",
  },
  {
    name: "When It Feels Like Rejection",
    desc: "what to say when they say “You hate me”",
    body: "Word-for-word answers for “I’m so stupid,” “Everyone’s mad at me” and “Nobody likes me,” plus what NOT to say.",
    useWhen: "something small turns into “everyone hates me” and you freeze.",
  },
  {
    name: "The One-Week Tracker",
    desc: "know what’s actually working",
    body: "Write down what you tried each day and what happened after. At the end of the week, keep it, change it or drop it.",
    useWhen: "you want to KNOW whether it’s working instead of guessing.",
  },
];

const PEEK_CARDS = [
  {
    when: "“You hate me.”",
    you: "“I love you, all the time. I didn’t like what happened. That’s different.”",
  },
  {
    when: "“I’m so stupid.”",
    you: "“You’re not stupid. You made a mistake, and mistakes are how brains learn.”",
  },
  {
    when: "“Everyone’s mad at me.”",
    you: "“That feels huge right now. I’m not mad at you. Let’s look at what really happened.”",
  },
];

const PLAN_ITEMS = [
  "The foundation: room, movement, food and sleep",
  "Why “just do it” doesn’t work, and what gets them moving",
  "Mornings, after school, homework, screens and bedtime",
  "What to do when they still don’t",
  "Meltdowns, rejection sensitivity and worry",
  "School, 504/IEP, friends and medication",
];

const TESTIMONIALS = [
  {
    quote:
      "My son doesn’t always have the words when he’s upset, but now he walks over to the Feelings Thermometer and points. He’ll tell me “I’m at a 5” or “I’m at a 2,” and we use the Engine Meter to talk about whether his body is too fast or just right. Instead of a meltdown, we have a conversation.",
    who: "Monica, mom of a boy with ADHD, Australia",
  },
  {
    quote:
      "My son is 5 and doesn’t have an ADHD diagnosis yet, but the picture boards have been a huge help with his big emotions and meltdowns. He loves going over to the Body Clues board and telling me his heart is racing or his face feels hot, then picking something from the Calm-Down Menu. And with the morning and bedtime routines, we look at the board together instead of me reminding him of every step.",
    who: "Liz, mom of a 5-year-old, California",
  },
  {
    quote:
      "She loves the Calm Down Menu. She goes to it and picks something she can do. The Body Clues board has helped too, so she has pictures to point to for how her body is feeling.",
    who: "Sarah, mom of a 7-year-old girl",
  },
];

const VALUE_STACK = [
  { name: "The 90-page ADHD Survival Plan", value: "$39" },
  { name: "7 picture boards your child can point to", value: "$29" },
  { name: "4 parent tools with word-for-word scripts", value: "$19" },
];

function SubHead({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-serif text-2xl sm:text-3xl text-primary font-bold leading-snug text-center">
      {children}
    </h3>
  );
}

type Mock = { label: string; src?: string };

const MOCKUPS_BY_TOOL: Record<string, Mock[]> = {
  "My Engine Meter": [{ label: "My Engine Meter" }],
  "My Feelings Thermometer": [{ label: "My Feelings Thermometer" }],
  "My Body Clues": [{ label: "My Body Clues" }],
  "My Calm-Down Menu": [{ label: "My Calm-Down Menu" }],
  "My Morning Routine and My Bedtime Routine": [
    { label: "My Morning Routine" },
    { label: "My Bedtime Routine" },
  ],
  "My Big Feelings Plan": [{ label: "My Big Feelings Plan" }],
  "Before I React": [{ label: "Before I React" }],
  "The Script Card": [{ label: "The Script Card" }],
  "The One-Week Tracker": [{ label: "The One-Week Tracker" }],
};

function Mockup({ label, src }: Mock) {
  const size = "mx-auto w-4/5 max-w-[360px]";
  if (src) {
    return (
      <img
        src={src}
        alt={`${label} printable`}
        loading="lazy"
        className={`${size} h-auto rounded-md shadow-xs`}
      />
    );
  }
  return (
    <ImagePlaceholder
      label={`PHOTO COMING: ${label} mockup`}
      className={size}
    />
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const mockups = MOCKUPS_BY_TOOL[tool.name];
  return (
    <div className="bg-white border border-accent/30 p-6 shadow-md space-y-3">
      <h4 className="font-serif text-xl sm:text-2xl text-primary font-bold leading-snug">
        {tool.name}:
        <span className="block font-normal text-base sm:text-lg text-primary/80 pt-1">
          {tool.desc}
        </span>
      </h4>
      {mockups && (
        <div
          className={`grid gap-4 ${mockups.length > 1 ? "sm:grid-cols-2" : ""}`}
        >
          {mockups.map((m) => (
            <Mockup key={m.label} {...m} />
          ))}
        </div>
      )}
      <p className="text-base text-foreground/90 leading-relaxed">
        {tool.body}
      </p>
      <p className="text-base text-foreground/90 leading-relaxed">
        <span className="font-semibold text-primary">Use it when:</span>{" "}
        {tool.useWhen}
      </p>
    </div>
  );
}

export function SectionWhatsInside({
  kidBoardsImage,
  feelingsThermometerPhoto,
}: {
  kidBoardsImage: string;
  feelingsThermometerPhoto?: string;
}) {
  return (
    <section className="bg-picture-band py-12 sm:py-16 px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug">
            Hard moments get a whole lot easier when your child can point and
            you already know what to say.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
            Here&rsquo;s what&rsquo;s inside The ADHD Survival Toolkit:
          </p>
        </div>

        <div className="space-y-6">
          <SubHead>FOR YOUR CHILD: 7 PICTURE BOARDS</SubHead>
          <img
            src={kidBoardsImage}
            alt="ADHD Survival Toolkit picture boards for your child"
            loading="lazy"
            className="w-full h-auto object-contain mx-auto"
          />
          <div className="grid sm:grid-cols-2 gap-6">
            {CHILD_BOARDS.map((tool) => (
              <div key={tool.name} className="space-y-4">
                <ToolCard tool={tool} />
                {tool.name === "My Feelings Thermometer" &&
                  feelingsThermometerPhoto && (
                    <PhotoFrame
                      src={feelingsThermometerPhoto}
                      alt="Young boy pointing to level 5 on the My Feelings Thermometer printable"
                    />
                  )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <SubHead>FOR YOU: 4 PARENT TOOLS</SubHead>
          <div className="grid sm:grid-cols-3 gap-6">
            {PARENT_TOOLS.slice(0, 3).map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>

          <div className="space-y-5">
            <h3 className="font-serif text-xl sm:text-2xl text-primary font-bold text-center">
              The exact words for “You hate me,” so you’re not stuck freezing.
            </h3>
            <Mockup label="When It Feels Like Rejection" />
            <div className="grid sm:grid-cols-3 gap-6">
              {PEEK_CARDS.map((card) => (
                <div
                  key={card.when}
                  className="bg-white border border-accent/30 p-6 shadow-md space-y-4"
                >
                  <p className="text-base sm:text-lg text-rust font-semibold leading-snug">
                    When they say: {card.when}
                  </p>
                  <p className="text-base sm:text-lg text-primary font-semibold leading-snug">
                    You say: {card.you}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-center text-sm sm:text-base text-foreground/80">
              From <em>When It Feels Like Rejection</em>, one of 11 printables
              inside.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <ToolCard tool={PARENT_TOOLS[3]} />
          </div>
        </div>

        <div className="space-y-6">
          <SubHead>
            THE 90-PAGE ADHD SURVIVAL PLAN: for every hard part of the day
          </SubHead>
          <p className="max-w-3xl mx-auto text-base sm:text-lg leading-relaxed text-foreground/90">
            Every topic covers what it looks like, why it happens, what to do,
            and the exact words to say. It includes:
          </p>
          <ul className="max-w-2xl mx-auto space-y-3 text-base sm:text-lg text-foreground/90 pl-2">
            {PLAN_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-accent shrink-0 mt-1" aria-hidden="true">
                  ◆
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="max-w-3xl mx-auto text-base sm:text-lg text-foreground/90 text-center">
            <span className="font-semibold text-primary">Use it when:</span> you
            want to understand what&rsquo;s going on, not just get through
            tonight.
          </p>
          <div className="max-w-2xl mx-auto border-2 border-accent bg-white/80 p-5 text-center shadow-xs">
            <p className="text-base text-foreground/90">
              Print on cardstock and slide them into sheet protectors. Your
              child points, you wipe and reuse.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionProof({ familyImage }: { familyImage: string }) {
  return (
    <section className="bg-cream py-12 sm:py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug">
            Kids Are Pointing to &ldquo;I&rsquo;m at a 5&rdquo; Instead of
            Melting Down.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
            Here&rsquo;s what moms are saying after using the toolkit:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.who}
              className="bg-white border border-accent/30 rounded-xl shadow-md p-6 flex flex-col gap-4"
            >
              <span
                className="font-serif text-5xl leading-none text-accent select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <blockquote className="text-base leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="text-sm text-primary font-semibold">
                &mdash; {t.who}
              </figcaption>
              <ImagePlaceholder
                label="CUSTOMER PHOTO COMING"
                className="mt-auto"
              />
            </figure>
          ))}
        </div>

        <div className="space-y-8">
          <SubHead>Who made this</SubHead>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <img
              src={familyImage}
              alt="Lindsey Thomas and her two boys"
              loading="lazy"
              className="w-full h-auto object-cover rounded-xl shadow-lg"
            />
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-foreground/90">
              <p>
                Hi, I&rsquo;m Lindsey. I&rsquo;m an occupational therapist of 16
                years and a mom to two boys with ADHD. When they were little, I
                did everything &ldquo;right&rdquo; and still ended most days
                standing in the wreckage of another meltdown. Leaving the house,
                school on a Monday, bedtime. Every transition.
              </p>
              <p>
                The hardest stretch was ages 4 to 7, before the diagnosis and
                before school supports were in place. Nobody had a plan for that
                window. That&rsquo;s the gap this toolkit is built for.
              </p>
              <p>
                I was using a neurotypical playbook for neurodivergent kids.
                Once I understood how their brains actually work, things
                changed. This toolkit is what I wish someone had handed me.
              </p>
              <p>
                I don&rsquo;t work in pediatrics. This is what I learned as a
                parent, filtered through my OT training and a 35-hour ADHD
                course, and tested in my own house.
              </p>
              <p className="text-sm sm:text-base text-primary font-semibold pt-1">
                Lindsey Thomas, OTR/L. Founder, Modern Mom University.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionPurchase({ onCheckout }: { onCheckout: () => void }) {
  return (
    <section className="bg-navy-band py-12 sm:py-16 px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold leading-snug">
            Let&rsquo;s get the reminding off your plate.
          </h2>
          <p className="text-base sm:text-lg text-white/85">
            Here&rsquo;s everything you get inside The ADHD Survival Toolkit:
          </p>
        </div>

        <ul className="space-y-3 text-base sm:text-lg text-white/90">
          {[
            "7 picture boards your child can point to",
            "4 parent tools with word-for-word scripts",
            "The 90-page ADHD Survival Plan",
            "Instant download. Print tonight, use tomorrow morning.",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                className="text-accent font-bold shrink-0"
                aria-hidden="true"
              >
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="text-base sm:text-lg leading-relaxed text-white/85">
          So the next time it&rsquo;s &ldquo;shoes on&rdquo; for the sixth time,
          or &ldquo;everyone hates me&rdquo; out of nowhere, you&rsquo;re
          pointing to a board and using words you already have. Not guessing.
        </p>

        <div className="space-y-4">
          <p className="text-center text-sm sm:text-base text-white/80">
            What each piece would cost on its own:
          </p>
          {VALUE_STACK.map((item) => (
            <div
              key={item.name}
              className="bg-white border-l-4 border-accent p-5 sm:p-6 shadow-md flex items-center justify-between gap-4"
            >
              <p className="font-serif text-xl sm:text-2xl text-primary font-semibold leading-snug text-left">
                {item.name}
              </p>
              <div className="text-right shrink-0">
                <p className="font-serif font-bold text-[30px] text-accent leading-none">
                  {item.value}
                </p>
                <p className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-accent/70 font-semibold pt-1">
                  Value
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center space-y-2 pt-2">
          <p className="font-serif italic text-lg sm:text-xl text-white/80">
            Yours today, all together:
          </p>
          <p className="font-serif text-[80px] text-white font-bold leading-none">
            $27
          </p>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-white/85 text-center">
          One private OT session costs about $150, if you can even get in. This
          isn&rsquo;t therapy and doesn&rsquo;t replace it. It fills the gap
          while you wait: picture boards your child can use today, and a plan
          from morning to bedtime you can start tonight. All for less than a
          fifth of one session.
        </p>

        <div className="flex flex-col items-center gap-4 pt-2">
          <CtaButton onClick={onCheckout} />
          <p className="text-sm text-white/80 text-center leading-relaxed max-w-xl">
            <span className="font-semibold text-white">
              The Good Fit Promise:
            </span>{" "}
            Use it with your child for a week. If it&rsquo;s not a good fit for
            your family, email me within 14 days, tell me what you tried, and
            I&rsquo;ll refund you.
          </p>
        </div>
      </div>
    </section>
  );
}
