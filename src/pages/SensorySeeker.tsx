import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  funnelSearchForNavigation,
  persistFunnelParams,
} from "@/lib/funnel-params";
import {
  SectionHero,
  SectionProblem,
  SectionWantYou,
} from "@/components/sensory/RdtSections";
import {
  SectionMeetToolkit,
  SectionWhatsInsideRdt,
} from "@/components/sensory/RdtSectionsB";
import {
  SectionProofRdt,
  SectionWhoMadeThisRdt,
  SectionMomsSayingRdt,
  SectionPurchaseRdt,
  SectionForYouRdt,
  SectionQuestionsRdt,
  SectionFinalCloseRdt,
} from "@/components/sensory/RdtSectionsC";
import { ImageLightbox } from "@/components/sensory/ImageLightbox";
import { KitInteractiveHub } from "@/components/sensory/KitInteractiveHub";
import { NewYearSaleBanner, NyeCodeLine } from "@/components/NewYearSaleBanner";

export default function SensorySeeker() {
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Carry utm_*/tid (minus Stripe return params) into checkout, including
    // params persisted from an earlier step or storage.
    persistFunnelParams();
    navigate({ to: "/checkout", search: funnelSearchForNavigation() });
  };

  const heroCtaRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    persistFunnelParams();
    const onScroll = () => {
      const el = heroCtaRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setShowSticky(rect.bottom < 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-rdt-aqua font-poppins selection:bg-rdt-yellow/40">
      {/* Temporary New Year flash sale. Self-hides at the fixed UTC cutoff. */}
      <NewYearSaleBanner />

      <SectionHero onCheckout={handleCheckout} />

      {/* hidden anchor ref so the sticky bar still triggers after the hero CTA */}
      <div ref={heroCtaRef} className="sr-only" aria-hidden="true" />

      {/* Interactive Hub mini demo, right after the hero */}
      <KitInteractiveHub />

      <SectionProblem />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />

      <SectionWantYou />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionMeetToolkit onCheckout={handleCheckout} />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionWhatsInsideRdt />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionProofRdt />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionWhoMadeThisRdt />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionMomsSayingRdt />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionPurchaseRdt onCheckout={handleCheckout} />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionForYouRdt />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionQuestionsRdt />

      <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
      <SectionFinalCloseRdt onCheckout={handleCheckout} />

      <footer className="bg-rdt-deep text-white px-6 py-10 text-center font-poppins text-[13px] leading-relaxed">
        <p className="max-w-3xl mx-auto">
          The ADHD Survival Toolkit for Parents is educational content, not
          medical advice, and is not a substitute for care from your
          child&rsquo;s healthcare provider. © Modern Mom University.
        </p>
      </footer>

      {/* One shared image lightbox for the whole page. Every <LightboxImage />
          below opens it; nothing renders until a visitor taps an image. */}
      <ImageLightbox />

      {/* MOBILE STICKY BOTTOM BAR — slim, price left / buy right */}
      {showSticky && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t-[3px] border-rdt-ink bg-rdt-aqua px-3 pb-2 pt-1">
          <NyeCodeLine className="nye-code-line--bar" />
          <div className="flex items-center gap-3 pt-1">
            <div className="flex shrink-0 flex-col leading-none">
              <span className="font-krona text-[15px] text-rdt-deep">$27</span>
              <span className="font-poppins text-[10px] text-rdt-ink/70 mt-1">
                Instant download
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="ml-auto flex-1 max-w-[210px] rounded-full border-[3px] border-rdt-ink bg-rdt-orange px-4 py-2.5 font-krona text-[13px] uppercase leading-none text-rdt-ink shadow-hard-ink-sm transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              Get the Toolkit →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
