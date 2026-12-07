import type { Metadata } from "next";
import {
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { LocationMap } from "@/components/location-map";
import { Eyebrow, SectionHeading, ButtonLink } from "@/components/ui";
import { site, faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Contact The Nature Resort in Dambulla, Sri Lanka. Address, phone, email, WhatsApp, map and directions for your stay near Sigiriya and the Dambulla Cave Temple.",
  alternates: { canonical: "/contact" },
};

const contactCards = [
  {
    icon: Phone,
    label: "Call us",
    value: site.phone,
    href: site.phoneHref,
    note: "Front desk, 24 hours",
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: site.emailHref,
    note: "We reply within a day",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Message the family",
    href: site.whatsapp,
    note: "Quick questions welcome",
  },
  {
    icon: MapPin,
    label: "Find us",
    value: "Aluthwaththa, Dambulla",
    href: site.mapUrl,
    note: "700 m from town",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & directions"
        title={
          <>
            Say hello.
            <br />
            We&apos;ll put the kettle on.
          </>
        }
        description="Questions about dates, rooms, transfers or the best time to climb Sigiriya? A real person from the family will reply — usually within a day."
        image="/images/082_717027257.jpg"
        imageAlt="The garden pavilion at The Nature Resort illuminated at night"
        crumb="Contact"
        priority
        meta={[
          { label: "Address", value: "Dambulla 21100" },
          { label: "Phone", value: "+94 66 228 4870" },
          { label: "Languages", value: "English" },
          { label: "Front desk", value: "24 hours" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="container">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, i) => (
              <Reveal key={card.label} delay={i * 0.05}>
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group block h-full rounded-[1.5rem] border border-forest/10 bg-white/50 p-6 transition duration-500 hover:border-forest/30 hover:bg-mist/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition duration-500 group-hover:bg-forest group-hover:text-cream">
                    <card.icon size={16} strokeWidth={1.5} />
                  </span>
                  <p className="mt-5 text-[0.55rem] uppercase tracking-[0.2em] text-ink/40">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-[0.85rem] font-medium leading-snug text-forest">
                    {card.value}
                  </p>
                  <p className="mt-1 text-[0.65rem] text-ink/40">{card.note}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Send a note</Eyebrow>
              <h2 className="mt-5 text-balance text-[clamp(2.1rem,4vw,3.3rem)] leading-[0.99] tracking-[-0.035em] text-forest">
                Ask us anything.
              </h2>
              <p className="mt-4 max-w-md text-[0.88rem] leading-relaxed text-ink/55">
                Tell us your dates, who&apos;s travelling and what would make the stay feel
                right. We&apos;ll take it from there.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="mt-7">
              <ContactForm />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.05}>
              <div className="rounded-[1.75rem] bg-forest p-7 text-cream sm:p-9">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-sage">
                  The practical bits
                </p>
                <div className="mt-7 space-y-5">
                  <div className="flex gap-4">
                    <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-sage" />
                    <div>
                      <p className="text-sm font-medium">The Nature Resort</p>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-cream/55">
                        Aluthwaththa
                        <br />
                        21100 Dambulla, Matale District
                        <br />
                        Sri Lanka
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Clock size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-sage" />
                    <div>
                      <p className="text-sm font-medium">Check-in & check-out</p>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-cream/55">
                        Check-in {site.checkIn}
                        <br />
                        Check-out {site.checkOut}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Globe size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-sage" />
                    <div>
                      <p className="text-sm font-medium">Languages</p>
                      <p className="mt-1 text-[0.8rem] text-cream/55">English</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Plane size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-sage" />
                    <div>
                      <p className="text-sm font-medium">Getting here</p>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-cream/55">
                        Sigiriya Airport — 15 km
                        <br />
                        Airport shuttle on request
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 border-t border-cream/10 pt-6">
                  <ButtonLink
                    href={site.mapUrl}
                    external
                    variant="light"
                    size="sm"
                    arrow="up-right"
                  >
                    Directions
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-4 rounded-[1.75rem] border border-forest/10 bg-mist/50 p-7">
                <p className="font-display text-xl leading-snug text-forest">
                  Looking for a quick answer?
                </p>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-ink/50">
                  Our most-asked questions are answered below — from Wi-Fi to airport
                  transfers.
                </p>
                <a
                  href="#contact-faq"
                  className="mt-4 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.16em] text-moss transition hover:text-forest"
                >
                  Read the FAQs ↓
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container">
          <Reveal>
            <div className="relative h-[440px] overflow-hidden rounded-[2rem] border border-forest/10 bg-mist sm:h-[540px]">
              <LocationMap />
              <div className="pointer-events-none absolute left-5 top-5 max-w-[250px] rounded-2xl bg-cream/95 p-5 shadow-soft backdrop-blur">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-moss">
                  Directions
                </p>
                <p className="mt-2 font-display text-xl leading-tight text-forest">
                  Down a quiet lane,
                  <br />
                  off the Dambulla road.
                </p>
                <p className="mt-2 text-[0.66rem] leading-relaxed text-ink/45">
                  Look for the green gate and the trees. Call us if you get lost — it happens,
                  happily.
                </p>
              </div>
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[0.65rem] font-medium text-cream shadow-soft transition hover:bg-forest-700"
              >
                Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact-faq" className="scroll-mt-28 border-t border-forest/10 bg-ivory py-24">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="mt-5 text-balance text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.99] tracking-[-0.035em] text-forest">
                Before you
                <br />
                pack.
              </h2>
              <p className="mt-4 max-w-xs text-[0.85rem] leading-relaxed text-ink/55">
                A few things guests often ask. Anything else, just write to us.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <FaqAccordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
