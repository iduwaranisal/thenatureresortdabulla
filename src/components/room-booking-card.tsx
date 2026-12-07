"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Leaf, ShieldCheck, Users } from "lucide-react";
import type { Room } from "@/data/site";
import { formatLKR, nightsBetween } from "@/lib/utils";

export function RoomBookingCard({ room }: { room: Room }) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(String(Math.min(2, room.guests)));
  const nights = nightsBetween(checkIn, checkOut);
  const total = Math.round(room.price * nights * 1.18);

  const params = new URLSearchParams({ room: room.slug, guests });
  if (checkIn) params.set("checkin", checkIn);
  if (checkOut) params.set("checkout", checkOut);

  return (
    <div className="rounded-[1.75rem] border border-forest/10 bg-white/70 p-6 shadow-card sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.58rem] uppercase tracking-[0.2em] text-ink/40">From</p>
          <p className="mt-1 font-display text-[2.1rem] leading-none text-forest">
            {formatLKR(room.price)}
          </p>
          <p className="mt-1 text-[0.68rem] text-ink/45">{room.rateNote}</p>
        </div>
        <span className="rounded-full bg-mist px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-forest">
          Breakfast included
        </span>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="room-checkin" className="field-label">
            Check-in
          </label>
          <div className="relative">
            <CalendarDays
              size={14}
              strokeWidth={1.5}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-moss"
            />
            <input
              id="room-checkin"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="field py-3 pl-9 text-xs"
            />
          </div>
        </div>
        <div>
          <label htmlFor="room-checkout" className="field-label">
            Check-out
          </label>
          <div className="relative">
            <CalendarDays
              size={14}
              strokeWidth={1.5}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-moss"
            />
            <input
              id="room-checkout"
              type="date"
              min={checkIn || undefined}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="field py-3 pl-9 text-xs"
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="room-guests" className="field-label">
            Guests
          </label>
          <div className="relative">
            <Users
              size={14}
              strokeWidth={1.5}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-moss"
            />
            <select
              id="room-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="field appearance-none py-3 pl-9 text-xs"
            >
              {Array.from({ length: room.guests }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} guest{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-ink/50">
        <span>
          {nights > 0 ? `${nights} night${nights > 1 ? "s" : ""}` : "Select your dates"}
        </span>
        <span className="font-medium text-forest">
          {nights > 0 ? formatLKR(total) : "—"}
        </span>
      </div>

      <Link
        href={`/book?${params.toString()}`}
        className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-medium text-cream transition hover:bg-forest-700"
      >
        Check availability
        <ArrowRight
          size={15}
          strokeWidth={1.8}
          className="transition group-hover:translate-x-1"
        />
      </Link>

      <Link
        href="/contact"
        className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs text-ink/55 transition hover:text-forest"
      >
        Ask us a question
      </Link>

      <ul className="mt-5 space-y-2.5 border-t border-forest/10 pt-5 text-[0.7rem] text-ink/55">
        <li className="flex items-center gap-2">
          <Check size={12} className="text-moss" strokeWidth={2.2} />
          Free cancellation on flexible rates
        </li>
        <li className="flex items-center gap-2">
          <ShieldCheck size={12} className="text-moss" strokeWidth={1.8} />
          Pay at the property on selected rates
        </li>
        <li className="flex items-center gap-2">
          <Leaf size={12} className="text-moss" strokeWidth={1.8} />
          Best rate when you book direct
        </li>
      </ul>
      <p className="mt-4 text-[0.58rem] leading-relaxed text-ink/30">
        Estimated total includes 18% taxes and fees. Final rate confirmed on request.
      </p>
    </div>
  );
}
