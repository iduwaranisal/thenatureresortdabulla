"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, Users } from "lucide-react";
import { nightsBetween } from "@/lib/utils";

export function QuickBook({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const nights = nightsBetween(checkIn, checkOut);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set("checkin", checkIn);
    if (checkOut) params.set("checkout", checkOut);
    params.set("guests", guests);
    router.push(`/book?${params.toString()}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-[1.5rem] bg-cream p-3 shadow-lift ${compact ? "" : "sm:p-4"}`}
    >
      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto_auto]">
        <div className="relative">
          <label htmlFor="quick-checkin" className="sr-only">
            Check-in date
          </label>
          <CalendarDays
            size={15}
            strokeWidth={1.5}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss"
          />
          <input
            id="quick-checkin"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            required
            aria-label="Check-in date"
            className="field pl-10"
          />
          <span className="pointer-events-none absolute -top-2 left-4 bg-cream px-1 text-[0.52rem] uppercase tracking-[0.16em] text-ink/40">
            Check-in
          </span>
        </div>
        <div className="relative">
          <label htmlFor="quick-checkout" className="sr-only">
            Check-out date
          </label>
          <CalendarDays
            size={15}
            strokeWidth={1.5}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss"
          />
          <input
            id="quick-checkout"
            type="date"
            value={checkOut}
            min={checkIn || undefined}
            onChange={(e) => setCheckOut(e.target.value)}
            required
            aria-label="Check-out date"
            className="field pl-10"
          />
          <span className="pointer-events-none absolute -top-2 left-4 bg-cream px-1 text-[0.52rem] uppercase tracking-[0.16em] text-ink/40">
            Check-out
          </span>
        </div>
        <div className="relative">
          <label htmlFor="quick-guests" className="sr-only">
            Guests
          </label>
          <Users
            size={15}
            strokeWidth={1.5}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss"
          />
          <select
            id="quick-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            aria-label="Number of guests"
            className="field appearance-none pl-10 pr-8"
          >
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
          </select>
        </div>
        <button
          type="submit"
          className="group flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-medium text-cream transition hover:bg-forest-700"
        >
          {nights > 0 ? `${nights} night${nights > 1 ? "s" : ""}` : "Check"}
          <ArrowRight
            size={15}
            strokeWidth={1.8}
            className="transition group-hover:translate-x-0.5"
          />
        </button>
      </div>
      {compact && (
        <p className="px-2 pb-1 pt-2.5 text-[0.62rem] text-ink/40">
          Best rate guaranteed when you book direct.
        </p>
      )}
    </form>
  );
}
