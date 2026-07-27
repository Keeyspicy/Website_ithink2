"use client";

import { useState, type FormEvent } from "react";
import { CalendarClock, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";
import BookingCalendar from "./BookingCalendar";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Placeholder handler — wire up to your CRM / form backend.
    setSubmitted(true);
  };

  return (
    <section id="booking" className="relative px-5 py-24 sm:px-8">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(231,193,115,0.14), transparent 70%)" }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-[color:var(--gold)]/60" />
              Strategy Call
              <span className="h-px w-6 bg-[color:var(--gold)]/60" />
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[color:var(--ink)] sm:text-4xl">
              Ready to Scale Your <span className="gold-text">Conversion Engine?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 text-[color:var(--body)]">
              Book a call to map your system, or send a quick note and we&apos;ll reach out within
              one business day.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* Calendar embed */}
          <Reveal direction="left" className="lg:col-span-3">
            <div className="glass h-full overflow-hidden p-2 sm:p-3">
              <div className="flex items-center justify-between px-3 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="icon-tile !h-9 !w-9">
                    <CalendarClock size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[color:var(--ink)]">
                      Book a Strategy Call
                    </p>
                    <p className="text-xs text-[color:var(--muted)]">30 min · Free · Zoom</p>
                  </div>
                </div>
                <span className="badge-gold !hidden sm:!inline-flex">Live Availability</span>
              </div>

              <BookingCalendar />
            </div>
          </Reveal>

          {/* Intake form */}
          <Reveal direction="right" delay={0.08} className="lg:col-span-2">
            <div className="glass flex h-full flex-col p-6">
              <h3 className="text-lg font-semibold text-[color:var(--ink)]">Quick inquiry</h3>
              <p className="mt-1 text-sm text-[color:var(--body)]">
                Prefer email first? Tell us where you&apos;re at.
              </p>

              {submitted ? (
                <div className="mt-8 flex flex-1 flex-col items-center justify-center text-center">
                  <CheckCircle2 size={44} className="text-[color:var(--gold-bright)]" />
                  <p className="mt-4 text-base font-semibold text-[color:var(--ink)]">
                    Thanks — we&apos;ll be in touch.
                  </p>
                  <p className="mt-1 text-sm text-[color:var(--body)]">
                    Expect a reply within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-3.5">
                  <div>
                    <label htmlFor="name" className="sr-only">
                      Name
                    </label>
                    <input id="name" name="name" required placeholder="Full name" className="input-dark" />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="Work email"
                      className="input-dark"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="sr-only">
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      placeholder="Company / website"
                      className="input-dark"
                    />
                  </div>
                  <div className="flex-1">
                    <label htmlFor="message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="What are you looking to build or scale?"
                      className="input-dark h-full resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-gold mt-1 w-full">
                    Send Inquiry
                    <Send size={16} />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-xs text-[color:var(--muted)]">
                    <ShieldCheck size={13} />
                    No spam. Your details stay private.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
