import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BedDouble,
  Check,
  Coffee,
  Maximize,
  PawPrint,
  ShieldCheck,
  Users,
  WifiOff,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { ReviewsSection } from "@/components/reviews-section";
import { BookingCta } from "@/components/booking-cta";
import { QuickBook } from "@/components/quick-book";
import { rooms, site } from "@/data/site";
import { formatLKR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Rooms & Rates",
  description:
    "Three garden rooms at The Nature Resort, Dambulla — deluxe double, standard double and deluxe triple. Breakfast included, private terraces, garden views and rates from LKR 7,819.",
  alternates: { canonical: "/rooms" },
};

const policies = [
  { icon: Check, title: "Check-in", text: "12:00 – 23:00, every day" },
  { icon: Check, title: "Check-out", text: "Until 10:00" },
  { icon: Users, title: "Children", text: "All ages welcome. No extra beds or cribs." },
  { icon: PawPrint, title: "Pets", text: "Pets stay free of charge." },
  { icon: ShieldCheck, title: "House rules", text: "Non-smoking. No parties or events." },
  { icon: WifiOff, title: "Connectivity", text: "No Wi-Fi; a deliberate digital detox." },
];

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Rooms & rates"
        title={
          <>
            Room to breathe,
            <br />
            a garden to wake up to.
          </>
        }
        description="Three calm, uncomplicated rooms with garden views, private terraces and breakfast included. Choose the one that fits your kind of slow."
        image="/images/046_717026910.jpg"
        imageAlt="The garden courtyard at The Nature Resort"
        crumb="Rooms"
        priority
        meta={[
          { label: "Room types", value: "03" },
          { label: "From", value: "LKR 7,819" },
          { label: "Guest rating", value: "9.1 / 10" },
          { label: "Breakfast", value: "Included" },
        ]}
      />

      <section className="py-24 sm:py-28">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>The rooms</Eyebrow>
                <h2 className="mt-6 text-balance text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[0.98] tracking-[-0.035em] text-forest">
                  Simple rooms,
                  <br />
                  <span className="italic text-moss">beautifully green.</span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7 lg:pt-14">
              <Reveal delay={0.08}>
                <p className="max-w-2xl text-[0.95rem] leading-relaxed text-ink/60">
                  White walls, warm timber, cool tile and a private terrace facing the trees.
                  Each room sleeps two or three, comes with air conditioning or garden air, and
                  includes a home-cooked breakfast each morning.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[0.7rem] text-ink/50">
                  <span className="flex items-center gap-2">
                    <Coffee size={13} strokeWidth={1.6} className="text-moss" /> Breakfast
                    included
                  </span>
                  <span className="flex items-center gap-2">
                    <Maximize size={13} strokeWidth={1.6} className="text-moss" /> 16 m² rooms
                  </span>
                  <span className="flex items-center gap-2">
                    <LeafIcon /> Garden view & terrace
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-16 space-y-16 sm:space-y-20">
            {rooms.map((room, i) => (
              <Reveal key={room.slug} delay={0.05}>
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div
                    className={`lg:col-span-7 ${
                      i % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Link
                      href={`/rooms/${room.slug}`}
                      className="group relative block overflow-hidden rounded-[1.75rem]"
                    >
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={room.images[0].src}
                          alt={room.images[0].alt}
                          fill
                          sizes="(min-width: 1024px) 58vw, 100vw"
                          className="object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-[1.035]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-transparent" />
                      </div>
                      <div className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.15em] text-forest backdrop-blur">
                        {room.badge}
                      </div>
                      <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-forest transition duration-500 group-hover:bg-forest group-hover:text-cream">
                        <ArrowUpRight size={17} strokeWidth={1.6} />
                      </span>
                    </Link>
                  </div>

                  <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-moss">
                      0{i + 1} — {room.badge}
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.02] tracking-[-0.03em] text-forest">
                      {room.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/55">{room.description}</p>

                    <div className="mt-5 grid grid-cols-3 gap-3 border-y border-forest/10 py-4">
                      <div>
                        <Maximize size={14} strokeWidth={1.5} className="text-moss" />
                        <p className="mt-1.5 text-[0.68rem] text-ink/50">{room.size}</p>
                      </div>
                      <div>
                        <BedDouble size={14} strokeWidth={1.5} className="text-moss" />
                        <p className="mt-1.5 text-[0.68rem] text-ink/50">{room.beds}</p>
                      </div>
                      <div>
                        <Users size={14} strokeWidth={1.5} className="text-moss" />
                        <p className="mt-1.5 text-[0.68rem] text-ink/50">
                          Up to {room.guests}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {room.amenities.slice(0, 6).map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-mist/80 px-2.5 py-1 text-[0.6rem] text-forest/65"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="text-[0.55rem] uppercase tracking-[0.18em] text-ink/40">
                          From
                        </p>
                        <p className="mt-1 font-display text-2xl text-forest">
                          {formatLKR(room.price)}{" "}
                          <span className="font-sans text-[0.65rem] font-normal text-ink/40">
                            / night
                          </span>
                        </p>
                        <p className="text-[0.6rem] text-ink/35">{room.rateNote}</p>
                      </div>
                      <Link
                        href={`/rooms/${room.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full border border-forest/20 px-5 py-3 text-xs font-medium text-forest transition hover:bg-forest hover:text-cream"
                      >
                        View room
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.7}
                          className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="At a glance"
              title="Compare the rooms."
              copy="All rates include breakfast and free private parking. Taxes and fees are added at checkout."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <div className="overflow-x-auto rounded-2xl border border-forest/10">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-forest/10 bg-mist/50 text-[0.58rem] uppercase tracking-[0.18em] text-ink/45">
                    <th className="px-6 py-4 font-semibold">Room</th>
                    <th className="px-6 py-4 font-semibold">Size</th>
                    <th className="px-6 py-4 font-semibold">Beds</th>
                    <th className="px-6 py-4 font-semibold">Sleeps</th>
                    <th className="px-6 py-4 font-semibold">From</th>
                    <th className="px-6 py-4 font-semibold" />
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr
                      key={room.slug}
                      className="border-b border-forest/10 text-sm transition last:border-0 hover:bg-mist/30"
                    >
                      <td className="px-6 py-5">
                        <p className="font-medium text-forest">{room.name}</p>
                        <p className="mt-0.5 text-[0.65rem] text-ink/40">{room.view}</p>
                      </td>
                      <td className="px-6 py-5 text-[0.8rem] text-ink/55">{room.size}</td>
                      <td className="px-6 py-5 text-[0.8rem] text-ink/55">{room.beds}</td>
                      <td className="px-6 py-5 text-[0.8rem] text-ink/55">{room.guests}</td>
                      <td className="px-6 py-5 text-[0.82rem] font-medium text-forest">
                        {formatLKR(room.price)}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <Link
                          href={`/rooms/${room.slug}`}
                          className="text-[0.65rem] uppercase tracking-[0.14em] text-moss transition hover:text-forest"
                        >
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Good to know"
              title="The practical bits."
              copy="A few things worth knowing before you arrive. Anything else — just ask."
            />
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {policies.map((policy, i) => (
              <Reveal key={policy.title} delay={i * 0.04}>
                <div className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-forest">
                    <policy.icon size={15} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-forest">{policy.title}</p>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-ink/50">
                      {policy.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-10">
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-forest/10 bg-cream p-6">
              <p className="text-sm text-ink/55">
                Full cancellation and payment details are confirmed with your booking.
              </p>
              <ButtonLink href="/book" variant="outline" size="sm" className="ml-auto">
                Check availability
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <ReviewsSection />

      <BookingCta
        image="/images/046_717026910.jpg"
        imageAlt="Shaded courtyard and garden at The Nature Resort"
        eyebrow="Stay a little longer"
        title={
          <>
            Three rooms. One very
            <br />
            green garden.
          </>
        }
        copy="Check your dates below and we'll come back with availability and the best direct rate."
      >
        <QuickBook />
      </BookingCta>
    </>
  );
}

function LeafIcon() {
  return (
    <span className="inline-flex h-3 w-3 items-center justify-center text-moss">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3 w-3">
        <path d="M5 19C5 11 11 5 20 4c0 9-6 15-15 15Z" />
        <path d="M4 21c3-6 7-9 12-11" />
      </svg>
    </span>
  );
}
