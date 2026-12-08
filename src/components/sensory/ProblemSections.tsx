import { CtaButton } from "./SensoryUI";
import { TapToZoomImage } from "./TapToZoomImage";

const WANTS = [
  "Point to the morning board instead of saying “shoes on” for the sixth time",
  "Hear “I’m at a 3” before it turns into a full meltdown at a 5",
  "Know exactly what to say when your child says “You hate me”",
  "Stop ending the night yelling, then lying awake feeling guilty",
  "Have an actual conversation where the meltdown used to be",
];

const TOOLKIT_BENEFITS = [
  "Give your child a way to tell you how they feel, even when their words go offline",
  "Hand the morning and bedtime steps to a board, so you stop repeating them",
  "Know what to do next, depending on whether they’re at a 2 or a 5",
  "Answer “Everyone hates me” with words that help, instead of freezing",
  "Track what works for one week, then keep it, change it or drop it",
];

export function SectionProblem() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 space-y-6">
      <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug text-center">
        If getting out the door keeps turning into &ldquo;shoes on&rdquo; six
        times and then yelling, here&rsquo;s what&rsquo;s getting in the way.
      </h2>

      <div className="space-y-4 text-base sm:text-lg leading-relaxed text-foreground/90">
        <p>You ask nicely. &ldquo;Shoes on, buddy.&rdquo;</p>
        <p>Nothing.</p>
        <p>
          You say it again. And again. By the sixth time, you&rsquo;re yelling.
          Then the meltdown hits, and now you&rsquo;re both late.
        </p>
        <p>
          You&rsquo;ve tried the charts. You&rsquo;ve counted to three.
          You&rsquo;ve taken the tablet.
        </p>
        <p>
          Your child can even tell you the rule, word for word. And still not
          follow it two minutes later.
        </p>
        <p>
          Then something tiny goes wrong and they say, &ldquo;Everyone hates
          me.&rdquo; You freeze, because you don&rsquo;t know what to say.
        </p>
        <p>
          That night you replay it, and promise yourself tomorrow will be
          different.
        </p>
        <p>
          And the help you&rsquo;re waiting for? The OT wait list is long.
          School says they don&rsquo;t qualify for support. Or they&rsquo;re too
          young for a diagnosis, so nobody can tell you anything yet.
          You&rsquo;re stuck in the gap, figuring it out alone.
        </p>
        <p className="font-serif text-xl sm:text-2xl text-primary font-bold leading-snug">
          Here&rsquo;s what nobody told you: ADHD isn&rsquo;t a knowing problem.
          It&rsquo;s a doing problem.
        </p>
        <p>
          Your child doesn&rsquo;t need a 15th reminder. They need the steps and
          the feelings somewhere they can SEE them, right in the moment. And you
          need the words ready before you&rsquo;re the one melting down.
        </p>
        <p>
          There&rsquo;s a reason it comes out as hitting, throwing and wrecking
          their room. The part of the brain that helps kids stop, think and use
          their words is still developing in every young child. In kids with
          ADHD, brain scans show it matures about 3 years later.* So when a
          feeling gets big, it comes out through their body, not their words.
        </p>
        <p>
          That&rsquo;s why pictures work. Your child can point to the tiger or
          the 5 when the words aren&rsquo;t there yet. And after the explosion,
          the boards give you a way back to each other. &ldquo;What number were
          you at? What was your body feeling?&rdquo; They point. You talk.
        </p>
        <p>
          This matters most at home. Kids fall apart where they feel safest, and
          that&rsquo;s with you. School OT only works on school goals. And lots
          of kids, especially girls, hold it together all day. The teacher says,
          &ldquo;She&rsquo;s such a sweet girl. Such a good helper.&rdquo; Then
          she walks in your door and she&rsquo;s a whole different kid. The
          meltdowns at home don&rsquo;t mean you&rsquo;re doing it wrong. They
          mean you&rsquo;re their safe place.
        </p>
      </div>

      <p className="text-xs text-foreground/70 leading-relaxed pt-4 border-t border-accent/25">
        *
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/18024590/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-primary"
        >
          Shaw et al., PNAS, 2007
        </a>
        . In kids with ADHD, the brain&rsquo;s outer layer, especially the front
        areas that handle attention and planning, reached its peak thickness
        about 3 years later than in other kids.
      </p>
    </section>
  );
}

export function SectionWantYou() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 space-y-6">
      <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug text-center">
        You want calmer days with your child. And you want them without being
        the one who has to remember, repeat and referee every single thing.
      </h2>

      <div className="bg-white border border-accent/30 p-6 sm:p-8 shadow-md space-y-4">
        <p className="font-serif text-xl text-primary font-bold">
          You want to:
        </p>
        <ul className="space-y-3 text-base sm:text-lg text-foreground/90">
          {WANTS.map((item) => (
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
      </div>
    </section>
  );
}

export function SectionMeetToolkit({
  onCheckout,
  galleryImage,
}: {
  onCheckout: () => void;
  galleryImage: string;
}) {
  return (
    <section className="max-w-3xl mx-auto px-6 py-8 sm:py-12 space-y-6">
      <div className="text-center space-y-3">
        <h2 className="font-serif text-2xl sm:text-4xl text-primary font-bold leading-snug">
          Calmer days start when the reminding lives on the fridge, not in your
          voice.
        </h2>
        <h3 className="font-serif text-xl sm:text-2xl text-primary font-bold">
          Meet The ADHD Survival Toolkit.
        </h3>
      </div>

      <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
        The ADHD Survival Toolkit is a printable toolkit for parents of kids
        ages 4 to 10 with ADHD, or suspected ADHD. It helps you get through
        meltdowns, mornings, homework and bedtime with less repeating and less
        yelling. It comes with picture boards your child points to, script cards
        that give you the exact words, and a 90-page plan for every hard part of
        the day.
      </p>

      <TapToZoomImage
        src={galleryImage}
        alt="All 11 ADHD Survival Toolkit printables for your child and for you"
        className="w-full h-auto object-contain mx-auto"
      />

      <div className="space-y-4">
        <p className="font-serif text-xl text-primary font-bold">
          With the toolkit, you&rsquo;ll be able to:
        </p>
        <ul className="space-y-3 text-base sm:text-lg text-foreground/90">
          {TOOLKIT_BENEFITS.map((item) => (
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
      </div>

      <div className="flex justify-center pt-2">
        <CtaButton onClick={onCheckout} />
      </div>
    </section>
  );
}
