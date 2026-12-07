"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Eyebrow, Stars } from "@/components/ui";
import { reviews, scoreCategories, site } from "@/data/site";

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  const go = (dir: number) =>
    setIndex((current) => (current + dir + reviews.length) % reviews.length);

  return (
    <section className="relative overflow-hidden bg-forest-950 py-24 text-cream sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-moss/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-sage/5 blur-3xl"
      />

      <div className="container relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow light>Guest stories</Eyebrow>
            <h2 className="mt-6 max-w-md text-balance text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98] tracking-[-0.035em] text-cream">
              Loved for the little things.
            </h2>

            <div className="mt-10 flex items-end gap-5">
              <p className="font-display text-[5.2rem] leading-[0.8] tracking-[-0.06em] text-cream">
                9.1
              </p>
              <div className="pb-2">
                <Stars />
                <p className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-cream/50">
                  Wonderful
                </p>
                <p className="text-[0.65rem] text-cream/40">
                  {site.reviewCount} verified reviews
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {scoreCategories.map((cat) => (
                <div key={cat.label}>
                  <div className="flex items-center justify-between text-[0.68rem]">
                    <span className="text-cream/55">{cat.label}</span>
                    <span className="font-medium text-cream/80">{cat.score}</span>
                  </div>
                  <div className="mt-2 h-px w-full bg-cream/15">
                    <div
                      className="h-px bg-sage/80"
                      style={{ width: `${cat.score * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <a
              href={site.socials.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-cream/50 transition hover:text-cream"
            >
              Scores from Booking.com
              <ArrowRight size={13} strokeWidth={1.6} />
            </a>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="relative min-h-[380px] sm:min-h-[340px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-[2rem] bg-cream p-8 text-ink shadow-lift sm:p-12"
                >
                  <Quote
                    size={40}
                    strokeWidth={1}
                    className="text-moss/25"
                    aria-hidden="true"
                  />
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <Stars />
                    <span className="font-display text-2xl text-forest">{review.score}</span>
                  </div>
                  <blockquote className="mt-7 font-display text-[clamp(1.35rem,2.3vw,1.9rem)] leading-[1.35] tracking-[-0.015em] text-forest/90">
                    “{review.quote}”
                  </blockquote>
                  <div className="mt-8 flex items-end justify-between gap-4 border-t border-forest/10 pt-5">
                    <div>
                      <p className="text-sm font-semibold text-forest">{review.name}</p>
                      <p className="mt-0.5 text-[0.7rem] text-ink/45">
                        {review.origin} · {review.date}
                      </p>
                    </div>
                    <span className="text-[0.58rem] uppercase tracking-[0.16em] text-ink/35">
                      Verified stay
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {reviews.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === index ? "w-8 bg-cream" : "w-3 bg-cream/25 hover:bg-cream/50"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous review"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition hover:border-cream/50 hover:bg-cream hover:text-forest"
                >
                  <ArrowLeft size={16} strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next review"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition hover:border-cream/50 hover:bg-cream hover:text-forest"
                >
                  <ArrowRight size={16} strokeWidth={1.6} />
                </button>
              </div>
            </div>
            <p className="mt-6 text-[0.6rem] text-cream/25">
              *Representative guest feedback based on review highlights. Live score from
              Booking.com.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
