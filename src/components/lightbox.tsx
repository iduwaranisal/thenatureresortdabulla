"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/site";

export function Lightbox({
  items,
  index,
  onClose,
}: {
  items: { src: string; alt: string; category?: string }[];
  index: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(index);

  const next = useCallback(
    () => setCurrent((i) => (i + 1) % items.length),
    [items.length],
  );
  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    setCurrent(index);
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [next, prev, onClose]);

  const item = items[current];

  if (typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex flex-col bg-forest-950/97 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-5 py-5 text-cream sm:px-8">
        <p className="text-[0.62rem] uppercase tracking-[0.22em] text-cream/50">
          {item.category ?? "The Nature Resort"}
        </p>
        <div className="flex items-center gap-4">
          <span className="text-[0.65rem] tabular-nums text-cream/50">
            {String(current + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:bg-cream hover:text-forest"
          >
            <X size={17} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition hover:bg-cream hover:text-forest sm:left-6"
        >
          <ArrowLeft size={17} strokeWidth={1.6} />
        </button>

        <div className="relative h-[64vh] w-full max-w-5xl sm:h-[72vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.src + current}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition hover:bg-cream hover:text-forest sm:right-6"
        >
          <ArrowRight size={17} strokeWidth={1.6} />
        </button>
      </div>

      <div className="px-6 pb-6 text-center sm:pb-8">
        <p className="mx-auto max-w-2xl text-[0.78rem] leading-relaxed text-cream/60">
          {item.alt}
        </p>
        <div className="mx-auto mt-4 flex max-w-3xl justify-center gap-1 overflow-hidden">
          {items.slice(0, 10).map((thumb, i) => (
            <button
              key={`${thumb.src}-${i}`}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`View photo ${i + 1}`}
              className={`relative h-10 w-14 shrink-0 overflow-hidden rounded-md transition ${
                i === current ? "opacity-100 ring-1 ring-cream" : "opacity-35 hover:opacity-70"
              }`}
            >
              <Image src={thumb.src} alt="" fill sizes="56px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}
