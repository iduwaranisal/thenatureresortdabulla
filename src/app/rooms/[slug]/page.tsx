import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  Check,
  ChevronRight,
  Coffee,
  Leaf,
  MapPin,
  Maximize,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Review } from "@/components/review-inline";
import { RoomGallery } from "@/components/room-gallery";
import { RoomBookingCard } from "@/components/room-booking-card";
import { RoomCard } from "@/components/room-card";
import { ReviewsSection } from "@/components/reviews-section";
import { BookingCta } from "@/components/booking-cta";
import { QuickBook } from "@/components/quick-book";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { rooms } from "@/data/site";
import { formatLKR } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};
  return {
    title: room.name,
    description: `${room.tagline} ${room.description} From ${formatLKR(room.price)} per night, breakfast included.`,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: {
      title: `${room.name} — The Nature Resort, Dambulla`,
      description: room.description,
      images: [{ url: room.images[0].src, alt: room.images[0].alt }],
    },
  };
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();

  const related = rooms.filter((r) => r.slug !== room.slug).slice(0, 2);

  return (
    <>
      <div className="border-b border-forest/10 bg-cream">
        <div className="container flex items-center gap-2 py-4 text-[0.62rem] uppercase tracking-[0.16em] text-ink/40">
          <Link href="/" className="transition hover:text-forest">
            Home
          </Link>
          <ChevronRight size={10} strokeWidth={1.8} />
          <Link href="/rooms" className="transition hover:text-forest">
            Rooms
          </Link>
          <ChevronRight size={10} strokeWidth={1.8} />
          <span className="text-forest/70">{room.name}</span>
        </div>
      </div>

      <section className="pb-10 pt-10 sm:pt-14">
        <div className="container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow>{room.badge}</Eyebrow>
              <h1 className="mt-4 max-w-2xl text-balance text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.96] tracking-[-0.04em] text-forest">
                {room.name}
              </h1>
              <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink/55">
                {room.tagline}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.7rem] text-ink/50">
                <span className="flex items-center gap-2">
                  <MapPin size={13} strokeWidth={1.6} className="text-moss" />
                  Aluthwaththa, Dambulla
                </span>
                <span className="flex items-center gap-2">
                  <Coffee size={13} strokeWidth={1.6} className="text-moss" />
                  Breakfast included
                </span>
                <span className="flex items-center gap-2">
                  <Leaf size={13} strokeWidth={1.6} className="text-moss" />
                  Garden view
                </span>
              </div>
            </div>
            <div className="shrink-0 lg:text-right">
              <p className="text-[0.55rem] uppercase tracking-[0.2em] text-ink/40">
                From, per night
              </p>
              <p className="mt-1 font-display text-3xl text-forest">{formatLKR(room.price)}</p>
              <p className="mt-1 text-[0.65rem] text-ink/40">{room.rateNote}</p>
            </div>
          </div>

          <Reveal className="mt-8">
            <RoomGallery room={room} />
          </Reveal>
        </div>
      </section>

      <section className="pb-24 pt-10">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.02] tracking-[-0.03em] text-forest">
                The room
              </h2>
              <div className="mt-5 space-y-4 text-[0.92rem] leading-relaxed text-ink/60">
                {room.longDescription.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { icon: Maximize, label: "Room size", value: room.size },
                  { icon: BedDouble, label: "Beds", value: room.bedLabel },
                  { icon: Users, label: "Sleeps", value: `Up to ${room.guests}` },
                  { icon: Leaf, label: "View", value: room.view },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-forest/10 bg-white/50 p-4"
                  >
                    <item.icon size={16} strokeWidth={1.5} className="text-moss" />
                    <p className="mt-3 text-[0.55rem] uppercase tracking-[0.16em] text-ink/40">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[0.78rem] font-medium text-forest">{item.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-12">
                <h2 className="font-display text-[1.7rem] tracking-[-0.02em] text-forest">
                  In the room
                </h2>
                <div className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {room.amenities.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 border-b border-forest/10 pb-3 text-[0.82rem] text-ink/60"
                    >
                      <Check size={13} strokeWidth={2} className="shrink-0 text-moss" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-12 rounded-[1.5rem] border border-forest/10 bg-mist/50 p-6 sm:p-8">
                <h2 className="font-display text-[1.5rem] tracking-[-0.02em] text-forest">
                  Good to know
                </h2>
                <ul className="mt-4 grid gap-2.5 text-[0.8rem] leading-relaxed text-ink/55 sm:grid-cols-2">
                  {room.goodToKnow.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-moss" />
                      {item}
                    </li>
                  ))}
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-moss" />
                    Pets welcome, free of charge
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-moss" />
                    Flexible and non-refundable rates available
                  </li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/contact" variant="outline" size="sm">
                    Ask about this room
                  </ButtonLink>
                  <ButtonLink href="/rooms" variant="text" size="sm" icon={false}>
                    ← All rooms
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <Review />
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <RoomBookingCard room={room} />
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-forest/10 bg-ivory py-20">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Keep exploring</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] leading-tight tracking-[-0.03em] text-forest">
                Other rooms in the garden.
              </h2>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-moss transition hover:text-forest"
            >
              <ArrowLeft size={13} strokeWidth={1.7} />
              All rooms
            </Link>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {related.map((item) => (
              <RoomCard key={item.slug} room={item} />
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />

      <BookingCta
        image="/images/001_717026989.jpg"
        imageAlt="The Nature Resort pavilion illuminated at night"
        eyebrow="Make it yours"
        title={
          <>
            A green room,
            <br />
            waiting for you.
          </>
        }
        copy="Check your dates and send a request — we'll reply personally with availability and the best direct rate."
      >
        <QuickBook />
      </BookingCta>
    </>
  );
}
