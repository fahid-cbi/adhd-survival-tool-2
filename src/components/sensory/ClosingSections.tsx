import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { CtaButton } from "./SensoryUI";

const FOR_YOU = [
  "Your child is 4 to 10 and has ADHD, or you suspect it",
  "You’re tired of repeating yourself and ending the day in a fight",
  "You want tools you can use tonight, not a 300-page book",
];

const NOT_FOR_YOU = [
  "You’re looking for a diagnosis. This is education, not an evaluation.",
  "Your child is under 4. This toolkit is written for ages 4 to 10.",
  "Your biggest struggle is a child who crashes, climbs and never stops moving. That’s the Sensory Seeker Survival Toolkit.",
];

const FAQS = [
  {
    q: "What ages is this for?",
    a: "Ages 4 to 10. The boards are all pictures, so kids who can’t read yet can still point.",
  },
  {
    q: "Is this a physical book?",
    a: "No. It’s a digital download you print at home.",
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
    q: "I don’t have time to read a whole book.",
    a: "You don’t have to. Start with one board tonight. Every printable has a short note at the bottom telling you how to use it.",
  },
  {
    q: "Is this medical advice?",
    a: "No. It’s educational content, not medical advice, and not a substitute for care from your child’s healthcare provider.",
  },
  {
    q: "How is this different from the Sensory Seeker Survival Toolkit?",
    a: "This one is for focus, routines and big feelings. The Sensory Seeker toolkit is for the kid who crashes, climbs and never stops moving.",
  },
  {
    q: "What if it doesn’t work for my child?",
    a: "Use it for a week. If it’s not a good fit for your family, email me at modernmomuniversity@gmail.com within 14 days, tell me what you tried, and I’ll refund you.",
  },
];

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white border border-accent/30 p-6 sm:p-8 shadow-md space-y-4">
      <h3 className="font-serif text-2xl text-primary font-bold">{title}</h3>
      <ul className="space-y-3 text-base text-foreground/90">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="text-accent shrink-0 mt-1" aria-hidden="true">
              ◆
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SectionWhoItsFor() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-8 sm:py-12">
      <div className="grid sm:grid-cols-2 gap-6">
        <ListCard title="This is for you if" items={FOR_YOU} />
        <ListCard title="This isn’t for you if" items={NOT_FOR_YOU} />
      </div>
    </section>
  );
}

export function SectionQuestions() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 space-y-6">
      <div className="text-center">
        <h2 className="font-serif text-3xl sm:text-5xl text-primary font-bold leading-snug">
          Questions moms ask.
        </h2>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-2">
        {FAQS.map((item, idx) => (
          <AccordionItem
            key={item.q}
            value={`q-${idx}`}
            className="bg-white border border-accent/25 px-4 rounded-lg shadow-sm"
          >
            <AccordionTrigger className="text-left font-serif text-lg sm:text-xl text-primary font-semibold hover:no-underline py-4">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-base text-foreground/90 leading-relaxed pb-4">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function SectionLastCall({
  onCheckout,
  productImage,
}: {
  onCheckout: () => void;
  productImage: string;
}) {
  return (
    <section className="bg-navy-band py-14 sm:py-20 px-6">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <h2 className="font-serif text-3xl sm:text-5xl text-white font-bold leading-snug">
          Tomorrow morning, &ldquo;shoes on&rdquo; can be a picture by the door
          instead of your sixth reminder.
        </h2>

        <p className="text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl mx-auto">
          Download it in two minutes. Print the Morning Routine and the Engine
          Meter tonight. Try them before school tomorrow.
        </p>

        <img
          src={productImage}
          alt="ADHD Survival Toolkit printables"
          loading="lazy"
          className="w-full max-w-md h-auto object-contain mx-auto"
        />

        <p className="font-serif text-2xl sm:text-3xl text-white font-bold">
          The ADHD Survival Toolkit | $27
        </p>

        <div className="space-y-3 pt-2">
          <CtaButton onClick={onCheckout} />
          <p className="text-xs sm:text-sm text-white/70 font-normal pt-1">
            Instant download. Print tonight.
          </p>
        </div>

        <p className="text-[19px] text-white italic max-w-xl mx-auto pt-2 leading-relaxed">
          <span className="text-accent font-bold not-italic">P.S.</span> Start
          with the Engine Meter. Hang it on the fridge and ask &ldquo;Which
          animal are you right now?&rdquo; before you say anything else.
        </p>
      </div>
    </section>
  );
}
