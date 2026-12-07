import type { Metadata } from "next";
import Image from "next/image";
import {
  Coffee,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sun,
  UtensilsCrossed,
  WifiOff,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { AmenitiesGrid } from "@/components/amenities-grid";
import { Review } from "@/components/review-inline";
import { ReviewsSection } from "@/components/reviews-section";
import { BookingCta } from "@/components/booking-cta";
import { QuickBook } from "@/components/quick-book";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The Nature Resort is a family-run garden retreat in Dambulla, Sri Lanka. Meet the family, the garden and the slow, green philosophy behind the rooms.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Leaf,
    title: "Grown, not built",
    text: "The garden came first. The rooms sit quietly among trees that have been here far longer than we have.",
  },
  {
    icon: HeartHandshake,
    title: "Hosted like family",
    text: "No uniforms, no scripts. Just a family home where guests are welcomed with a drink and honest advice.",
  },
  {
    icon: Sun,
    title: "Close, but calm",
    text: "700 m from town and minutes from the cave temple — yet tucked away down a lane where the loudest thing is a bird.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={
          <>
            A family home,
            <br />
            with the garden left wild.
          </>
        }
        description="The Nature Resort began as a house in Dambulla, surrounded by trees. It is still a house in Dambulla, surrounded by trees — just with a few more beds and a very long breakfast table."
        image="/images/100_717027427.jpg"
        imageAlt="The garden at The Nature Resort under a canopy of trees"
        crumb="About"
        priority
        meta={[
          { label: "Family-run", value: "Since day one" },
          { label: "To town", value: "700 m" },
          { label: "Guest rating", value: "9.1 / 10" },
          { label: "Rooms", value: "03" },
        ]}
      />

      <section className="py-24 sm:py-32">
        <div className="container grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>The beginning</Eyebrow>
              <h2 className="mt-6 max-w-md text-balance text-[clamp(2.4rem,4.5vw,4rem)] leading-[0.97] tracking-[-0.04em] text-forest">
                The garden was
                <br />
                <span className="italic text-moss">always the point.</span>
              </h2>
              <div className="mt-7 max-w-md space-y-4 text-[0.92rem] leading-relaxed text-ink/60">
                <p>
                  We built The Nature Resort around the courtyard — not the other way around.
                  Trees were kept, paths were laid between them, and the rooms were kept
                  simple: a cool bed, a warm shower, a door to the green.
                </p>
                <p>
                  Guests arrive for Sigiriya and Dambulla, then discover the garden. Breakfast
                  stretches into late morning. Somebody falls asleep in a chair. A monitor
                  lizard crosses the paving. It is not a resort in the polished sense; it is a
                  home that happens to welcome travellers.
                </p>
                <p>
                  We are still the ones who make your breakfast, pour your tea and wave you off
                  at the gate. That will not change.
                </p>
              </div>
              <p className="mt-7 font-display text-xl italic text-forest/70">
                — Your hosts, The Nature Resort
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-12 gap-3">
                <div className="relative col-span-8 aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/004_717026080.jpg"
                    alt="The Nature Resort house framed by tall trees"
                    fill
                    sizes="(min-width: 1024px) 40vw, 66vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative col-span-4 aspect-[3/4] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/046_717026910.jpg"
                    alt="Courtyard garden with palm trees and greenery"
                    fill
                    sizes="(min-width: 1024px) 20vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative col-span-5 aspect-square overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/029_717026504.jpg"
                    alt="The garden terrace with wrought-iron chairs"
                    fill
                    sizes="(min-width: 1024px) 24vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative col-span-7 aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/074_717027155.jpg"
                    alt="The open-air dining pavilion"
                    fill
                    sizes="(min-width: 1024px) 34vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-forest/10 bg-cream px-5 py-4">
                <Coffee size={17} strokeWidth={1.5} className="shrink-0 text-moss" />
                <p className="text-[0.76rem] leading-relaxed text-ink/55">
                  “The welcome drink and the breakfast were highlights of our whole trip.”
                  <span className="ml-1 text-ink/35">— Aiko, Japan</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#EEF3E6] py-24">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="What we believe"
              title="Small, green, and genuinely hosted."
              copy="We are not trying to be the biggest or the glossiest. We are trying to be the place you remember."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.06}>
                <div className="h-full rounded-[1.5rem] border border-forest/10 bg-cream p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-forest">
                    <value.icon size={18} strokeWidth={1.4} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-forest">{value.title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/55">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                  <Image
                    src="/images/046_717026910.jpg"
                    alt="The leafy courtyard and stone paths at The Nature Resort"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-3 hidden rounded-2xl bg-forest px-6 py-5 text-cream shadow-lift sm:block">
                  <p className="font-display text-3xl leading-none">06:30</p>
                  <p className="mt-1 text-[0.55rem] uppercase tracking-[0.18em] text-cream/50">
                    The best hour in the garden
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <Eyebrow>The garden</Eyebrow>
              <h2 className="mt-6 max-w-md text-balance text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[0.98] tracking-[-0.035em] text-forest">
                Come for the sights.
                <br />
                <span className="italic text-moss">Stay for the stillness.</span>
              </h2>
              <p className="mt-6 max-w-md text-[0.9rem] leading-relaxed text-ink/60">
                Outdoor furniture under the trees, a pavilion for breakfast, a terrace outside
                your room and enough shade to lose an afternoon in. There are no scheduled
                activities and no music by the pool — because there is no pool, and because
                quiet is the point.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  "Outdoor dining and shaded seating",
                  "Private terraces in every room",
                  "A garden that is genuinely lived-in",
                  "No Wi-Fi, by design",
                  "Family rooms and free parking",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[0.82rem] text-ink/60">
                    <span className="h-1 w-1 rounded-full bg-moss" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-forest/10 bg-mist/50 p-4">
                <WifiOff size={17} strokeWidth={1.5} className="shrink-0 text-moss" />
                <p className="text-[0.72rem] leading-relaxed text-ink/55">
                  We know — no Wi-Fi sounds unusual. Trust us: the garden is better company.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-forest/10 bg-ivory py-24">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="The essentials"
              title="Looked after, without fuss."
              copy="The things that make a stay easy — from the airport shuttle to the kettle in your room."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <AmenitiesGrid />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: UtensilsCrossed, text: "Home-cooked dinners on request" },
                { icon: ShieldCheck, text: "24-hour security and front desk" },
                { icon: HeartHandshake, text: "Family rooms and baby safety gates" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 rounded-2xl border border-forest/10 px-4 py-3.5 text-[0.75rem] text-ink/55"
                >
                  <item.icon size={15} strokeWidth={1.5} className="shrink-0 text-moss" />
                  {item.text}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>From our guests</Eyebrow>
              <h2 className="mt-5 max-w-sm text-balance text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.99] tracking-[-0.035em] text-forest">
                The reviews say it better.
              </h2>
              <p className="mt-4 max-w-xs text-[0.85rem] leading-relaxed text-ink/55">
                9.1 out of 10 across 77 reviews — with staff and cleanliness rated highest.
              </p>
              <ButtonLink href="/contact" variant="outline" className="mt-7">
                Come and see
              </ButtonLink>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <Review />
            </Reveal>
          </div>
        </div>
      </section>

      <ReviewsSection />

      <BookingCta
        image="/images/074_717027155.jpg"
        imageAlt="The open-air pavilion surrounded by trees"
        eyebrow="Come as a guest"
        title={
          <>
            Leave as
            <br />
            a friend.
          </>
        }
        copy="That's the idea, anyway. Check your dates and let's see if the garden has room for you."
      >
        <QuickBook />
      </BookingCta>
    </>
  );
}
