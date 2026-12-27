import React, { useCallback, useEffect, useRef, useState } from "react";

/**
 * Lightweight, dependency-free image lightbox for the landing page.
 *
 * Two tiny pieces, no context, no portal library, no extra bundle weight:
 *
 *  - <LightboxImage />  — a drop-in <img> that opens the overlay on click,
 *                         Enter or Space. It renders the image itself (no
 *                         wrapper element), so swapping an <img> for it cannot
 *                         change layout or cause a shift.
 *  - <ImageLightbox />  — the single overlay, mounted once on the page. It
 *                         listens for a window event, so images anywhere in the
 *                         page tree can open it without prop drilling.
 *
 * Client-side only: nothing here runs during SSR, and the overlay renders
 * nothing until a visitor actually opens an image.
 */

type LightboxPayload = { src: string; alt: string };

const OPEN_EVENT = "mmu:open-image-lightbox";

/** Ask the mounted <ImageLightbox /> to show this image. */
export function openImageLightbox(src: string, alt: string) {
  if (typeof window === "undefined" || !src) return;
  window.dispatchEvent(
    new CustomEvent<LightboxPayload>(OPEN_EVENT, { detail: { src, alt } }),
  );
}

type LightboxImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt"
> & { src: string; alt: string };

/**
 * An <img> that also acts as the "enlarge" trigger. Keeps every existing prop
 * (width/height/loading/decoding/className) so intrinsic sizing and lazy
 * loading behave exactly as before.
 *
 * It is a real button for assistive tech and keyboards (role + tabIndex +
 * Enter/Space), it never navigates or touches the URL, and it renders the same
 * markup on the server and the client — the overlay only appears after a tap.
 */
export function LightboxImage({
  src,
  alt,
  className = "",
  onClick,
  onKeyDown,
  ...rest
}: LightboxImageProps) {
  const open = useCallback(() => openImageLightbox(src, alt), [src, alt]);

  return (
    <img
      {...rest}
      src={src}
      alt={alt}
      role="button"
      tabIndex={0}
      aria-label="View larger image"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) open();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      }}
      className={`${className} cursor-pointer`}
    />
  );
}

/** The overlay. Mount it once per page. */
export function ImageLightbox() {
  const [shot, setShot] = useState<LightboxPayload | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<LightboxPayload>).detail;
      if (!detail?.src) return;
      lastFocused.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setShot(detail);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const close = useCallback(() => {
    setShot(null);
    // Send focus back where it came from so keyboard users aren't stranded.
    lastFocused.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!shot) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [shot, close]);

  if (!shot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={shot.alt || "Enlarged image"}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-rdt-ink p-4 sm:p-8"
      onClick={close}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          close();
        }}
        aria-label="Close enlarged image"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white/70 bg-white/15 text-2xl leading-none text-white transition-colors hover:bg-white/25"
      >
        ×
      </button>

      <figure
        className="flex max-h-full max-w-full flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          className="max-h-[82vh] w-auto max-w-full rounded-[12px] border-[3px] border-white/80 object-contain select-none"
          style={{ touchAction: "pinch-zoom" }}
        />
        {shot.alt ? (
          <figcaption className="mt-3 max-w-xl text-center font-poppins text-[13px] leading-snug text-white/80">
            {shot.alt}
          </figcaption>
        ) : null}
      </figure>
    </div>
  );
}
