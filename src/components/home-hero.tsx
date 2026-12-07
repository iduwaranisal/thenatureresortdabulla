"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, MapPin, Star } from "lucide-react";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  const reduce = useReducedMotion();
  const fade = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="relative overflow-hidden bg-cream">
      <svg
        aria-hidden="true"
        viewBox="0 0 420 600"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="pointer-events-none absolute -left-24 top-6 hidden h-[600px] w-[420px] text-forest/[0.07] lg:block"
      >
        <path d="M210 600C210 430 210 250 290 20" />
        <path d="M260 130c-72-8-110-52-112-130 70 6 110 56 112 130Z" />
        <path d="M232 250c-68-8-104-52-108-124 66 4 106 56 108 124Z" />
        <path d="M206 380c-64 0-102-36-116-100 64-2 112 36 116 100Z" />
        <path d="M288 90c68-24 106-72 110-146-66 10-106 62-110 146Z" />
        <path d="M258 208c66-10 104-50 116-120-66-2-110 44-116 120Z" />
        <path d="M230 326c60 4 100-24 118-84-62-8-106 24-118 84Z" />
      </svg>

      <div className="container relative grid items-center gap-10 pb-12 pt-10 sm:pt-14 lg:min-h-[calc(100svh-112px)] lg:grid-cols-12 lg:gap-7 lg:pb-14 lg:pt-12">
        <div className="relative z-10 lg:col-span-5">
          <motion.p {...fade(0)}>
            <span className="eyebrow">
              <span className="h-px w-8 shrink-0 bg-moss/50" aria-hidden="true" />
              <span className="sm:hidden">Dambulla · Cultural Triangle</span>
              <span className="hidden sm:inline">Dambulla · Cultural Triangle · Sri Lanka</span>
            </span>
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 max-w-[11ch] text-balance text-[clamp(2.85rem,6vw,5.2rem)] leading-[0.94] tracking-[-0.045em] text-forest"
          >
            Where the <span className="italic text-moss">garden</span> sets the pace.
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-[30rem] text-pretty text-[0.94rem] leading-relaxed text-ink/60"
          >
            A family-run retreat in the heart of Sri Lanka&apos;s Cultural Triangle. A
            seven-minute drive from the cave temple, a world away from the rush — wake to
            birdsong, warm breakfast and the scent of frangipani.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/book"
              className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-4 text-sm font-medium text-cream transition-all duration-500 hover:bg-forest-700 hover:shadow-[0_18px_40px_-20px_rgba(16,45,33,0.7)]"
            >
              Book your stay
              <ArrowRight
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="#resort"
              className="group inline-flex items-center gap-2 text-sm text-forest/80 transition hover:text-forest"
            >
              <span className="border-b border-forest/25 pb-0.5 transition group-hover:border-forest/60">
                Discover the resort
              </span>
              <ArrowDown
                size={15}
                strokeWidth={1.6}
                className="transition-transform duration-500 group-hover:translate-y-0.5"
              />
            </Link>
          </motion.div>

          <motion.div
            {...fade(0.32)}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-display text-lg text-cream">
                9.1
              </span>
              <div>
                <span className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={11} className="fill-gold text-gold" strokeWidth={0} />
                  ))}
                </span>
                <p className="mt-1 text-[0.63rem] uppercase tracking-[0.16em] text-ink/45">
                  Wonderful · 77 reviews
                </p>
              </div>
            </div>
            <span className="hidden h-9 w-px bg-forest/15 sm:block" />
            <div>
              <p className="text-[0.55rem] uppercase tracking-[0.18em] text-ink/40">
                Garden doubles from
              </p>
              <p className="mt-1 text-sm font-semibold text-forest">
                LKR 7,819 <span className="font-normal text-ink/40">/ night</span>
              </p>
            </div>
          </motion.div>

          <motion.div
            {...fade(0.4)}
            className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-forest/10 pt-5"
          >
            {[
              { value: "700 m", label: "To town" },
              { value: "2.4 km", label: "Cave temple" },
              { value: "17 km", label: "Sigiriya" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-xl leading-none text-forest">{stat.value}</p>
                <p className="mt-1.5 text-[0.57rem] uppercase tracking-[0.16em] text-ink/40">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.1, ease }}
          className="relative lg:col-span-7"
        >
          <div className="relative h-[430px] overflow-hidden rounded-[1.75rem] bg-mist sm:h-[560px] lg:h-[calc(100svh-190px)] lg:max-h-[760px] lg:min-h-[570px] lg:rounded-[2.25rem]">
            <Image
              src="/images/100_717027427.jpg"
              alt="The lush green garden at The Nature Resort, Dambulla"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-[58%_55%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/15 to-transparent" />

            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-forest-950/25 px-3.5 py-2 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-md sm:left-7 sm:top-7">
              <MapPin size={11} strokeWidth={1.6} />
              Aluthwaththa · Dambulla
            </div>
            <div className="absolute right-5 top-5 hidden rounded-full bg-cream/90 px-4 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur sm:block sm:right-7 sm:top-7">
              Breakfast included
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
              <div className="rounded-2xl bg-cream/90 p-4 backdrop-blur-md sm:p-5">
                <p className="flex items-center gap-2 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-forest/50">
                  <Leaf size={11} strokeWidth={1.8} className="text-moss" />
                  The garden courtyard
                </p>
                <p className="mt-2 max-w-[15rem] font-display text-xl leading-tight text-forest sm:text-2xl">
                  A little green world, all your own.
                </p>
              </div>
              <Link
                href="/gallery"
                aria-label="View the photo gallery"
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition hover:bg-cream hover:text-forest sm:flex"
              >
                <ArrowUpRight size={17} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="absolute -bottom-7 -left-3 hidden h-[116px] w-[116px] items-center justify-center rounded-full border border-forest/10 bg-cream shadow-soft sm:flex lg:-left-12 lg:-bottom-8">
            <div className="animate-spin-slow absolute inset-0">
              <svg viewBox="0 0 120 120" className="h-full w-full">
                <defs>
                  <path
                    id="stamp-circle"
                    d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                  />
                </defs>
                <text className="fill-forest/55 text-[7.1px] font-semibold uppercase tracking-[2.5px]">
                  <textPath href="#stamp-circle">
                    Slow travel · Dambulla · Sri Lanka ·
                  </textPath>
                </text>
              </svg>
            </div>
            <Leaf size={21} strokeWidth={1.2} className="text-forest" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
