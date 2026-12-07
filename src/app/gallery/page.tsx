import type { Metadata } from "next";
import { Camera, Leaf } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { BookingCta } from "@/components/booking-cta";
import { QuickBook } from "@/components/quick-book";
import { gallery } from "@/data/site";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "A photo tour of The Nature Resort, Dambulla — garden rooms, the leafy courtyard, breakfast in the pavilion and the small details in between.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Photo gallery"
        title={
          <>
            A quiet look
            <br />
            around the garden.
          </>
        }
        description="Rooms with green views, breakfast under the trees, frangipani in the courtyard and the warm glow of the pavilion after dark."
        image="/images/074_717027155.jpg"
        imageAlt="The open-air dining pavilion at The Nature Resort"
        crumb="Gallery"
        priority
        meta={[
          { label: "Photographs", value: String(gallery.length).padStart(2, "0") },
          { label: "Rooms", value: "03" },
          { label: "Garden", value: "All yours" },
          { label: "Breakfast", value: "Included" },
        ]}
      />

      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>The real thing</Eyebrow>
                <h2 className="mt-5 max-w-2xl text-balance text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[0.99] tracking-[-0.035em] text-forest">
                  No filters, no stock photos.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <p className="max-w-md text-[0.88rem] leading-relaxed text-ink/55 lg:ml-auto lg:text-right">
                  Every photograph here was taken at the resort. It is a family home, not a
                  glossy hotel — what you see is what you wake up to.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.08}>
            <GalleryGrid items={gallery} />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-forest/10 bg-mist/50 px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Camera size={16} strokeWidth={1.5} className="text-moss" />
                <p className="text-[0.78rem] text-ink/55">
                  More than 100 photographs in total — ask us for a closer look during your
                  stay.
                </p>
              </div>
              <ButtonLink href="/rooms" variant="text" size="sm" className="shrink-0">
                Explore the rooms
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="container">
          <Reveal>
            <div className="flex flex-col items-center gap-4 text-center">
              <Leaf size={20} strokeWidth={1.3} className="text-moss" />
              <p className="max-w-2xl font-display text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug tracking-[-0.01em] text-forest/80">
                “The garden is the kind of place where you accidentally do nothing all
                afternoon — in the best way.”
              </p>
              <p className="text-[0.6rem] uppercase tracking-[0.2em] text-ink/40">
                A guest, February 2026
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <BookingCta
        image="/images/029_717026504.jpg"
        imageAlt="The garden terrace with wrought-iron chairs"
        eyebrow="See it for yourself"
        title={
          <>
            The photos are good.
            <br />
            The birdsong is better.
          </>
        }
        copy="Choose your dates and come see what the camera can't quite capture."
      >
        <QuickBook />
      </BookingCta>
    </>
  );
}
