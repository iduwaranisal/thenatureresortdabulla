"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/data/site";

export function FaqAccordion({ items = faqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-forest/10 border-y border-forest/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-6 py-5 text-left"
            >
              <span className="flex gap-4">
                <span className="mt-1 text-[0.6rem] font-medium tabular-nums text-moss/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.95rem] font-medium leading-relaxed text-forest transition group-hover:text-moss">
                  {item.q}
                </span>
              </span>
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                  isOpen
                    ? "rotate-45 border-forest bg-forest text-cream"
                    : "border-forest/20 text-forest group-hover:border-forest/50"
                }`}
              >
                <Plus size={14} strokeWidth={1.7} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pl-9 pr-12 text-[0.85rem] leading-relaxed text-ink/55">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
