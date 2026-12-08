import {
  ArrowRight,
  ClipboardList,
  Video,
  FileText,
  ListChecks,
  Calendar,
  ChevronDown,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const painPoints = [
  "I've read the books and followed the accounts, and nothing has actually changed at home.",
  "Every morning is a battle and by bedtime I'm running on nothing.",
  "I can see something is going on with my child, but I can't figure out what it is.",
  "I'm tired of guessing what to try next and hoping it sticks.",
];

const included = [
  {
    icon: ClipboardList,
    title: "Pre-Call Intake",
    desc: "A short form beforehand so we spend our time on strategy, not backstory.",
  },
  {
    icon: Video,
    title: "75-Minute Live Zoom Session",
    desc: "One focused conversation where we look at what's actually happening.",
  },
  {
    icon: FileText,
    title: "Personalized Written Roadmap",
    desc: "A clear, written plan built around your specific child and your real life.",
  },
  {
    icon: ListChecks,
    title: "Next Steps for This Week",
    desc: "A few things you can start right away — not a wall of theory.",
  },
];

const steps = [
  { n: "01", text: "Book and pay — your spot is held the moment you confirm." },
  { n: "02", text: "Complete the intake form so the call starts ready." },
  { n: "03", text: "Show up to your Zoom call. We do the rest together." },
];

const faqs = [
  {
    q: "Is this therapy or a diagnosis?",
    a: "No. This is a consultation, not a medical or occupational therapy service, and it won't result in a diagnosis. We're looking at patterns in behavior through a nervous system and OT-informed lens to help you understand what may be going on and what to try next. Nothing here replaces care from your child's healthcare provider.",
  },
  {
    q: "What ages is this for?",
    a: "This is built for moms of kids whose behavior feels big, unpredictable, or hard to get ahead of — typically school-age children. If you're not sure whether it fits your situation, the intake form gives me what I need to make sure the call is useful for you.",
  },
  {
    q: "What if I can't make my time?",
    a: "Life with kids happens. You can reschedule once to another available slot as long as you let me know at least 24 hours ahead. Details are in your confirmation email.",
  },
  {
    q: "Can my partner join?",
    a: "Yes. If a co-parent or partner is part of the day-to-day, they're welcome to sit in on the Zoom call. One booking covers the two of you.",
  },
  {
    q: "What happens after the call?",
    a: "Within a few days you'll receive your personalized written roadmap and your specific next steps. After that, the plan is yours to run with — there's no further obligation.",
  },
];

export default function Consultation() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20">
      {/* Logo only — no nav */}
      <header className="relative z-20 pt-8 px-6">
        <div className="max-w-5xl mx-auto flex justify-center">
          <img
            src="https://vibe.filesafe.space/1791786433923042602/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png"
            alt="Modern Mom University Logo"
            className="h-14 md:h-16 object-contain"
          />
        </div>
      </header>

      {/* 1. Hero */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center pt-16 pb-32 animate-in fade-in duration-1000">
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <img
            src="https://storage.googleapis.com/msgsndr/xWSBzdJJ6NYTrKHfisEx/media/0110b707-9ec3-4485-a4a0-97ba3fea04a9.jpg"
            alt="Family walking in a field at sunset"
            className="w-full h-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center animate-in slide-in-from-bottom-4 duration-1000 delay-150">
          <span className="inline-block text-xs tracking-widest uppercase text-accent font-medium border border-accent/40 px-4 py-1.5 mb-8">
            Limited Spots Available
          </span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight text-primary mb-6">
            Some days you don't recognize your own child, and you can't figure
            out why.
          </h1>
          <p className="text-lg md:text-xl text-primary/90 max-w-xl mx-auto font-light leading-relaxed mb-10">
            The Behavior + Regulation Roadmap is a 75-minute 1:1 Zoom
            consultation where we look at what's actually happening in your
            child's nervous system — and leave with a plan built for them.
          </p>
          <a href="#book">
            <Button className="h-13 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 tracking-wide text-base">
              Book Your Spot — $350
            </Button>
          </a>
        </div>
      </section>

      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* 2. You've tried everything */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
            You've tried everything
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
            And you're still saying things like this.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {painPoints.map((p, i) => (
            <div
              key={i}
              className="bg-card/40 border border-border/50 hover:border-accent/40 hover:bg-card/70 p-8 rounded-sm transition-all duration-300"
            >
              <p className="text-lg text-primary/80 font-light leading-relaxed">
                "{p}"
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* 3. What this actually is */}
      <section className="bg-primary/5 py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
              What this actually is
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
              Not another strategy list. A real look at your child.
            </h2>
          </div>
          <div className="space-y-6 text-left">
            <p className="text-lg text-primary/80 font-light leading-relaxed">
              We look at your child's behavior through a nervous system and
              occupational therapy lens — not as a behavior problem to fix, but
              as information about what their body and brain are asking for.
            </p>
            <p className="text-lg text-primary/80 font-light leading-relaxed">
              Together we find the pattern underneath the meltdowns, the
              shutdowns, the chaos, the resistance. The thing that ties it all
              together and that you probably can't see from inside of it.
            </p>
            <p className="text-lg text-primary/80 font-light leading-relaxed">
              Then we build a plan. Not a generic one — one made for your
              specific child, in your actual home, with your actual mornings.
              You leave knowing what to try, why you're trying it, and what to
              watch for.
            </p>
          </div>
        </div>
      </section>

      {/* 4. What's included */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
            What's included
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
            Everything you need to make the time count.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {included.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col sm:flex-row gap-6 bg-card/40 border border-border/50 hover:border-accent/40 hover:bg-card/70 p-8 rounded-sm transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center shrink-0 transition-colors">
                <Icon
                  className="w-6 h-6 text-primary group-hover:text-accent transition-colors"
                  strokeWidth={1.5}
                />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-xl text-primary mb-2">
                  {title}
                </h3>
                <p className="text-primary/70 font-light leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* 5. How it works */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
            How it works
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
            Three steps. That's the whole thing.
          </h2>
        </div>
        <div className="space-y-8">
          {steps.map(({ n, text }) => (
            <div key={n} className="flex items-start gap-6">
              <span className="font-serif text-3xl text-accent shrink-0 leading-none">
                {n}
              </span>
              <p className="text-lg text-primary/80 font-light leading-relaxed pt-1">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* 6. About Lindsey */}
      <section className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src="https://vibe.filesafe.space/1791786433923042602/attachments/9a27ab8c-d0df-4f2f-ba07-f15fdf49d528.jpg"
            alt="Lindsey, founder of Modern Mom University"
            className="w-full h-[580px] object-cover rounded-sm shadow-xl object-top"
          />
        </div>
        <div className="space-y-6">
          <p className="text-xs tracking-widest uppercase text-accent font-medium">
            Meet Lindsey
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
            Hi, I'm Lindsey.
          </h2>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            I'm an occupational therapist and a mom raising two very different
            boys with ADHD and sensory needs.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            One of my boys tends to need less sensory input and more quiet. The
            other seeks movement, noise, touch, and input all day long. What
            helped one could completely overwhelm the other.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            Even with my OT background, I spent years asking the same questions
            so many parents ask: Why is my child doing this? What do they need?
            How can I help?
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            I built this consultation because the one thing that actually moved
            the needle for my family was sitting down, looking at the whole
            picture, and getting a plan that fit <em>my</em> child — not someone
            else's. That's what I want to give you.
          </p>
        </div>
      </section>

      {/* 7. Booking section */}
      <section id="book" className="bg-primary/5 py-24 scroll-mt-8">
        <div className="max-w-3xl mx-auto px-6 text-center mb-12">
          <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
            Booking
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-6">
            Claim One of the Limited Spots
          </h2>
          <p className="text-lg text-primary/80 font-light leading-relaxed max-w-xl mx-auto">
            Choose a time that works for you below. Once you book, you'll get
            the intake form and your Zoom link right away.
          </p>
        </div>

        {/* Clean container for calendar embed */}
        <div className="max-w-3xl mx-auto px-6">
          <div
            id="calendar-embed"
            className="w-full bg-card/60 border border-border/50 rounded-sm shadow-md overflow-hidden"
          >
            <iframe
              src="https://link.m4suite.com/widget/booking/28p5rqm7zOvChPjib08J"
              allow="payment"
              style={{
                width: "100%",
                border: "none",
                minHeight: "880px",
                display: "block",
              }}
              scrolling="auto"
              id="28p5rqm7zOvChPjib08J_1786977315913"
              title="Schedule Your 1:1 Consultation"
            />
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* 8. FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
            Questions
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
            Before you book.
          </h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map(({ q, a }, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-b border-border/50"
            >
              <AccordionTrigger className="font-serif text-lg md:text-xl text-primary text-left hover:text-accent transition-colors py-6">
                {q}
              </AccordionTrigger>
              <AccordionContent className="text-primary/70 font-light leading-relaxed text-base pb-6">
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* 9. Closing CTA */}
      <section className="bg-primary/5 py-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <ChevronDown
            className="w-6 h-6 text-accent mx-auto mb-6 rotate-180"
            strokeWidth={1.5}
          />
          <h2 className="font-serif text-3xl md:text-4xl text-primary leading-tight mb-6">
            If you've been waiting for a sign, this is it.
          </h2>
          <p className="text-lg text-primary/80 font-light leading-relaxed mb-10">
            There are a limited number of spots, and when they're gone, they're
            gone. I'd love for one of them to be yours.
          </p>
          <a href="#book">
            <Button className="h-13 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 tracking-wide text-base">
              Book Your Spot — $350 <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
