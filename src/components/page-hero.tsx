import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  meta,
  crumb,
  priority = false,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image: string;
  imageAlt: string;
  meta?: { label: string; value: string }[];
  crumb: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 text-cream">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/70 to-forest-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/30" />

      <svg
        aria-hidden="true"
        viewBox="0 0 300 420"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className="pointer-events-none absolute -right-8 bottom-0 h-[420px] w-[300px] text-cream/10"
      >
        <path d="M150 420C150 300 150 170 210 10" />
        <path d="M190 90c-50-5-78-38-80-92 50 5 80 40 80 92Z" />
        <path d="M170 180c-48-8-74-38-78-90 48 4 78 40 78 90Z" />
        <path d="M150 270c-45 0-73-26-84-72 45-2 80 26 84 72Z" />
        <path d="M205 60c48-18 76-52 80-106-48 8-76 44-80 106Z" />
      </svg>

      <div className="container relative flex min-h-[520px] flex-col justify-end pb-10 pt-16 sm:min-h-[560px] sm:pb-14 lg:min-h-[600px] lg:pt-24">
        <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.18em] text-cream/45">
          <Link href="/" className="transition hover:text-cream">
            Home
          </Link>
          <ChevronRight size={11} strokeWidth={1.6} />
          <span className="text-cream/75">{crumb}</span>
        </nav>

        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.8rem,6.4vw,5.9rem)] leading-[0.94] tracking-[-0.04em] text-cream">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-cream/65">
            {description}
          </p>
        )}

        {children}

        {meta && meta.length > 0 && (
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-cream/15 pt-7 sm:flex sm:flex-wrap sm:gap-x-14">
            {meta.map((m) => (
              <div key={m.label}>
                <p className="font-display text-2xl leading-none text-cream">{m.value}</p>
                <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-cream/45">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
