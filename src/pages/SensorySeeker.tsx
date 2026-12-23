import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  funnelSearchForNavigation,
  persistFunnelParams,
} from "@/lib/funnel-params";
import { RdtButton } from "@/components/sensory/RdtUI";
import { ChristmasSaleBanner } from "@/components/ChristmasSaleBanner";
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
  SectionPurchaseRdt,
  SectionForYouRdt,
  SectionQuestionsRdt,
  SectionFinalCloseRdt,
} from "@/components/sensory/RdtSectionsC";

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
      {/* Christmas Flash Sale — very top, full width, above all existing content */}
      <ChristmasSaleBanner />

      <SectionHero onCheckout={handleCheckout} />

      {/* hidden anchor ref so the sticky bar still triggers after the hero CTA */}
      <div ref={heroCtaRef} className="sr-only" aria-hidden="true" />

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

      {/* MOBILE STICKY BOTTOM BAR */}
      {showSticky && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 p-3 bg-rdt-aqua border-t-[3px] border-rdt-ink z-50 flex flex-col items-center">
          <RdtButton
            onClick={handleCheckout}
            label="YES, I WANT FEWER MELTDOWNS"
          />
        </div>
      )}
    </div>
  );
}
