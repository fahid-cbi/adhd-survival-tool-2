import { ORDER_BUMPS } from "./checkout-data";

interface OrderBumpsSectionProps {
  selectedBumps: Record<string, boolean>;
  onToggleBump: (id: string) => void;
}

/**
 * Order bumps as bright cream cards: a pale-yellow header bar with a flashing
 * red arrow, a square checkbox and the green headline, then the question +
 * description paragraph, a thin dark rule, and the full-width product image.
 *
 * Presentation only — the selection still lives in the checkout page's state.
 */
const BUMP_CSS = `
  .ob-list{display:flex;flex-direction:column;gap:14px}
  .ob-card{background:#fffdf7;border:1px dashed #b9b4a7;border-radius:12px;overflow:hidden;cursor:pointer;transition:border-color .18s ease,box-shadow .18s ease}
  .ob-card:hover{border-color:#8f8a7c}
  .ob-card--on{border-color:#1b7a3e;box-shadow:0 0 0 2px rgba(27,122,62,.14)}
  .ob-head{display:flex;align-items:center;gap:9px;padding:10px 12px;background:#fff8d9;border-bottom:1px dashed #e2d9b0}
  .ob-card--on .ob-head{background:#fff3b8}
  .ob-arrow{width:20px;height:20px;flex:0 0 auto;color:#d92b2b;animation:ob-blink 1.4s ease-in-out infinite}
  @keyframes ob-blink{0%,100%{opacity:1}50%{opacity:.15}}
  @media (prefers-reduced-motion: reduce){.ob-arrow{animation:none}}
  .ob-check{width:18px;height:18px;flex:0 0 auto;margin:0;accent-color:#1b7a3e;cursor:pointer}
  .ob-title{font-size:16px;line-height:1.25;font-weight:800;color:#1b7a3e}
  @media (min-width:640px){.ob-title{font-size:18px}}
  .ob-body{margin:0;padding:11px 13px 13px;font-size:13px;line-height:1.55;color:#5b5b5b}
  @media (min-width:640px){.ob-body{font-size:13.5px}}
  .ob-q{font-weight:700;color:#8b1a1a;text-decoration:underline}
  .ob-rule{height:1px;background:#2a2a2a;opacity:.75}
  .ob-img{display:block;width:100%;height:auto;margin:0 auto}
  /* Full width of the box on phones; on wide screens it stays large and crisp
     instead of stretching to a metre tall. */
  @media (min-width:640px){.ob-img{max-width:640px}}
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

            {/* Thin dark rule, then the full-width product image */}
            <div className="ob-rule" />
            <img
              src={bump.image}
              alt={bump.alt}
              className="ob-img"
              loading="lazy"
            />
          </div>
        );
      })}
    </div>
  );
}
