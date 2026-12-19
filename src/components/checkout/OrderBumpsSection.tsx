import { ORDER_BUMPS } from "./checkout-data";

interface OrderBumpsSectionProps {
  selectedBumps: Record<string, boolean>;
  onToggleBump: (id: string) => void;
}

/**
 * Order bumps as separate offer cards: a white card with a solid warm-gold
 * border, a pale-yellow header bar (flashing red arrow, square checkbox, green
 * headline), the question + description paragraph, a thin dark rule, then the
 * full-bleed product image (its baked-in navy bar cropped off) and a live navy
 * bar underneath.
 *
 * Presentation only — the selection still lives in the checkout page's state.
 */
const BUMP_CSS = `
  /* Each bump reads as its own offer: plain white card, solid warm-gold edge,
     soft shadow, and generous empty space between cards. */
  .ob-list{display:flex;flex-direction:column;gap:28px}
  .ob-card{background:#fff;border:2px solid var(--yellow,#d9a53a);border-radius:16px;overflow:hidden;cursor:pointer;box-shadow:0 3px 14px rgba(42,32,18,.10);transition:border-color .18s ease,box-shadow .18s ease}
  .ob-card:hover{box-shadow:0 5px 18px rgba(42,32,18,.16)}
  .ob-card--on{background:#fff;border-color:#1b7a3e;box-shadow:0 0 0 2px rgba(27,122,62,.16),0 4px 16px rgba(42,32,18,.12)}
  .ob-head{display:flex;align-items:center;gap:9px;padding:10px 12px;background:#fff8d9;border-bottom:1px solid #e8dfb8}
  .ob-card--on .ob-head{background:#fff3b8}
  .ob-arrow{width:20px;height:20px;flex:0 0 auto;color:#d92b2b;animation:ob-blink 1.4s ease-in-out infinite}
  @keyframes ob-blink{0%,100%{opacity:1}50%{opacity:.15}}
  @media (prefers-reduced-motion: reduce){.ob-arrow{animation:none}}
  .ob-check{width:18px;height:18px;flex:0 0 auto;margin:0;accent-color:#1b7a3e;cursor:pointer}
  .ob-title{font-size:16px;line-height:1.25;font-weight:800;color:#1b7a3e}
  @media (min-width:640px){.ob-title{font-size:18px}}
  .ob-body{margin:0;padding:11px 16px 0;font-size:13px;line-height:1.55;color:#5b5b5b}
  @media (min-width:640px){.ob-body{font-size:13.5px}}
  .ob-q{font-weight:700;color:#8b1a1a;text-decoration:underline}

  /* Media block: the artwork sits inside the card with a small cream margin on
     the left, right and top, and softly rounded corners, so the text and the
     image read as one connected card. No divider between them. */
  .ob-media{display:block;width:100%;padding:12px 16px 16px}
  @media (min-width:640px){.ob-media{max-width:560px;margin:0 auto}}
  .ob-frame{display:block;overflow:hidden;border-radius:10px;background:#fff}

  /* The artwork is 1080x1080 with a 104px navy bar baked into the bottom
     (it starts at row 976). The frame is that much shorter than the image, so
     the baked bar is clipped away and the live bar below replaces it. */
  .ob-figure{display:block;margin:0;overflow:hidden;background:#fff;aspect-ratio:1080/974}
  .ob-img{display:block;width:100%;height:auto}

  /* Live navy bar under the artwork — compact, one line where it fits. */
  .ob-specs{background:var(--navy-band,#0a2240);color:#fff;font-size:14px;line-height:1.2;font-weight:800;text-align:center;padding:7px 6px;letter-spacing:0}
  @media (min-width:640px){.ob-specs{font-size:15px;padding:8px 10px}}
`;

export function OrderBumpsSection({
  selectedBumps,
  onToggleBump,
}: OrderBumpsSectionProps) {
  return (
    <div className="ob-list">
      <style>{BUMP_CSS}</style>
      {ORDER_BUMPS.map((bump) => {
        const isSelected = !!selectedBumps[bump.id];
        return (
          <div
            key={bump.id}
            onClick={() => onToggleBump(bump.id)}
            className={`ob-card${isSelected ? " ob-card--on" : ""}`}
          >
            {/* Header bar: flashing red arrow, square checkbox, green headline */}
            <div className="ob-head">
              <svg
                className="ob-arrow"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M4 12h13M12 5l7 7-7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="checkbox"
                id={`bump-${bump.id}`}
                checked={isSelected}
                onChange={() => {}} // the whole card toggles
                aria-label={bump.title}
                className="ob-check"
              />
              <span className="ob-title">{bump.title}</span>
            </div>

            {/* Question (bold dark red, underlined) + description in one paragraph */}
            <p className="ob-body">
              <span className="ob-q">{bump.headline}</span> {bump.description}
            </p>

            {/* Media block: artwork inside the card, no divider */}
            <div className="ob-media">
              <div className="ob-frame">
                <div className="ob-figure">
                  <img
                    src={bump.image}
                    alt={bump.alt}
                    className="ob-img"
                    loading="lazy"
                  />
                </div>
                <div className="ob-specs">{bump.specs}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
