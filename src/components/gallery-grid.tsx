"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand } from "lucide-react";
import { gallery, galleryCategories, type GalleryItem } from "@/data/site";
import { Lightbox } from "@/components/lightbox";

const ratios = ["aspect-[4/5]", "aspect-[4/3]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]"];

export function GalleryGrid({ items = gallery }: { items?: GalleryItem[] }) {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("All");
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-5 border-b border-forest/10 pb-6">
        <div className="flex flex-wrap gap-2">
          {galleryCategories.map((cat) => {
            const count =
              cat === "All" ? items.length : items.filter((i) => i.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 text-[0.7rem] font-medium transition-all duration-300 ${
                  filter === cat
                    ? "border-forest bg-forest text-cream"
                    : "border-forest/15 text-ink/60 hover:border-forest/40 hover:text-forest"
                }`}
              >
                {cat}
                <span className={`ml-2 text-[0.6rem] ${filter === cat ? "text-cream/50" : "text-ink/35"}`}>
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40">
          {filtered.length} photographs
        </p>
      </div>

      <motion.div layout className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((item, i) => (
          <motion.button
            layout
            key={`${item.src}-${i}`}
            type="button"
            onClick={() => setActive(i)}
            className="group mb-4 block w-full overflow-hidden rounded-2xl bg-mist text-left"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: Math.min(i * 0.03, 0.3) }}
          >
            <div className={`relative ${ratios[i % ratios.length]} w-full`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 ease-out-expo group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 opacity-0 transition duration-500 group-hover:opacity-100">
                <span className="rounded-full bg-cream/90 px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-forest">
                  {item.category}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-forest">
                  <Expand size={13} strokeWidth={1.7} />
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {active !== null && (
          <Lightbox items={filtered} index={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
