import type { Metadata } from "next";
import {
  BadgePercent,
  CalendarCheck,
  Check,
  CreditCard,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { Eyebrow, SectionHeading } from "@/components/ui";
import { faqs, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Check availability and request your garden room at The Nature Resort, Dambulla. Best direct rate, breakfast included, no payment taken now.",
  alternates: { canonical: "/book" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0];
  return value;
}

const reasons = [
  {
    icon: BadgePercent,
    title: "Best direct rate",
    text: "No booking commissions, no middlemen. We pass the difference on to you.",
  },
  {
    icon: HeartHandshake,
    title: "A real conversation",
    text: "Your request is read by the family, not a call centre. Ask us anything.",
  },
  {
    icon: ShieldCheck,
    title: "Flexible where it matters",
    text: "Choose a flexible rate with free cancellation, or a lower non-refundable rate.",
  },
];

const policies = [
  {
    icon: CalendarCheck,
    title: "Check-in & out",
    text: "Check-in from 12:00 to 23:00. Check-out until 10:00. Private check-in available.",
  },
  {
    icon: CreditCard,
    title: "Payment",
    text: "Pay at the property on selected rates. No credit card needed to reserve those.",
  },
  {
    icon: MessageCircle,
    title: "Cancellation",
    text: "Flexible rates can be cancelled free until 6:00 PM on arrival day. Details with your confirmation.",
  },
  {
    icon: Check,
    title: "Good to know",
    text: "Breakfast included. Pets stay free. Children welcome. No parties or smoking.",
  },
];

export default async function BookPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const room = first(sp.room);
  const checkin = first(sp.checkin);
  const checkout = first(sp.checkout);
  const guests = first(sp.guests);

  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title={
          <>
            Check availability.
            <br />
            We&apos;ll do the rest.
          </>
        }
        description="Tell us your dates and we'll reply personally with availability, the best direct rate and a little local advice for your stay."
        image="/images/097_717027401.jpg"
        imageAlt="A garden-facing room with green curtains at The Nature Resort"
        crumb="Book"
        priority
        meta={[
          { label: "No payment now", value: "Request only" },
          { label: "Breakfast", value: "Included" },
          { label: "Reply time", value: "Within 24h" },
          { label: "Direct rate", value: "Best available" },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <Eyebrow>Your stay</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] tracking-[-0.03em] text-forest">
                Plan it, slowly.
              </h2>
            </div>
            <p className="flex items-center gap-2 rounded-full border border-forest/10 bg-mist/50 px-4 py-2 text-[0.65rem] text-ink/45">
              <ShieldCheck size={13} strokeWidth={1.6} className="text-moss" />
              No payment is taken now
            </p>
          </div>

          <BookingForm
            initialRoom={room}
            initialCheckIn={checkin ?? ""}
            initialCheckOut={checkout ?? ""}
            initialGuests={guests ?? "2"}
          />
        </div>
      </section>

      <section className="border-y border-forest/10 bg-ivory py-20">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Why book direct"
              title="A better stay, straight from the family."
              copy="Booking direct means a more personal stay — and often a better rate than the platforms."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 0.06}>
                <div className="h-full rounded-[1.5rem] border border-forest/10 bg-cream p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-forest">
                    <reason.icon size={18} strokeWidth={1.4} />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-forest">{reason.title}</h3>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-ink/55">{reason.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="The fine print" title="Good to know." />
          </Reveal>
          <div className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {policies.map((policy, i) => (
              <Reveal key={policy.title} delay={i * 0.04}>
                <div>
                  <policy.icon size={18} strokeWidth={1.5} className="text-moss" />
                  <h3 className="mt-3 text-sm font-medium text-forest">{policy.title}</h3>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-ink/50">
                    {policy.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.08}>
            <p className="mt-10 border-t border-forest/10 pt-6 text-[0.75rem] leading-relaxed text-ink/40">
              Prefer to book through a platform? You can also find us on{" "}
              <a
                href={site.socials.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="text-moss underline underline-offset-2"
              >
                Booking.com
              </a>
              . But direct is always the more personal way.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-forest/10 bg-ivory py-24">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="mt-5 text-balance text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.99] tracking-[-0.035em] text-forest">
                Before you
                <br />
                book.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.06}>
              <FaqAccordion items={faqs.slice(0, 6)} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
