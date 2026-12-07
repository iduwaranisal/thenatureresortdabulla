"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { Expand } from "lucide-react";
import { Lightbox } from "@/components/lightbox";
import type { Room } from "@/data/site";

export function RoomGallery({ room }: { room: Room }) {
  const [active, setActive] = useState<number | null>(null);
  const photos = room.images;
  // Keep the bathroom photo inside the lightbox, but finish the preview grid on a
  // more inviting detail shot (tea, terrace, garden).
  const previewOrder = [...photos.slice(0, 4), ...photos.slice(-1), ...photos.slice(4, -1)];

  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 md:h-[520px] md:grid-cols-4 md:grid-rows-2 lg:h-[580px]">
        {previewOrder.slice(0, 5).map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(i)}
            className={`group relative overflow-hidden rounded-2xl bg-mist ${
              i === 0
                ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto"
                : "aspect-square md:aspect-auto"
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
              className="object-cover transition duration-700 ease-out-expo group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-forest-950/0 transition duration-500 group-hover:bg-forest-950/15" />
            {i === 4 && (
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-forest-950/55 text-cream backdrop-blur-[2px] transition group-hover:bg-forest-950/65">
                <Expand size={18} strokeWidth={1.4} />
                <span className="text-[0.6rem] font-medium uppercase tracking-[0.18em]">
                  All {photos.length} photos
                </span>
              </span>
            )}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {active !== null && (
          <Lightbox
            items={previewOrder.map((p) => ({ src: p.src, alt: p.alt }))}
            index={active}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
