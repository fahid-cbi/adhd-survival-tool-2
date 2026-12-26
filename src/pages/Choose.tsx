import { ArrowLeft } from "lucide-react";
import { useNavigate } from "@/lib/router-compat";
import { appendAttributionToUrl } from "@/lib/attribution";
import { Button } from "@/components/ui/button";
import { CopyrightYear } from "@/components/CopyrightYear";

// Brand + product assets
const LOGO_URL =
  "https://vibe.filesafe.space/1781129704271182437/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png";
const TOOLKIT_COVER =
  "https://vibe.filesafe.space/1791786433923042602/attachments/e11dc13d-b964-4272-a119-b748bed3aad0.png";
const SCHOOL_PACK_COVER =
  "https://vibe.filesafe.space/1791786433923042602/attachments/cc1041e3-d086-43b0-8816-ae95456eb61f.png";

const TOOLKIT_CHECKOUT =
  "https://link.m4suite.com/payment-link/6aac2de9f426560dbc2f0d63";
const SCHOOL_PACK_CHECKOUT =
  "https://link.m4suite.com/payment-link/6ac7faf2075ea22a20cdd3b6";

const GoldDiamond = () => (
  <span className="inline-block text-accent shrink-0 text-xs select-none">
    ◆
  </span>
);

const GoldRule = ({ className = "" }: { className?: string }) => (
  <div className={`w-12 h-0.5 bg-accent ${className}`} />
);

const toolkitIncludes = [
  "Clear explanations of sensory-seeking behavior",
  "Heavy-work and movement ideas that fit real family life",
  "After-school decompression and bedtime routines",
  "Printable pack: quick-reference guide, tracker, prep plan, bedtime builder & daily input menu",
];

const schoolPackIncludes = [
  "Teacher communication templates (letter + email)",
  "Student “All About Me” profile form",
  "Classroom break board — “Move My Body” / “Calm My Body”",
  "School conversation starters & school-to-home progress notes",
  "Coach & activity leader note for sports and extra-curriculars",
  "Everything in the Sensory Seeker Survival Toolkit",
];

export default function Choose() {
  const navigate = useNavigate();

  // Carry stored utm_*/tid onto the outbound payment link so the CRM matches
  // the existing contact instead of creating a duplicate.
  const openCheckout = (url: string) =>
    window.open(appendAttributionToUrl(url), "_blank", "noopener,noreferrer");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20">
      {/* BRAND HEADER */}
      <header className="pt-8 pb-4 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary/60 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <img
            src={LOGO_URL}
            alt="Modern Mom University"
            className="h-10 md:h-14 object-contain drop-shadow-sm"
          />
          <span className="w-10 md:w-16" aria-hidden />
        </div>
      </header>

      {/* PAGE INTRO */}
      <section className="px-6 pb-10 md:pb-14 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs tracking-[0.25em] uppercase text-accent font-semibold block">
            Choose your toolkit
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-primary font-medium leading-tight">
            Which version do you need?
          </h1>
          <GoldRule className="mx-auto" />
          <p className="text-base md:text-lg text-primary/75 font-light leading-relaxed">
            Both start with the same toolkit. The School Pack adds everything
            you need to bring sensory support into the classroom, practice, and
            care settings.
          </p>
        </div>
      </section>

      {/* TWO CONTAINERS */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8">
          {/* LEFT — TOOLKIT ONLY */}
          <div className="flex flex-col bg-card border border-accent/25 rounded-sm shadow-xs overflow-hidden">
            <div className="bg-background/60 p-6 border-b border-accent/15 flex items-center justify-center">
              <div className="relative w-full max-w-[240px]">
                <div className="absolute -inset-1 bg-accent/15 blur-xl rounded-full" />
                <img
                  src={TOOLKIT_COVER}
                  alt="The Sensory Seeker Survival Toolkit cover"
                  className="relative w-full aspect-[3/4] object-contain rounded-sm shadow-md"
                />
              </div>
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow space-y-5">
              <div className="space-y-3">
                <span className="text-xs tracking-[0.2em] uppercase text-accent font-semibold">
                  The toolkit
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-primary font-medium leading-tight">
                  The Sensory Seeker Survival Toolkit
                </h2>
                <p className="text-sm md:text-base text-primary/80 font-light leading-relaxed">
                  The 72-page guide plus the printable pack — for home,
                  transitions, and bedtime.
                </p>
              </div>

              <ul className="space-y-2.5">
                {toolkitIncludes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1.5">
                      <GoldDiamond />
                    </span>
                    <span className="text-sm text-primary/85 font-light leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-2 space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl text-primary font-medium">
                    $27
                  </span>
                  <span className="text-sm text-primary/50 line-through font-light">
                    $39
                  </span>
                  <span className="text-xs text-accent font-medium tracking-wide">
                    launch price
                  </span>
                </div>
                <Button
                  onClick={() => openCheckout(TOOLKIT_CHECKOUT)}
                  className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-none px-8 tracking-wide text-base font-semibold shadow-md transition-transform duration-150 active:scale-[0.99]"
                >
                  Get the Toolkit — $27
                </Button>
                <p className="text-xs text-primary/55 font-light text-center">
                  Immediate digital download • No diagnosis needed
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — TOOLKIT + SCHOOL PACK */}
          <div className="flex flex-col bg-primary text-primary-foreground rounded-sm shadow-lg overflow-hidden relative border border-accent/40">
            <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] rounded-bl-sm">
              Includes the toolkit
            </div>
            <div className="bg-primary-foreground/5 p-6 border-b border-primary-foreground/10 flex items-center justify-center">
              <div className="relative w-full max-w-sm flex items-center justify-center gap-3 sm:gap-4 py-2">
                {/* Toolkit cover */}
                <div className="relative flex-1 max-w-[140px] sm:max-w-[155px]">
                  <div className="absolute -inset-1 bg-accent/20 blur-lg rounded-full" />
                  <img
                    src={TOOLKIT_COVER}
                    alt="The Sensory Seeker Survival Toolkit"
                    className="relative w-full aspect-[3/4] object-contain rounded-sm shadow-md"
                  />
                  <span className="block text-[11px] text-primary-foreground/70 text-center mt-2 font-medium">
                    Survival Toolkit
                  </span>
                </div>

                {/* Plus sign */}
                <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-accent font-serif text-2xl font-bold leading-none select-none border border-accent/40 shadow-xs">
                  +
                </div>

                {/* School Pack poster */}
                <div className="relative flex-1 max-w-[140px] sm:max-w-[155px]">
                  <div className="absolute -inset-1 bg-accent/25 blur-lg rounded-full" />
                  <img
                    src={SCHOOL_PACK_COVER}
                    alt="The School Pack guide"
                    className="relative w-full aspect-[3/4] object-contain rounded-sm shadow-md bg-background/90"
                  />
                  <span className="block text-[11px] text-accent text-center mt-2 font-medium">
                    The School Pack
                  </span>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow space-y-5">
              <div className="space-y-3">
                <span className="text-xs tracking-[0.2em] uppercase text-accent font-semibold">
                  Toolkit + add-on
                </span>
                <h2 className="font-serif text-2xl md:text-3xl font-medium leading-tight">
                  The Toolkit + The School Pack
                </h2>
                <p className="text-sm md:text-base text-primary-foreground/80 font-light leading-relaxed">
                  Everything above, plus a parent–teacher collaboration pack to
                  open conversations with teachers, coaches, and caregivers.
                </p>
              </div>

              <ul className="space-y-2.5">
                {schoolPackIncludes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1.5">
                      <GoldDiamond />
                    </span>
                    <span className="text-sm text-primary-foreground/85 font-light leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-2 space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-medium">$36</span>
                  <span className="text-xs text-primary-foreground/60 font-light tracking-wide">
                    toolkit + school pack
                  </span>
                </div>
                <Button
                  onClick={() => openCheckout(SCHOOL_PACK_CHECKOUT)}
                  className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-none px-8 tracking-wide text-base font-semibold shadow-lg transition-transform duration-150 active:scale-[0.99]"
                >
                  Get the Toolkit + School Pack — $36
                </Button>
                <p className="text-xs text-primary-foreground/60 font-light text-center">
                  Immediate digital download • No diagnosis needed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 border-t border-accent/30 bg-background text-center text-xs text-primary/70 font-light space-y-3">
        <p className="font-serif text-base text-primary font-medium">
          Modern Mom University
        </p>
        <p>
          © <CopyrightYear /> Modern Mom University. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
