import { GoldLabel, GoldDivider } from "@/components/sensory/SensoryUI";

const DOWNLOAD_URL =
  "https://drive.google.com/file/d/1n-cr77HvVKhLzVEzEBNfGlGSbmSKJ-PN/view?usp=sharing";

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-picture-band text-foreground font-sans selection:bg-accent/20 flex flex-col">
      <section className="bg-picture-band pt-12 pb-16 sm:pb-24 px-6 flex-1 flex flex-col items-center justify-center text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Emblem — matches the hero emblem */}
          <div className="flex justify-center pb-3">
            <div className="w-20 h-20 sm:w-24 sm:h-24 overflow-hidden">
              <img
                src="https://vibe.filesafe.space/1791786433923042602/attachments/1be7a80e-4709-4056-b2ad-21f7dc5a7698.jpg"
                alt="Modern Mom University Emblem"
                className="h-full w-auto max-w-none object-cover object-left"
              />
            </div>
          </div>

          <GoldLabel>THANK YOU</GoldLabel>

          <h1 className="font-serif text-3xl sm:text-5xl text-primary font-bold leading-snug">
            Your ADHD Survival Toolkit is ready.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-foreground/90 max-w-xl mx-auto">
            Download your 90-page guide and 11 printables below. Print the
            picture boards tonight and hang them where the hard moments happen.
          </p>

          <div className="pt-4">
            <a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta inline-block"
            >
              Download The ADHD Survival Toolkit for Parents PDF
            </a>
          </div>

          <p className="text-sm text-foreground/70 pt-1">
            Opens the PDF in a new tab. Save it, print it, and keep it on your
            phone.
          </p>

          {/* Order bump note */}
          <div className="mt-6 max-w-xl mx-auto rounded-lg border border-accent/30 bg-background/60 px-5 py-4 text-left">
            <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
              <span className="font-semibold text-primary">
                Added the order bump?
              </span>{" "}
              You&rsquo;ll get that PDF link sent to your email. Check your
              inbox &mdash; and your spam folder, just in case.
            </p>
          </div>

          <div className="text-left space-y-3 pt-4 max-w-xl mx-auto">
            <p className="font-serif text-xl sm:text-2xl text-primary font-bold leading-snug">
              Start with Find It Fast.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-foreground/90">
              Open the guide tonight, find today&rsquo;s hardest moment, and try
              one tool tomorrow morning. The Engine Meter is the easiest place
              to start &mdash; print it, hang it on the fridge, and watch your
              child start pointing instead of exploding.
            </p>
          </div>
        </div>
      </section>

      <GoldDivider />

      <footer className="py-10 px-6 border-t border-accent/25 bg-background text-center text-xs text-foreground/70 space-y-3">
        <p className="max-w-3xl mx-auto leading-relaxed">
          The ADHD Survival Toolkit for Parents is educational content, not
          medical advice, and is not a substitute for care from your
          child&apos;s healthcare provider. &copy; Modern Mom University. Follow
          @modernmomuniversity.
        </p>
      </footer>
    </div>
  );
}
