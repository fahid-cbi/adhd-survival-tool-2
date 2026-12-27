import React from "react";
import { LightboxImage } from "./ImageLightbox";

/* Reusable building blocks for the bold, fun, kid-friendly redesign. */

/* Yellow ticker bar scrolling right-to-left forever. */
export const TickerBar = () => {
  const items = [
    "FROM AN OT MOM",
    "FEWER MELTDOWNS",
    "CALMER KIDS",
    "AGES 4 TO 10",
    "PRINT TONIGHT",
    "$27",
  ];
  const group = (
    <span className="flex items-center gap-5 px-5" aria-hidden={false}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-5">
          <span className="text-rdt-deep font-krona text-sm tracking-wide">
            {t}
          </span>
          <span className="text-rdt-orange text-base">✦</span>
        </span>
      ))}
    </span>
  );
  // min-h reserves the bar's final height so the webfont swap cannot grow it
  // and push the whole hero down (CLS).
  return (
    <div className="bg-rdt-yellow border-b-[3px] border-rdt-ink overflow-hidden py-2.5 min-h-[47px]">
      <div className="rdt-ticker-track">
        {group}
        {group}
      </div>
    </div>
  );
};

/* Small white pill tag with ink border. */
export const PillTag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center justify-center bg-white border-[3px] border-rdt-ink rounded-full px-4 py-2 font-poppins font-extrabold text-[12px] tracking-[0.2em] uppercase text-rdt-ink shadow-hard-ink-sm">
    {children}
  </span>
);

/* 72px sticker circle holding one emoji (compact = 50px). */
export const Sticker = ({
  emoji,
  className = "",
  bg = "white",
  compact = false,
}: {
  emoji: string;
  className?: string;
  bg?: "white" | "yellow";
  compact?: boolean;
}) => (
  <div
    aria-hidden="true"
    className={`absolute z-20 flex items-center justify-center rounded-full border-[3px] border-rdt-ink shadow-hard-ink-sm ${
      compact ? "w-[50px] h-[50px]" : "w-[72px] h-[72px]"
    } ${bg === "yellow" ? "bg-rdt-yellow" : "bg-white"} ${className}`}
  >
    <span
      className={compact ? "text-[21px] leading-none" : "text-3xl leading-none"}
    >
      {emoji}
    </span>
  </div>
);

/* 4-point sparkle ✦ */
export const Sparkle = ({
  color = "teal",
  size = 28,
  className = "",
}: {
  color?: "teal" | "orange" | "yellow";
  size?: number;
  className?: string;
}) => {
  const colorClass =
    color === "orange"
      ? "text-rdt-orange"
      : color === "yellow"
        ? "text-rdt-yellow"
        : "text-rdt-teal";
  return (
    <span
      aria-hidden="true"
      className={`absolute z-20 font-krona ${colorClass} ${className}`}
      style={{ fontSize: `${size}px`, lineHeight: 1 }}
    >
      ✦
    </span>
  );
};

/* Yellow highlighter callout block. */
export const Highlighter = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`inline-block bg-rdt-yellow border-[3px] border-rdt-ink rounded-2xl px-6 py-4 font-krona text-rdt-ink shadow-hard-ink-sm ${className}`}
    style={{ transform: "rotate(-1deg)" }}
  >
    {children}
  </div>
);

/* White chip pill with ink border. */
export const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center bg-white border-[3px] border-rdt-ink rounded-full px-4 py-2 font-poppins font-extrabold text-sm text-rdt-ink shadow-hard-ink-sm">
    {children}
  </span>
);

/* Chat bubble — mom (left, aqua) or kid (right, white + teal border). */
export const ChatBubble = ({
  side,
  children,
  variant = "normal",
  className = "",
}: {
  side: "mom" | "kid";
  children: React.ReactNode;
  variant?: "normal" | "orange" | "krona";
  className?: string;
}) => {
  const isMom = side === "mom";
  return (
    <div
      className={`flex ${isMom ? "justify-start" : "justify-end"} ${className}`}
    >
      <div
        className={[
          "max-w-[85%] px-4 py-3 rounded-2xl font-poppins text-[16px] leading-snug",
          isMom
            ? "bg-rdt-aqua text-rdt-ink rounded-bl-md"
            : "bg-white border-[3px] border-rdt-teal text-rdt-deep font-extrabold rounded-br-md",
          variant === "orange" && isMom
            ? "text-rdt-orange text-lg font-extrabold"
            : "",
          variant === "krona" && !isMom
            ? "font-krona text-rdt-ink text-lg shadow-hard-ink"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={
          variant === "krona" && !isMom
            ? { transform: "rotate(-1deg)" }
            : undefined
        }
      >
        {children}
      </div>
    </div>
  );
};

/* Chunky white card. shadow = teal | orange | ink */
export const ChunkyCard = ({
  children,
  shadow = "ink",
  className = "",
}: {
  children: React.ReactNode;
  shadow?: "teal" | "orange" | "ink";
  className?: string;
}) => (
  <div
    className={`chunky p-5 sm:p-7 ${
      shadow === "teal"
        ? "shadow-hard-teal"
        : shadow === "orange"
          ? "shadow-hard-orange"
          : "shadow-hard-ink"
    } ${className}`}
  >
    {children}
  </div>
);

/* Photo inside a chunky card frame with a colored blob peeking out behind it. */
export const PhotoBlob = ({
  src,
  alt,
  width = 1100,
  height = 1080,
  blobColor = "yellow",
  className = "",
}: {
  src: string;
  alt: string;
  /** Intrinsic pixel size: reserves the frame before the file arrives (CLS). */
  width?: number;
  height?: number;
  blobColor?: "yellow" | "teal";
  className?: string;
}) => (
  <div className={`relative mx-auto w-full max-w-[420px] ${className}`}>
    {/* blob shape behind */}
    <div
      aria-hidden="true"
      className={`absolute -inset-3 sm:-inset-4 z-0 ${
        blobColor === "yellow" ? "bg-rdt-yellow" : "bg-rdt-teal"
      }`}
      style={{ borderRadius: "42% 58% 58% 42% / 58% 42% 58% 42%" }}
    />
    <div className="relative z-10 chunky shadow-hard-ink p-2 sm:p-3">
      <LightboxImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="block w-full h-auto rounded-[16px] object-contain"
      />
    </div>
  </div>
);

/* Chunky orange checkout button. */
export const RdtButton = ({
  onClick,
  label = "I WANT CALMER MORNINGS AND BEDTIMES",
  className = "",
}: {
  onClick: () => void;
  label?: string;
  className?: string;
}) => (
  <button type="button" onClick={onClick} className={`rdt-btn ${className}`}>
    {label}
  </button>
);

/* Section divider — 3px solid ink line. */
export const InkDivider = () => (
  <div className="h-[3px] w-full bg-rdt-ink" aria-hidden="true" />
);

/* 96px circle number badge for board cards. */
export const NumberBadge = ({
  number,
  className = "",
  bg = "aqua",
}: {
  number: string;
  className?: string;
  bg?: "aqua" | "yellow";
}) => (
  <div
    aria-hidden="true"
    className={`absolute z-20 flex items-center justify-center w-[64px] h-[64px] sm:w-[96px] sm:h-[96px] rounded-full border-[3px] border-rdt-ink font-krona text-rdt-deep text-xl sm:text-3xl shadow-hard-ink-sm ${
      bg === "yellow" ? "bg-rdt-yellow" : "bg-rdt-aqua"
    } ${className}`}
  >
    {number}
  </div>
);

/* "Use it when:" box — white with teal border. */
export const UseItWhen = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-white border-[3px] border-rdt-teal rounded-2xl p-4 mt-5">
    <p className="font-poppins text-[15px] leading-[1.5] text-rdt-ink">
      <span className="font-extrabold text-rdt-deep">Use it when:</span>{" "}
      {children}
    </p>
  </div>
);

/* Aqua highlighter callout (same as Highlighter but aqua). */
export const AquaHighlighter = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`inline-block bg-rdt-aqua border-[3px] border-rdt-ink rounded-2xl px-6 py-4 font-krona text-rdt-ink shadow-hard-ink-sm ${className}`}
    style={{ transform: "rotate(-1deg)" }}
  >
    {children}
  </div>
);

/* Yellow sticky-note tip box. */
export const StickyNote = ({ children }: { children: React.ReactNode }) => (
  <div
    className="bg-rdt-yellow border-[3px] border-rdt-ink rounded-2xl p-5 shadow-hard-ink-sm max-w-md mx-auto"
    style={{ transform: "rotate(-2deg)" }}
  >
    <p className="font-poppins text-rdt-ink text-[16px] leading-relaxed">
      <span className="font-gochi text-rdt-orange text-xl">Tip:</span>{" "}
      {children}
    </p>
  </div>
);

/* Horizontal swipe carousel for mobile. */
export const SwipeCarousel = ({ children }: { children: React.ReactNode }) => (
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    {children}
  </div>
);

export const CarouselItem = ({ children }: { children: React.ReactNode }) => (
  <div className="snap-center shrink-0 w-[78%] max-w-[300px]">{children}</div>
);

/* Placeholder mockup in a chunky card frame with a colored blob behind. */
export const MockupFrame = ({
  label,
  blobColor = "yellow",
  className = "",
}: {
  label: string;
  blobColor?: "yellow" | "teal";
  className?: string;
}) => (
  <div className={`relative ${className}`}>
    <div
      aria-hidden="true"
      className={`absolute -inset-2 z-0 ${
        blobColor === "teal" ? "bg-rdt-teal" : "bg-rdt-yellow"
      }`}
      style={{ borderRadius: "42% 58% 58% 42% / 58% 42% 58% 42%" }}
    />
    <div className="relative z-10 chunky shadow-hard-ink p-3">
      <div className="flex items-center justify-center h-[240px] border-2 border-dashed border-rdt-ink/25 bg-rdt-aqua/20 rounded-[16px] px-4">
        <span className="font-poppins font-bold text-rdt-ink/40 text-sm text-center">
          {label}
        </span>
      </div>
    </div>
  </div>
);

/* Render **bold** markers within a string as Poppins 800. */
export const BoldText = ({ text }: { text: string }) => {
  const parts = text.split(/\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-extrabold">
            {part}
          </strong>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
};

/* White chunky testimonial card with an orange quote mark. */
export const TestimonialCard = ({
  quote,
  name,
  shadow = "teal",
}: {
  quote: string;
  name: string;
  shadow?: "teal" | "orange";
}) => (
  <div
    className={`chunky p-6 sm:p-7 ${
      shadow === "teal" ? "shadow-hard-teal" : "shadow-hard-orange"
    }`}
  >
    <span
      className="font-krona text-rdt-orange text-[44px] leading-[0.6] block"
      aria-hidden="true"
    >
      &ldquo;
    </span>
    <p className="font-poppins text-rdt-ink text-[18px] leading-[1.6] mt-3">
      <BoldText text={quote} />
    </p>
    <p className="font-krona text-rdt-deep text-[13px] mt-4 uppercase tracking-wide">
      &mdash; {name}
    </p>
  </div>
);

/* Value stack row — white, ink border, item left + price right. */
export const ValueRow = ({ item, price }: { item: string; price: string }) => (
  <div className="flex items-center justify-between bg-white border-[3px] border-rdt-ink rounded-2xl px-5 py-4">
    <span className="font-poppins font-extrabold text-rdt-ink text-[15px] sm:text-[16px]">
      {item}
    </span>
    <span className="font-krona text-rdt-deep text-[20px] sm:text-[22px] shrink-0 ml-4">
      {price}
    </span>
  </div>
);
