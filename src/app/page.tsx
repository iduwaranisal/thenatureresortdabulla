import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  CarFront,
  Check,
  Coffee,
  Leaf,
  MapPin,
  Star,
  UtensilsCrossed,
  WifiOff,
} from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Eyebrow, SectionHeading, Stars } from "@/components/ui";
import { RoomCard } from "@/components/room-card";
import { AmenitiesGrid } from "@/components/amenities-grid";
import { GalleryPreview } from "@/components/gallery-preview";
import { ReviewsSection } from "@/components/reviews-section";
import { LocationMap } from "@/components/location-map";
import { FaqAccordion } from "@/components/faq-accordion";
import { BookingCta } from "@/components/booking-cta";
import { QuickBook } from "@/components/quick-book";
import { experiences, faqs, site } from "@/data/site";
import { rooms } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const stats = [
  { value: "9.1", label: "Guest rating", detail: "Wonderful · 77 reviews" },
  { value: "700 m", label: "To town", detail: "Dambulla centre" },
  { value: "15 km", label: "Sigiriya Airport", detail: "Shuttle on request" },
  { value: "105", label: "Photographs", detail: "Of gardens & green days" },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee />

      <section id="resort" className="scroll-mt-24 py-24 sm:py-32">
        <div className="container">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>01 — The resort</Eyebrow>
                <h2 className="mt-6 max-w-lg text-balance text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.97] tracking-[-0.04em] text-forest">
                  A little slower.
                  <br />
                  <span className="italic text-moss">A lot greener.</span>
                </h2>
                <div className="mt-7 max-w-md space-y-4 text-[0.92rem] leading-relaxed text-ink/60">
                  <p>
                    The Nature Resort is a family home turned garden retreat, tucked down a
                    quiet lane in Aluthwaththa. Dambulla town is a seven-minute walk; the cave
                    temple is a short tuk-tuk ride; Sigiriya is an easy morning away.
                  </p>
                  <p>
                    In between, there is a courtyard full of trees, a pavilion for long
                    breakfasts, and rooms that open to the green. Nothing hurried. Nothing
                    overdone.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <ButtonLink href="/about" variant="outline">
                    Our story
                  </ButtonLink>
                  <div className="flex items-center gap-3">
                    <span className="flex -space-x-2">
                      {["/images/046_717026910.jpg", "/images/005_717026783.jpg", "/images/039_717026627.jpg"].map(
                        (src) => (
                          <span
                            key={src}
                            className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-cream"
                          >
                            <Image src={src} alt="" fill sizes="32px" className="object-cover" />
                          </span>
                        ),
                      )}
                    </span>
                    <p className="text-[0.65rem] leading-tight text-ink/45">
                      Hosted by a Sri Lankan
                      <br />
                      family, since day one.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.12}>
                <div className="grid grid-cols-12 gap-3 sm:gap-4">
                  <div className="col-span-7 overflow-hidden rounded-[1.5rem]">
                    <div className="relative aspect-[4/5]">
                      <Image
                        src="/images/029_717026504.jpg"
                        alt="Wrought-iron chairs on the garden terrace at The Nature Resort"
                        fill
                        sizes="(min-width: 1024px) 34vw, 58vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="col-span-5 flex flex-col gap-3 pt-10 sm:gap-4 sm:pt-16">
                    <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                      <Image
                        src="/images/046_717026910.jpg"
                        alt="Lush courtyard garden with potted plants and trees"
                        fill
                        sizes="(min-width: 1024px) 24vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                      <Image
                        src="/images/074_717027155.jpg"
                        alt="Open-air dining pavilion with wooden tables"
                        fill
                        sizes="(min-width: 1024px) 24vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="relative z-10 -mt-10 ml-6 max-w-xs rounded-2xl border border-forest/10 bg-cream p-5 shadow-soft sm:-mt-14 sm:ml-12 sm:p-6">
                  <Leaf size={17} strokeWidth={1.4} className="text-moss" />
                  <p className="mt-3 font-display text-lg leading-snug text-forest">
                    “The garden is the heart of the house. Everything else follows.”
                  </p>
                  <p className="mt-3 text-[0.58rem] uppercase tracking-[0.18em] text-ink/40">
                    A note from your hosts
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-20 grid grid-cols-2 gap-y-8 border-y border-forest/10 py-8 sm:mt-24 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-forest/10">
              {stats.map((stat) => (
                <div key={stat.label} className="sm:px-8 sm:first:pl-0">
                  <p className="font-display text-[2rem] leading-none tracking-[-0.03em] text-forest sm:text-[2.4rem]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink/50">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[0.65rem] text-ink/35">{stat.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="02 — Rooms & rates"
              title={
                <>
                  Rest easy.
                  <br />
                  Wake to the garden.
                </>
              }
              copy="Three simple, spacious rooms with garden views, private terraces and breakfast included. No fuss, no television — just the sound of birds and a very good bed."
              action={
                <ButtonLink href="/rooms" variant="outline">
                  All rooms
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {rooms.map((room, i) => (
              <Reveal key={room.slug} delay={i * 0.08}>
                <RoomCard room={room} priority={i === 0} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-forest/10 pt-7 text-[0.7rem] text-ink/50">
              <span className="flex items-center gap-2">
                <Coffee size={13} strokeWidth={1.6} className="text-moss" />
                Breakfast included
              </span>
              <span className="flex items-center gap-2">
                <CarFront size={13} strokeWidth={1.6} className="text-moss" />
                Free private parking
              </span>
              <span className="flex items-center gap-2">
                <Check size={13} strokeWidth={2} className="text-moss" />
                Pay at the property on selected rates
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist/60 py-24 sm:py-32">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="03 — Experiences"
              title={
                <>
                  The Cultural Triangle
                  <br />
                  at your door.
                </>
              }
              copy="Ancient caves, a sky fortress and an elephant gathering — all within an easy drive of the garden. We'll help you time it right, pack a breakfast and find the quiet corners."
              action={
                <ButtonLink href="/experiences" variant="outline">
                  Explore experiences
                </ButtonLink>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((exp, i) => (
              <Reveal key={exp.slug} delay={i * 0.07}>
                <Link
                  href={`/experiences#${exp.slug}`}
                  className="group relative block overflow-hidden rounded-[1.5rem] bg-forest-950"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={exp.image}
                      alt={exp.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover opacity-90 transition duration-[1.2s] ease-out-expo group-hover:scale-[1.045] group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
                  </div>
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-cream/90 px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">
                      {exp.distance}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-sage">
                      {exp.tag}
                    </p>
                    <h3 className="mt-1.5 font-display text-[1.45rem] leading-tight text-cream">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-[0.72rem] leading-relaxed text-cream/60">
                      {exp.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-cream/50 transition group-hover:text-cream">
                      {exp.drive}
                      <ArrowUpRight size={12} strokeWidth={1.7} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 flex items-center justify-center gap-2 text-center text-[0.65rem] text-ink/40">
              <MapPin size={12} strokeWidth={1.6} className="text-moss" />
              Distances from the resort gate. Airport transfers and local guides can be
              arranged at the front desk.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#EEF3E6] py-24 sm:py-32">
        <div className="container grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>04 — Breakfast & dining</Eyebrow>
              <h2 className="mt-6 max-w-md text-balance text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.97] tracking-[-0.04em] text-forest">
                Mornings taste
                <br />
                <span className="italic text-moss">better here.</span>
              </h2>
              <p className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-ink/60">
                Breakfast is included with every room and served in the open-air pavilion,
                surrounded by trees. Fruit from the market, eggs cooked to order, proper Sri
                Lankan tea — and no reason to rush.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Continental", "Full English/Irish", "Vegetarian", "Gluten-free", "Asian"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-forest/15 bg-cream/60 px-3.5 py-1.5 text-[0.65rem] text-forest/70"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>

              <ul className="mt-8 space-y-3 text-[0.82rem] text-ink/60">
                <li className="flex items-center gap-3">
                  <Coffee size={15} strokeWidth={1.6} className="text-moss" />
                  Served each morning in the garden pavilion
                </li>
                <li className="flex items-center gap-3">
                  <UtensilsCrossed size={15} strokeWidth={1.6} className="text-moss" />
                  Home-cooked dinners available on request
                </li>
                <li className="flex items-center gap-3">
                  <Leaf size={15} strokeWidth={1.6} className="text-moss" />
                  Packed breakfasts for early Sigiriya starts
                </li>
              </ul>

              <ButtonLink href="/rooms" className="mt-8">
                Stay with breakfast
              </ButtonLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                  <Image
                    src="/images/039_717026627.jpg"
                    alt="A home-cooked breakfast spread with fruit, toast and eggs"
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-10 left-5 w-[42%] overflow-hidden rounded-[1.25rem] border-4 border-[#EEF3E6] shadow-lift sm:left-8 sm:w-[38%]">
                  <div className="relative aspect-square">
                    <Image
                      src="/images/014_717026382.jpg"
                      alt="Fresh orange juice and toast at breakfast"
                      fill
                      sizes="(min-width: 1024px) 22vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -right-2 -top-6 flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full border border-forest/10 bg-cream text-center shadow-soft sm:-right-5 sm:h-[120px] sm:w-[120px]">
                  <Leaf size={18} strokeWidth={1.4} className="text-moss" />
                  <p className="mt-1 max-w-[80px] font-display text-[0.8rem] leading-tight text-forest">
                    Fresh from the garden
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="05 — Facilities"
              title="Everything you need. Nothing you don't."
              copy="The essentials are looked after — free parking, a 24-hour desk, bike hire and a shuttle — so your days can stay beautifully unplanned."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <AmenitiesGrid />
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-forest/10 bg-mist/50 px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <WifiOff size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-moss" />
                <p className="text-[0.8rem] leading-relaxed text-ink/60">
                  <span className="font-medium text-forest">A deliberate digital detox.</span>{" "}
                  There is no Wi-Fi at the resort — mobile data works well in Dambulla if you
                  need it.
                </p>
              </div>
              <Link
                href="/about"
                className="shrink-0 text-[0.65rem] uppercase tracking-[0.16em] text-moss transition hover:text-forest"
              >
                Good to know →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="06 — Gallery"
              title="Green days, in pictures."
              copy="A quiet look around the garden, the rooms and the breakfast table."
              action={
                <ButtonLink href="/gallery" variant="outline">
                  View gallery
                </ButtonLink>
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <GalleryPreview />
          </Reveal>
        </div>
      </section>

      <ReviewsSection />

      <section className="py-24 sm:py-32">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>07 — Location</Eyebrow>
              <h2 className="mt-6 max-w-md text-balance text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.97] tracking-[-0.04em] text-forest">
                Close to everything.
                <br />
                <span className="italic text-moss">Far from the noise.</span>
              </h2>
              <p className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-ink/60">
                Down a calm lane in Aluthwaththa, with the garden all around you — but only
                700 m from Dambulla town and minutes from the cave temple.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { name: "Dambulla Cave Temple", distance: "2.4 km" },
                  { name: "Sigiriya Lion Rock", distance: "17 km" },
                  { name: "Minneriya National Park", distance: "18 km" },
                  { name: "Sigiriya Airport", distance: "15 km" },
                  { name: "Dambulla town centre", distance: "700 m" },
                ].map((place) => (
                  <div
                    key={place.name}
                    className="flex items-center justify-between border-b border-forest/10 pb-3 text-sm"
                  >
                    <span className="flex items-center gap-2.5 text-ink/65">
                      <MapPin size={13} strokeWidth={1.6} className="text-moss" />
                      {place.name}
                    </span>
                    <span className="text-[0.72rem] text-ink/40">{place.distance}</span>
                  </div>
                ))}
              </div>

              <ButtonLink
                href={site.mapUrl}
                external
                variant="outline"
                className="mt-8"
                arrow="up-right"
              >
                Get directions
              </ButtonLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative h-[460px] overflow-hidden rounded-[1.75rem] border border-forest/10 bg-mist sm:h-[560px]">
                <LocationMap />
                <div className="pointer-events-none absolute left-4 top-4 max-w-[240px] rounded-2xl bg-cream/95 p-5 shadow-soft backdrop-blur">
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-moss">
                    You&apos;ll find us here
                  </p>
                  <p className="mt-2 font-display text-lg leading-tight text-forest">
                    Aluthwaththa, Dambulla
                  </p>
                  <p className="mt-1 text-[0.68rem] leading-relaxed text-ink/45">
                    21100, Matale District
                    <br />
                    Sri Lanka
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 border-t border-forest/10 pt-3 text-[0.62rem] text-ink/45">
                    <Star size={10} className="fill-gold text-gold" strokeWidth={0} />
                    9.3 location score
                  </div>
                </div>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.65rem] font-medium text-forest shadow-soft transition hover:bg-white"
                >
                  Open in Google Maps
                  <ArrowUpRight size={13} strokeWidth={1.7} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-forest/10 bg-ivory py-24 sm:py-28">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>08 — Good to know</Eyebrow>
              <h2 className="mt-6 text-balance text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[0.98] tracking-[-0.035em] text-forest">
                Questions,
                <br />
                answered.
              </h2>
              <p className="mt-5 max-w-xs text-[0.85rem] leading-relaxed text-ink/55">
                Can&apos;t find what you&apos;re looking for? We&apos;re a small team, and a real
                person always replies.
              </p>
              <ButtonLink href="/contact" variant="outline" className="mt-7">
                Ask us anything
              </ButtonLink>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <FaqAccordion items={faqs.slice(0, 6)} />
            </Reveal>
          </div>
        </div>
      </section>

      <BookingCta
        image="/images/082_717027257.jpg"
        imageAlt="The garden dining pavilion glowing at night"
        eyebrow="Your escape begins"
        title={
          <>
            Your slow Sri Lankan
            <br />
            escape starts here.
          </>
        }
        copy="Check availability, choose your dates and let us take care of the rest. We'll reply with a personal confirmation — no call centres, no noise."
      >
        <QuickBook />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[0.62rem] uppercase tracking-[0.16em] text-cream/50">
          <span className="flex items-center gap-2">
            <Check size={12} className="text-sage" strokeWidth={2} />
            Best direct rate
          </span>
          <span className="flex items-center gap-2">
            <Check size={12} className="text-sage" strokeWidth={2} />
            No booking fees
          </span>
          <span className="flex items-center gap-2">
            <Check size={12} className="text-sage" strokeWidth={2} />
            Real people, real replies
          </span>
        </div>
      </BookingCta>
    </>
  );
}
