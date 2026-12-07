import Link from "next/link";
import { ChevronRight, Leaf } from "lucide-react";
import { Eyebrow } from "@/components/ui";

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <section className="pb-24 pt-14 sm:pt-20">
      <div className="container max-w-4xl">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.16em] text-ink/40"
        >
          <Link href="/" className="transition hover:text-forest">
            Home
          </Link>
          <ChevronRight size={10} strokeWidth={1.8} />
          <span className="text-forest/70">{title}</span>
        </nav>

        <div className="mt-10 border-b border-forest/10 pb-10">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="mt-5 text-balance font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.04em] text-forest">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.92rem] leading-relaxed text-ink/55">{intro}</p>
          <p className="mt-5 text-[0.62rem] uppercase tracking-[0.18em] text-ink/35">
            Last updated {updated}
          </p>
        </div>

        <div className="mt-10 space-y-9">
          {sections.map((section, i) => (
            <div key={section.heading} className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-moss">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-display text-xl leading-snug text-forest">
                  {section.heading}
                </h2>
              </div>
              <div className="space-y-3 sm:col-span-8">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-[0.85rem] leading-relaxed text-ink/55">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-3 rounded-2xl border border-forest/10 bg-mist/50 px-5 py-4">
          <Leaf size={16} strokeWidth={1.5} className="shrink-0 text-moss" />
          <p className="text-[0.75rem] leading-relaxed text-ink/50">
            Questions about this page? Write to{" "}
            <a href="mailto:stay@thenatureresort.lk" className="text-forest underline underline-offset-2">
              stay@thenatureresort.lk
            </a>{" "}
            and a human will reply.
          </p>
        </div>
      </div>
    </section>
  );
}
