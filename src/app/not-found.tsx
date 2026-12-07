import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden bg-forest-950 py-24 text-cream">
      <Image
        src="/images/100_717027427.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/85 to-forest-950/40" />
      <div className="container relative">
        <p className="flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-sage">
          <span className="h-px w-8 bg-sage/60" />
          404 · Off the path
        </p>
        <h1 className="mt-6 max-w-3xl text-balance text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.94] tracking-[-0.04em] text-cream">
          You&apos;ve wandered
          <br />
          <span className="italic text-sage">off the garden path.</span>
        </h1>
        <p className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-cream/60">
          The page you were looking for has grown over. Let&apos;s get you back to somewhere
          greener.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-full bg-cream px-6 py-3.5 text-sm font-medium text-forest transition hover:bg-white"
          >
            <Leaf size={15} strokeWidth={1.6} />
            Back to the garden
          </Link>
          <Link
            href="/rooms"
            className="group inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm text-cream transition hover:border-cream hover:bg-cream hover:text-forest"
          >
            See the rooms
            <ArrowRight
              size={15}
              strokeWidth={1.7}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
