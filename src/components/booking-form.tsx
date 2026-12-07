"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Leaf,
  ShieldCheck,
  Users,
} from "lucide-react";
import { rooms, site } from "@/data/site";
import { formatLKR, nightsBetween, prettyDate } from "@/lib/utils";

export function BookingForm({
  initialRoom,
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = "2",
}: {
  initialRoom?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: string;
}) {
  const [roomSlug, setRoomSlug] = useState(initialRoom ?? rooms[0].slug);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [adults, setAdults] = useState(initialGuests);
  const [children, setChildren] = useState("0");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [arrival, setArrival] = useState("");
  const [requests, setRequests] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const room = useMemo(
    () => rooms.find((r) => r.slug === roomSlug) ?? rooms[0],
    [roomSlug],
  );
  const nights = nightsBetween(checkIn, checkOut);
  const subtotal = room.price * Math.max(nights, 0);
  const taxes = Math.round(subtotal * site.taxRate);
  const total = subtotal + taxes;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!checkIn || !checkOut) {
      setError("Please choose your check-in and check-out dates.");
      return;
    }
    if (nights <= 0) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    setSubmitted(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 260, behavior: "smooth" });
    }
  }

  if (submitted) {
    return (
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="rounded-[1.75rem] border border-forest/10 bg-white/60 p-8 sm:p-12">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mist text-forest">
              <CheckCircle2 size={26} strokeWidth={1.4} />
            </span>
            <p className="mt-8 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss">
              Request received
            </p>
            <h2 className="mt-3 text-balance font-display text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.03em] text-forest">
              Thank you, {name.split(" ")[0] || "friend"}. We&apos;ll see you in the garden.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink/60">
              Your booking request has been prepared for our reservations team. We will
              confirm availability and the final rate by email at{" "}
              <span className="font-medium text-forest">{email}</span> within 24 hours.
            </p>

            <div className="mt-8 grid gap-4 rounded-2xl bg-mist/60 p-5 sm:grid-cols-2">
              <div>
                <p className="text-[0.55rem] uppercase tracking-[0.18em] text-ink/40">Room</p>
                <p className="mt-1 text-sm font-medium text-forest">{room.name}</p>
              </div>
              <div>
                <p className="text-[0.55rem] uppercase tracking-[0.18em] text-ink/40">
                  Dates
                </p>
                <p className="mt-1 text-sm text-forest">
                  {prettyDate(checkIn)} — {prettyDate(checkOut)} · {nights} night
                  {nights > 1 ? "s" : ""}
                </p>
              </div>
              <div>
                <p className="text-[0.55rem] uppercase tracking-[0.18em] text-ink/40">
                  Guests
                </p>
                <p className="mt-1 text-sm text-forest">
                  {adults} adult{Number(adults) > 1 ? "s" : ""}
                  {Number(children) > 0 ? ` · ${children} children` : ""}
                </p>
              </div>
              <div>
                <p className="text-[0.55rem] uppercase tracking-[0.18em] text-ink/40">
                  Estimated total
                </p>
                <p className="mt-1 text-sm font-medium text-forest">{formatLKR(total)}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm text-cream transition hover:bg-forest-700"
              >
                Browse rooms
                <ArrowRight size={15} strokeWidth={1.7} />
              </Link>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 text-sm text-forest transition hover:border-forest/50"
              >
                Message us on WhatsApp
              </a>
            </div>
            <p className="mt-6 text-[0.65rem] leading-relaxed text-ink/35">
              No payment has been taken. Rates are subject to confirmation and local taxes.
            </p>
          </div>
        </div>

        <Summary
          room={room}
          checkIn={checkIn}
          checkOut={checkOut}
          nights={nights}
          adults={adults}
          children={children}
          subtotal={subtotal}
          taxes={taxes}
          total={total}
        />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-[1.75rem] border border-forest/10 bg-white/60 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl tracking-[-0.02em] text-forest">
              Choose your room
            </h2>
            <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ink/35">
              01 / 03
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {rooms.map((option) => {
              const selected = option.slug === roomSlug;
              return (
                <label
                  key={option.slug}
                  className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-3 transition-all duration-300 ${
                    selected
                      ? "border-forest bg-mist/70 shadow-[0_8px_30px_-24px_rgba(16,45,33,0.5)]"
                      : "border-forest/10 bg-cream/60 hover:border-forest/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="room"
                    value={option.slug}
                    checked={selected}
                    onChange={() => setRoomSlug(option.slug)}
                    className="sr-only"
                  />
                  <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={option.images[0].src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-forest">{option.name}</span>
                    <span className="mt-0.5 block text-[0.7rem] text-ink/50">
                      {option.beds} · up to {option.guests} guests · {option.size}
                    </span>
                  </span>
                  <span className="hidden pr-2 text-right sm:block">
                    <span className="block text-sm font-semibold text-forest">
                      {formatLKR(option.price)}
                    </span>
                    <span className="text-[0.6rem] text-ink/40">per night</span>
                  </span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected ? "border-forest bg-forest text-cream" : "border-forest/20"
                    }`}
                  >
                    {selected && <Check size={11} strokeWidth={2.4} />}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-forest/10 bg-white/60 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl tracking-[-0.02em] text-forest">
              Your stay
            </h2>
            <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ink/35">
              02 / 03
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="checkin" className="field-label">
                Check-in
              </label>
              <div className="relative">
                <CalendarDays
                  size={15}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss"
                />
                <input
                  id="checkin"
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="field pl-10"
                />
              </div>
            </div>
            <div>
              <label htmlFor="checkout" className="field-label">
                Check-out
              </label>
              <div className="relative">
                <CalendarDays
                  size={15}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss"
                />
                <input
                  id="checkout"
                  type="date"
                  required
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="field pl-10"
                />
              </div>
            </div>
            <div>
              <label htmlFor="adults" className="field-label">
                Adults
              </label>
              <div className="relative">
                <Users
                  size={15}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss"
                />
                <select
                  id="adults"
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                  className="field appearance-none pl-10"
                >
                  {[1, 2, 3].map((n) => (
                    <option key={n} value={n}>
                      {n} adult{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="children" className="field-label">
                Children
              </label>
              <select
                id="children"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="field appearance-none"
              >
                {[0, 1, 2].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "child" : "children"}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="arrival" className="field-label">
                Estimated arrival time (optional)
              </label>
              <div className="relative">
                <Clock
                  size={15}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss"
                />
                <select
                  id="arrival"
                  value={arrival}
                  onChange={(e) => setArrival(e.target.value)}
                  className="field appearance-none pl-10"
                >
                  <option value="">Select a time</option>
                  <option value="12:00 – 14:00">12:00 – 14:00</option>
                  <option value="14:00 – 17:00">14:00 – 17:00</option>
                  <option value="17:00 – 20:00">17:00 – 20:00</option>
                  <option value="20:00 – 23:00">20:00 – 23:00</option>
                </select>
              </div>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 text-[0.68rem] leading-relaxed text-ink/40">
            <Info size={13} className="mt-0.5 shrink-0" strokeWidth={1.5} />
            Check-in is from 12:00 to 23:00. Late arrivals are welcome — just let us know.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-forest/10 bg-white/60 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl tracking-[-0.02em] text-forest">
              Your details
            </h2>
            <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ink/35">
              03 / 03
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">
                Full name
              </label>
              <input
                id="name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="field"
              />
            </div>
            <div>
              <label htmlFor="email" className="field-label">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="field"
              />
            </div>
            <div>
              <label htmlFor="phone" className="field-label">
                Phone / WhatsApp
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+94 ..."
                className="field"
              />
            </div>
            <div>
              <label htmlFor="requests" className="field-label">
                Anything we should know?
              </label>
              <input
                id="requests"
                value={requests}
                onChange={(e) => setRequests(e.target.value)}
                placeholder="Airport pickup, dietary needs, a late arrival..."
                className="field"
              />
            </div>
          </div>

          {error && (
            <p className="mt-5 rounded-xl bg-[#F6E7E1] px-4 py-3 text-xs text-[#8A3B2A]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="group mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-4 text-sm font-medium text-cream transition hover:bg-forest-700 sm:w-auto"
          >
            <Leaf size={15} strokeWidth={1.6} />
            Request to book
            <ArrowRight
              size={15}
              strokeWidth={1.8}
              className="transition group-hover:translate-x-1"
            />
          </button>
          <p className="mt-4 text-[0.65rem] leading-relaxed text-ink/35">
            No payment is taken now. This is a request, and we&apos;ll confirm availability by
            email. Prefer to talk?{" "}
            <a href={site.phoneHref} className="text-moss underline underline-offset-2">
              Call {site.phone}
            </a>
            .
          </p>
        </div>
      </div>

      <Summary
        room={room}
        checkIn={checkIn}
        checkOut={checkOut}
        nights={nights}
        adults={adults}
        children={children}
        subtotal={subtotal}
        taxes={taxes}
        total={total}
      />
    </form>
  );
}

function Summary({
  room,
  checkIn,
  checkOut,
  nights,
  adults,
  children,
  subtotal,
  taxes,
  total,
}: {
  room: (typeof rooms)[number];
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: string;
  children: string;
  subtotal: number;
  taxes: number;
  total: number;
}) {
  return (
    <aside className="lg:col-span-5">
      <div className="sticky top-28 overflow-hidden rounded-[1.75rem] border border-forest/10 bg-forest-950 text-cream shadow-lift">
        <div className="relative h-48">
          <Image
            src={room.images[0].src}
            alt={room.images[0].alt}
            fill
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
            <div>
              <p className="text-[0.55rem] uppercase tracking-[0.2em] text-cream/50">
                Your selection
              </p>
              <p className="mt-1 font-display text-2xl">{room.name}</p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20">
              <BedDouble size={15} strokeWidth={1.5} />
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-cream/50">Check-in</span>
              <span className="text-right text-cream/90">{prettyDate(checkIn)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-cream/50">Check-out</span>
              <span className="text-right text-cream/90">{prettyDate(checkOut)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-cream/50">Guests</span>
              <span className="text-right text-cream/90">
                {adults} adult{Number(adults) > 1 ? "s" : ""}
                {Number(children) > 0 ? `, ${children} children` : ""}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-cream/50">Nights</span>
              <span className="text-right text-cream/90">{nights || "—"}</span>
            </div>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-cream/10 pt-5 text-sm">
            {nights > 0 ? (
              <>
                <div className="flex justify-between gap-4">
                  <span className="text-cream/50">
                    {formatLKR(room.price)} × {nights} night{nights === 1 ? "" : "s"}
                  </span>
                  <span className="text-cream/80">{formatLKR(subtotal)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-cream/50">Taxes & fees (18%)</span>
                  <span className="text-cream/80">{formatLKR(taxes)}</span>
                </div>
              </>
            ) : (
              <div className="flex justify-between gap-4">
                <span className="text-cream/50">Room rate</span>
                <span className="text-cream/80">{formatLKR(room.price)} / night</span>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-end justify-between border-t border-cream/10 pt-4">
            <span className="text-[0.65rem] uppercase tracking-[0.18em] text-cream/45">
              Estimated total
            </span>
            <span className="font-display text-3xl text-cream">
              {nights > 0 ? formatLKR(total) : "—"}
            </span>
          </div>
          {nights === 0 && (
            <p className="mt-2 text-[0.62rem] text-cream/35">
              Select your dates to see the full estimate.
            </p>
          )}

          <ul className="mt-6 space-y-3 text-[0.72rem] text-cream/60">
            <li className="flex items-center gap-2.5">
              <Check size={13} className="text-sage" strokeWidth={2} />
              Breakfast included every morning
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck size={13} className="text-sage" strokeWidth={1.8} />
              Free cancellation on flexible rates
            </li>
            <li className="flex items-center gap-2.5">
              <Leaf size={13} className="text-sage" strokeWidth={1.8} />
              Best rate when you book direct
            </li>
          </ul>

          <p className="mt-6 border-t border-cream/10 pt-4 text-[0.6rem] leading-relaxed text-cream/30">
            Estimate only. Final rate is confirmed by our team. Taxes and fees are calculated
            at 18%.
          </p>
        </div>
      </div>
    </aside>
  );
}
