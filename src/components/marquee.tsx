import { Leaf } from "lucide-react";

const items = [
  "Garden views",
  "Home-cooked breakfast",
  "Free private parking",
  "Pet friendly",
  "Bicycle hire",
  "24-hour front desk",
  "Airport shuttle",
  "Family rooms",
  "Soundproof rooms",
  "Outdoor dining",
];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-forest-950 bg-forest-950 py-4 text-cream">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap hover:[animation-play-state:paused]">
        {[0, 1].map((set) => (
          <div key={set} className="flex items-center gap-8" aria-hidden={set === 1}>
            {items.map((item) => (
              <span
                key={`${set}-${item}`}
                className="flex items-center gap-8 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-cream/60"
              >
                {item}
                <Leaf size={12} strokeWidth={1.3} className="text-sage/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
