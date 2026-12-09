import { ORDER_BUMPS } from "./checkout-data";

interface OrderBumpsSectionProps {
  selectedBumps: Record<string, boolean>;
  onToggleBump: (id: string) => void;
}

export function OrderBumpsSection({
  selectedBumps,
  onToggleBump,
}: OrderBumpsSectionProps) {
  return (
    <div className="space-y-3 pt-1">
      {ORDER_BUMPS.map((bump) => {
        const isSelected = !!selectedBumps[bump.id];
        return (
          <div
            key={bump.id}
            onClick={() => onToggleBump(bump.id)}
            className={`border rounded-lg p-3 sm:p-3.5 transition-all cursor-pointer select-none ${
              isSelected
                ? "border-[#c25e24] bg-[#fffaf5] shadow-xs"
                : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50/40"
            }`}
          >
            {/* Bump Checkbox & Title bar */}
            <div className="flex items-center gap-2 pb-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#c25e24] animate-pulse shrink-0" />
              <input
                type="checkbox"
                id={`bump-${bump.id}`}
                checked={isSelected}
                onChange={() => {}} // handled by card onClick
                className="w-4 h-4 text-[#c25e24] rounded border-neutral-300 focus:ring-[#c25e24] cursor-pointer"
              />
              <label
                htmlFor={`bump-${bump.id}`}
                className="text-xs sm:text-sm font-bold text-[#b45309] cursor-pointer"
              >
                {bump.title}
              </label>
            </div>

            {/* Compact content layout: image thumbnail + description side-by-side */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 pt-1">
              {/* Compact Image Thumbnail */}
              <div className="w-28 sm:w-24 shrink-0 rounded-md overflow-hidden border border-neutral-200 bg-white shadow-xs">
                <img
                  src={bump.image}
                  alt={bump.alt}
                  className="w-full h-auto object-cover aspect-3/4"
                  loading="lazy"
                />
              </div>

              {/* Headline and Description */}
              <div className="flex-1 text-xs text-neutral-700 leading-relaxed">
                <p className="font-bold text-neutral-900 mb-1">
                  {bump.headline}
                </p>
                <p className="text-[11px] sm:text-xs text-neutral-600">
                  {bump.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
