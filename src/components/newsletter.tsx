"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function Newsletter({ dark = true }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim()) setDone(true);
      }}
      className="mt-5"
    >
      {done ? (
        <p
          className={`flex items-center gap-2 text-sm ${
            dark ? "text-sage" : "text-moss"
          }`}
        >
          <Check size={16} strokeWidth={1.8} />
          You&apos;re on the list. See you in the garden.
        </p>
      ) : (
        <div
          className={`flex items-center gap-2 rounded-full border p-1.5 ${
            dark ? "border-cream/20 bg-cream/5" : "border-forest/15 bg-white"
          }`}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className={`min-w-0 flex-1 bg-transparent px-3 py-2 text-sm focus:outline-none ${
              dark ? "text-cream placeholder:text-cream/35" : "text-ink placeholder:text-ink/35"
            }`}
          />
          <button
            type="submit"
            aria-label="Subscribe to the newsletter"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
              dark
                ? "bg-cream text-forest hover:bg-sage"
                : "bg-forest text-cream hover:bg-forest-700"
            }`}
          >
            <ArrowRight size={15} strokeWidth={1.8} />
          </button>
        </div>
      )}
      <p
        className={`mt-3 text-[0.68rem] leading-relaxed ${
          dark ? "text-cream/40" : "text-ink/45"
        }`}
      >
        Seasonal notes from Dambulla. No noise, just the good stuff.
      </p>
    </form>
  );
}
