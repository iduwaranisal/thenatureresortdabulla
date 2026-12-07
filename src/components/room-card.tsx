import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BedDouble, Maximize, Users } from "lucide-react";
import type { Room } from "@/data/site";
import { formatLKR } from "@/lib/utils";

export function RoomCard({ room, priority = false }: { room: Room; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/rooms/${room.slug}`} className="block">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-mist">
          <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={room.images[0].src}
              alt={room.images[0].alt}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.045]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent opacity-70" />
          </div>

          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-cream/90 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-forest backdrop-blur">
              {room.badge}
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
            <div className="rounded-full bg-cream/90 px-4 py-2 backdrop-blur">
              <span className="text-[0.58rem] uppercase tracking-[0.16em] text-ink/50">
                From
              </span>{" "}
              <span className="text-sm font-semibold text-forest">
                {formatLKR(room.price)}
              </span>
              <span className="text-[0.65rem] text-ink/45"> / night</span>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest transition duration-500 group-hover:bg-forest group-hover:text-cream">
              <ArrowUpRight size={16} strokeWidth={1.7} />
            </span>
          </div>
        </div>

        <div className="px-1 pt-5">
          <h3 className="font-display text-[1.55rem] leading-tight tracking-[-0.02em] text-forest transition group-hover:text-moss">
            {room.name}
          </h3>
          <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink/55">
            {room.tagline}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-forest/10 pt-4 text-[0.7rem] text-ink/55">
            <span className="flex items-center gap-1.5">
              <Maximize size={13} strokeWidth={1.6} className="text-moss" />
              {room.size}
            </span>
            <span className="flex items-center gap-1.5">
              <BedDouble size={13} strokeWidth={1.6} className="text-moss" />
              {room.beds}
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={13} strokeWidth={1.6} className="text-moss" />
              Up to {room.guests}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
