import React from "react";

export const GoldLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-accent font-semibold block mb-2 sm:mb-3">
    {children}
  </span>
);

export const GoldDivider = () => (
  <div className="flex justify-center py-6 sm:py-8" aria-hidden="true">
    <div className="flex h-2.5 w-44 sm:w-56 overflow-hidden rounded-full shadow-sm">
      <div className="flex-1 bg-stripe-1" />
      <div className="flex-1 bg-stripe-2" />
      <div className="flex-1 bg-stripe-3" />
      <div className="flex-1 bg-stripe-4" />
      <div className="flex-1 bg-stripe-5" />
    </div>
  </div>
);

export const CtaButton = ({
  onClick,
  className = "",
  label = "GET CALMER MORNINGS & BEDTIMES",
}: {
  onClick: () => void;
  className?: string;
  label?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`btn-cta w-[90%] sm:w-auto px-5 sm:px-9 text-[15px] sm:text-[17px] leading-tight text-center ${className}`}
  >
    {label}
  </button>
);

/* Playful stamp/scalloped framed photo with washi tape accent and straight orientation */
export const PhotoFrame = ({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) => (
  <div className={`mx-auto w-[60%] max-w-[320px] space-y-2.5 ${className}`}>
    <div className="relative mx-auto">
      {/* Washi tape accent at top corner */}
      <div
        aria-hidden="true"
        className="absolute -top-3.5 left-6 sm:left-8 z-10 w-16 sm:w-20 h-5 sm:h-6 bg-[#F8BA88]/85 border-y border-[#ECA068]/50 shadow-sm backdrop-blur-[1px] rotate-[-6deg] rounded-sm pointer-events-none before:content-[''] before:absolute before:inset-0 before:bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.25)_4px,rgba(255,255,255,0.25)_8px)]"
      />
      {/* Scalloped stamp container */}
      <div className="stamp-frame bg-[#D46122] p-2 sm:p-2.5 rounded-2xl shadow-[0_12px_26px_-8px_rgba(5,40,68,0.28)]">
        <div className="bg-[#F4EFE4] p-1 sm:p-1.5 rounded-xl border border-[#D46122]/20">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="block w-full h-auto rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
    {caption && (
      <p className="text-xs sm:text-sm text-foreground/80 text-center leading-snug px-2">
        {caption}
      </p>
    )}
  </div>
);

/* Dashed box that marks where a photo will be swapped in later. */
export const ImagePlaceholder = ({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) => (
  <div
    role="img"
    aria-label={label}
    className={`flex items-center justify-center text-center border-2 border-dashed border-accent/50 bg-white/60 px-4 py-10 ${className}`}
  >
    <span className="text-xs sm:text-sm tracking-[0.15em] uppercase text-accent font-semibold">
      {label}
    </span>
  </div>
);
