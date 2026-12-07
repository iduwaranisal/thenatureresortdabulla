import { Quote } from "lucide-react";
import { Stars } from "@/components/ui";
import { reviews } from "@/data/site";

export function Review() {
  const review = reviews[2];
  return (
    <div className="relative mt-12 overflow-hidden rounded-[1.5rem] bg-forest px-7 py-9 text-cream sm:px-10 sm:py-11">
      <Quote
        size={54}
        strokeWidth={0.9}
        className="pointer-events-none absolute -right-2 -top-2 text-cream/[0.07]"
      />
      <Stars />
      <blockquote className="mt-5 max-w-2xl font-display text-[clamp(1.3rem,2.2vw,1.75rem)] leading-[1.4] tracking-[-0.01em] text-cream/90">
        “{review.quote}”
      </blockquote>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-cream/10 pt-5">
        <p className="text-sm text-cream/80">
          {review.name} <span className="text-cream/40">· {review.origin}</span>
        </p>
        <span className="font-display text-xl text-sage">{review.score}</span>
      </div>
    </div>
  );
}
