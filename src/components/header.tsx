"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, Star, X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "@/components/logo";
import { site } from "@/data/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <div className="bg-forest-950 text-cream/75">
        <div className="container flex h-9 items-center justify-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.18em] sm:justify-between">
          <p className="flex items-center gap-2">
            <Star size={10} className="fill-gold text-gold" strokeWidth={0} />
            <span className="hidden sm:inline">A family-run garden retreat in Dambulla</span>
            <span className="sm:hidden">Garden retreat · Dambulla</span>
          </p>
          <p className="hidden items-center gap-4 sm:flex">
            <span>Best rate when you book direct</span>
            <Link
              href="/book"
              className="link-underline text-cream/90 hover:text-cream"
            >
              Check availability
            </Link>
          </p>
        </div>
      </div>

      <header
        className={clsx(
          "sticky top-0 z-50 border-b transition-all duration-500",
          scrolled
            ? "border-forest/10 bg-cream/90 shadow-[0_12px_30px_-24px_rgba(16,45,33,0.45)] backdrop-blur-xl"
            : "border-transparent bg-cream/80 backdrop-blur-md",
        )}
      >
        <div className="container flex h-[76px] items-center justify-between gap-6">
          <Link href="/" aria-label="The Nature Resort — home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "relative py-2 text-[0.78rem] font-medium tracking-[0.02em] transition-colors",
                  isActive(item.href) ? "text-forest" : "text-ink/60 hover:text-forest",
                )}
              >
                {item.label}
                <span
                  className={clsx(
                    "absolute -bottom-0.5 left-0 h-px bg-forest transition-all duration-500 ease-out-expo",
                    isActive(item.href) ? "w-full" : "w-0",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-xs font-medium text-ink/60 transition hover:text-forest xl:flex"
            >
              <Phone size={14} strokeWidth={1.6} />
              {site.phone}
            </a>
            <Link
              href="/book"
              className="hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-medium text-cream transition-all duration-500 hover:bg-forest-700 sm:inline-flex"
            >
              Book a stay
              <ArrowUpRight size={14} strokeWidth={1.8} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition hover:bg-mist lg:hidden"
            >
              <Menu size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-cream text-forest"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container flex h-[76px] shrink-0 items-center justify-between">
              <Logo compact />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 transition hover:bg-mist"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            <div className="container flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-6">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.5 }}
                  >
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between border-b border-forest/10 py-4"
                    >
                      <span className="font-display text-[2.1rem] leading-none tracking-tight">
                        {item.label}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 transition group-hover:bg-forest group-hover:text-cream">
                        <ArrowUpRight size={15} strokeWidth={1.6} />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-10 space-y-5">
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm text-cream"
                  >
                    Check availability
                    <ArrowUpRight size={15} strokeWidth={1.7} />
                  </Link>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 text-sm"
                  >
                    <Phone size={15} strokeWidth={1.6} />
                    Call us
                  </a>
                </div>
                <div className="text-sm leading-relaxed text-ink/55">
                  <p>{site.address}</p>
                  <p className="mt-1">{site.email}</p>
                  <p className="mt-1">{site.phone}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
