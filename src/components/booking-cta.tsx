import Image from "next/image";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui";

export function BookingCta({
  image,
  imageAlt,
  eyebrow = "Your escape begins",
  title,
  copy,
  children,
  position = "center",
}: {
  image: string;
  imageAlt: string;
  eyebrow?: string;
  title: ReactNode;
  copy?: string;
  children: ReactNode;
  position?: "center" | "left";
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 py-24 text-cream sm:py-32">
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/85 via-forest-950/55 to-forest-950/95" />
      <div
        className={`container relative flex flex-col ${
          position === "center" ? "items-center text-center" : "items-start text-left"
        }`}
      >
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h2 className="mt-6 max-w-3xl text-balance text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.96] tracking-[-0.035em] text-cream">
          {title}
        </h2>
        {copy && (
          <p
            className={`mt-5 max-w-xl text-pretty text-sm leading-relaxed text-cream/65 ${
              position === "center" ? "mx-auto" : ""
            }`}
          >
            {copy}
          </p>
        )}
        <div className={`mt-9 w-full ${position === "center" ? "max-w-3xl" : "max-w-3xl"}`}>
          {children}
        </div>
      </div>
    </section>
  );
}
