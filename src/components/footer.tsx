import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  BedDouble,
  CalendarCheck,
  MapPin,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Newsletter } from "@/components/newsletter";
import { site } from "@/data/site";

const explore = [
  { href: "/rooms", label: "Rooms & rates" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Photo gallery" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact & directions" },
  { href: "/book", label: "Check availability" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-cream">
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] text-cream/[0.04]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M250 470C250 300 250 160 330 20" />
        <path d="M310 110C250 95 220 55 222 0c62 8 92 47 88 110Z" />
        <path d="M288 200c-58-8-90-45-92-104 60 4 94 43 92 104Z" />
        <path d="M268 300c-55 0-90-30-100-88 58-2 96 32 100 88Z" />
        <path d="M248 400c50 0 84-28 96-84-54-2-91 30-96 84Z" />
        <path d="M325 70c55-18 90-55 96-110-58 8-94 47-96 110Z" />
        <path d="M300 165c52-8 84-38 96-92-54 0-90 32-96 92Z" />
        <path d="M280 260c48 4 82-18 100-68-50-6-89 18-100 68Z" />
      </svg>

      <div className="container relative">
        <div className="grid gap-12 border-b border-cream/10 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="The Nature Resort — home">
              <Logo invert />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/55">
              A family-run garden retreat in Dambulla — where the Cultural Triangle meets
              birdsong, home-cooked breakfast and slow, green days.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <span className="flex h-11 items-center gap-2 rounded-full border border-cream/15 px-4">
                <span className="font-display text-lg leading-none">9.1</span>
                <span className="text-[0.58rem] uppercase leading-tight tracking-[0.15em] text-cream/50">
                  Wonderful
                  <br />
                  77 reviews
                </span>
              </span>
              <a
                href={site.socials.booking}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View The Nature Resort on Booking.com"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition hover:border-cream/40 hover:text-cream"
              >
                <BedDouble size={16} strokeWidth={1.5} />
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message The Nature Resort on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition hover:border-cream/40 hover:text-cream"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
              </a>
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find The Nature Resort on the map"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition hover:border-cream/40 hover:text-cream"
              >
                <MapPin size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cream/40">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-cream/70 transition hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cream/40">
              Find us
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/65">
              <li className="flex gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-sage" strokeWidth={1.5} />
                <span>
                  Aluthwaththa
                  <br />
                  Dambulla 21100, Sri Lanka
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={15} className="mt-0.5 shrink-0 text-sage" strokeWidth={1.5} />
                <a href={site.phoneHref} className="link-underline hover:text-cream">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={15} className="mt-0.5 shrink-0 text-sage" strokeWidth={1.5} />
                <a href={site.emailHref} className="link-underline hover:text-cream">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <CalendarCheck size={15} className="mt-0.5 shrink-0 text-sage" strokeWidth={1.5} />
                <span>
                  Check-in {site.checkIn}
                  <br />
                  Check-out {site.checkOut}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cream/40">
              Letters from the garden
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-cream/55">
              A quiet note, now and then — new seasons, local festivals and the occasional
              recipe from our kitchen.
            </p>
            <Newsletter />
          </div>
        </div>

        <div className="flex flex-col gap-5 py-8 text-[0.67rem] text-cream/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} The Nature Resort, Dambulla. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="link-underline hover:text-cream/70">
              Privacy
            </Link>
            <Link href="/terms" className="link-underline hover:text-cream/70">
              Terms & cancellation
            </Link>
            <a
              href={site.socials.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cream/70"
            >
              Also on Booking.com
              <ArrowUpRight size={11} strokeWidth={1.6} />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/15 transition hover:border-cream/40 hover:text-cream"
            >
              <ArrowUp size={13} strokeWidth={1.6} />
            </a>
          </div>
        </div>

        <p className="pb-8 text-[0.6rem] leading-relaxed text-cream/20">
          Destination photography via Wikimedia Commons: Sigiriya and Minneriya (CC0);
          Dambulla Cave Temple © Pierre André Leclercq (CC BY 4.0). Resort photography
          © The Nature Resort.
        </p>
      </div>
    </footer>
  );
}
