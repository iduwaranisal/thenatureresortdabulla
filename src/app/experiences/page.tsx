import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Binoculars,
  CarFront,
  Clock,
  Leaf,
  MapPin,
  Shirt,
  Sun,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { BookingCta } from "@/components/booking-cta";
import { QuickBook } from "@/components/quick-book";
import { experiences, itinerary, nearby, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Experiences & Nearby Attractions",
  description:
    "Dambulla Cave Temple, Sigiriya, Minneriya and the quiet corners around The Nature Resort. Distances, drives and a suggested two-day itinerary in Sri Lanka's Cultural Triangle.",
  alternates: { canonical: "/experiences" },
};

const practical = [
  {
    icon: CarFront,
    title: "Getting around",
    text: "Tuk-tuks are easy to find in town. We can arrange a car, bicycle or airport transfer at the front desk.",
  },
  {
    icon: Shirt,
    title: "Temple etiquette",
    text: "Cover shoulders and knees at temples, and remove shoes before entering. A light scarf is always useful.",
  },
  {
    icon: Sun,
    title: "Timing it right",
    text: "Start Sigiriya and the cave temple early. For Minneriya, the late-afternoon safari is usually best.",
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title={
          <>
            Ancient wonders,
            <br />
            easy distances.
          </>
        }
        description="The Cultural Triangle begins at the garden gate. Cave temples, a lion-shaped sky fortress and an elephant gathering — all within a short, beautiful drive."
        image="/images/places/pidurangala.jpg"
        imageAlt="Sigiriya rock rising above the jungle, viewed from Pidurangala"
        crumb="Experiences"
        priority
        meta={[
          { label: "Cave temple", value: "2.4 km" },
          { label: "Sigiriya", value: "17 km" },
          { label: "Minneriya", value: "18 km" },
          { label: "Airport", value: "15 km" },
        ]}
      />

      <section className="py-24 sm:py-28">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>From the door</Eyebrow>
                <h2 className="mt-6 max-w-md text-balance text-[clamp(2.3rem,4.4vw,3.8rem)] leading-[0.98] tracking-[-0.035em] text-forest">
                  The Cultural Triangle,
                  <br />
                  <span className="italic text-moss">without the rush.</span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:pt-12">
              <Reveal delay={0.08}>
                <p className="max-w-2xl text-[0.95rem] leading-relaxed text-ink/60">
                  There is no need to pack everything into one day. Stay a little longer, go
                  early, come back for lunch and a swim in the garden shade. Our family has
                  spent years exploring these roads — we&apos;ll tell you which temple is
                  quietest at which hour, and where to stop for the best curd and honey.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <span className="rounded-full border border-forest/15 bg-white/50 px-4 py-2 text-[0.68rem] text-forest/65">
                    700 m to Dambulla town
                  </span>
                  <span className="rounded-full border border-forest/15 bg-white/50 px-4 py-2 text-[0.68rem] text-forest/65">
                    Tuk-tuks & drivers on call
                  </span>
                  <span className="rounded-full border border-forest/15 bg-white/50 px-4 py-2 text-[0.68rem] text-forest/65">
                    Packed breakfasts for early starts
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {experiences.map((exp, i) => (
              <Reveal key={exp.slug} delay={(i % 2) * 0.08}>
                <article
                  id={exp.slug}
                  className="group scroll-mt-28 overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={exp.image}
                      alt={exp.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 flex gap-2">
                      <span className="rounded-full bg-cream/90 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">
                        {exp.distance}
                      </span>
                      <span className="rounded-full bg-forest-950/30 px-3 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.14em] text-cream backdrop-blur">
                        {exp.drive}
                      </span>
                    </div>
                    <p className="absolute bottom-4 left-5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-cream/75">
                      {exp.tag}
                    </p>
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[1.7rem] leading-tight tracking-[-0.02em] text-forest">
                        {exp.title}
                      </h3>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest transition duration-500 group-hover:bg-forest group-hover:text-cream">
                        <ArrowUpRight size={15} strokeWidth={1.7} />
                      </span>
                    </div>
                    <p className="mt-3 text-[0.85rem] leading-relaxed text-ink/55">
                      {exp.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4">
                      <span className="flex items-center gap-2 text-[0.65rem] text-ink/40">
                        <Leaf size={12} strokeWidth={1.6} className="text-moss" />
                        {exp.note}
                      </span>
                      <span className="text-[0.6rem] uppercase tracking-[0.14em] text-moss">
                        {exp.distance}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EEF3E6] py-24 sm:py-32">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="A suggested rhythm"
              title="Two slow days in Dambulla."
              copy="Not a schedule — just a shape for your days. We'll help you adjust it around the weather, the crowds and how late you want breakfast."
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {itinerary.map((day, d) => (
              <Reveal key={day.day} delay={d * 0.1}>
                <div className="h-full rounded-[1.75rem] border border-forest/10 bg-cream p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-moss">
                      {day.day}
                    </p>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 text-forest">
                      <Clock size={15} strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[1.65rem] leading-tight tracking-[-0.02em] text-forest">
                    {day.title}
                  </h3>
                  <div className="mt-6 space-y-0">
                    {day.items.map((item, i) => (
                      <div key={item.time} className="relative flex gap-5 pb-6 last:pb-0">
                        {i < day.items.length - 1 && (
                          <span className="absolute left-[27px] top-7 h-full w-px bg-forest/10" />
                        )}
                        <span className="z-10 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border border-forest/10 bg-mist text-forest">
                          <span className="font-display text-[0.82rem] leading-none">
                            {item.time}
                          </span>
                        </span>
                        <p className="pt-2 text-[0.82rem] leading-relaxed text-ink/60">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Further afield"
              title="More nearby."
              copy="If you have another day — or three — here is what else is close to the garden."
            />
          </Reveal>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map((group, i) => (
              <Reveal key={group.group} delay={i * 0.05}>
                <h3 className="border-b border-forest/15 pb-3 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-moss">
                  {group.group}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-3 text-[0.8rem] leading-snug text-ink/60"
                    >
                      <span>{item.name}</span>
                      <span className="shrink-0 text-[0.65rem] text-ink/35">
                        {item.distance}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-forest/10 bg-mist/60 p-7 sm:p-9">
              <div className="grid gap-8 sm:grid-cols-3">
                {practical.map((tip) => (
                  <div key={tip.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-cream text-forest">
                      <tip.icon size={17} strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-forest">{tip.title}</h3>
                      <p className="mt-1.5 text-[0.76rem] leading-relaxed text-ink/55">
                        {tip.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-forest/10 pt-6">
                <MapPin size={15} strokeWidth={1.6} className="text-moss" />
                <p className="text-[0.75rem] text-ink/50">
                  {site.address}
                </p>
                <ButtonLink
                  href={site.mapUrl}
                  external
                  variant="text"
                  size="sm"
                  className="ml-auto"
                  arrow="up-right"
                >
                  Open map
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <BookingCta
        image="/images/places/sigiriya.jpg"
        imageAlt="Sigiriya rock seen from a distance across the fields"
        eyebrow="Base camp"
        title={
          <>
            Come for the sights.
            <br />
            Stay for the garden.
          </>
        }
        copy="Make the resort your base for the Cultural Triangle — and your excuse to slow down in between."
      >
        <QuickBook />
      </BookingCta>
    </>
  );
}
