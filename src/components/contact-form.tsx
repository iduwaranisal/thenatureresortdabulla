"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";

const subjects = [
  "Room availability",
  "Airport transfer",
  "A special occasion",
  "Group or family stay",
  "Something else",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(subjects[0]);
  const [message, setMessage] = useState("");

  if (sent) {
    return (
      <div className="flex min-h-[460px] flex-col items-start justify-center rounded-[1.75rem] border border-forest/10 bg-white/60 p-8 sm:p-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mist text-forest">
          <CheckCircle2 size={26} strokeWidth={1.4} />
        </span>
        <p className="mt-8 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss">
          Message sent
        </p>
        <h2 className="mt-3 max-w-md text-balance font-display text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.03em] text-forest">
          Thank you, {name.split(" ")[0] || "friend"}.
        </h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">
          We&apos;ve received your note and will reply to{" "}
          <span className="font-medium text-forest">{email}</span> as soon as we&apos;re back
          from the garden. For anything urgent, call us on {site.phone}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm text-cream transition hover:bg-forest-700"
          >
            Explore the rooms
            <ArrowRight size={15} strokeWidth={1.7} />
          </Link>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 text-sm text-forest transition hover:border-forest/50"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-[1.75rem] border border-forest/10 bg-white/60 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            Your name
          </label>
          <input
            id="contact-name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="field-label">
            Email address
          </label>
          <input
            id="contact-email"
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
          <label htmlFor="contact-phone" className="field-label">
            Phone / WhatsApp (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+94 ..."
            className="field"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="field-label">
            What can we help with?
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="field appearance-none"
          >
            {subjects.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="field-label">
            Your message
          </label>
          <textarea
            id="contact-message"
            required
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your trip, your dates, or anything you'd like to ask..."
            className="field resize-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream transition hover:bg-forest-700"
        >
          <Send size={14} strokeWidth={1.7} />
          Send message
        </button>
        <p className="text-[0.65rem] text-ink/35">
          We usually reply within a day.
        </p>
      </div>
    </form>
  );
}
