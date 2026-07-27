"use client";

import { useState } from "react";
import { CalendarClock, Clock, Video } from "lucide-react";

/**
 * Drop-in scheduler container.
 *
 * Leave `SCHEDULER_EMBED_URL` empty to show the styled placeholder below.
 * To go live, paste your Cal.com or Calendly link, e.g.
 *   const SCHEDULER_EMBED_URL = "https://cal.com/your-handle/strategy-call";
 *   const SCHEDULER_EMBED_URL = "https://calendly.com/your-handle/strategy-call";
 */
const SCHEDULER_EMBED_URL = "";

const days = [
  { d: "Mon", n: 14 },
  { d: "Tue", n: 15 },
  { d: "Wed", n: 16 },
  { d: "Thu", n: 17 },
  { d: "Fri", n: 18 },
];
const slots = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

export default function BookingCalendar() {
  const [activeDay, setActiveDay] = useState(2);
  const [activeSlot, setActiveSlot] = useState<number | null>(1);

  if (SCHEDULER_EMBED_URL) {
    return (
      <div className="overflow-hidden rounded-xl border border-[color:var(--line)] bg-black/25">
        <iframe
          src={SCHEDULER_EMBED_URL}
          title="Book a strategy call"
          loading="lazy"
          className="h-[520px] w-full"
          style={{ colorScheme: "dark" }}
        />
      </div>
    );
  }

  // Styled placeholder — reads as a real scheduler until an embed URL is added.
  return (
    <div className="rounded-xl border border-[color:var(--line)] bg-black/25 p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
        Select a day · July 2026
      </p>

      {/* Day chips */}
      <div className="grid grid-cols-5 gap-2">
        {days.map((day, i) => {
          const active = i === activeDay;
          return (
            <button
              key={day.n}
              onClick={() => setActiveDay(i)}
              className={`flex flex-col items-center rounded-lg border py-2.5 transition-all ${
                active
                  ? "border-[color:var(--gold)]/60 bg-[color:var(--gold)]/10 text-[color:var(--ink)]"
                  : "border-[color:var(--line)] text-[color:var(--body)] hover:border-[color:var(--gold)]/30 hover:text-[color:var(--ink)]"
              }`}
            >
              <span className="text-[0.68rem] uppercase tracking-wide text-[color:var(--muted)]">
                {day.d}
              </span>
              <span className="mt-0.5 text-base font-semibold">{day.n}</span>
            </button>
          );
        })}
      </div>

      <div className="my-5 hairline" />

      <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
        <Clock size={12} /> Available times
      </p>

      {/* Time slots */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {slots.map((slot, i) => {
          const active = i === activeSlot;
          return (
            <button
              key={slot}
              onClick={() => setActiveSlot(i)}
              className={`rounded-lg border py-2.5 text-sm font-medium transition-all ${
                active
                  ? "border-[color:var(--gold)]/60 bg-[color:var(--gold)]/10 text-[color:var(--gold-bright)]"
                  : "border-[color:var(--line)] text-[color:var(--body)] hover:border-[color:var(--gold)]/30 hover:text-[color:var(--ink)]"
              }`}
            >
              {slot}
            </button>
          );
        })}
      </div>

      <button className="btn-gold mt-6 w-full">
        <CalendarClock size={16} />
        Confirm {days[activeDay].d} {days[activeDay].n}
        {activeSlot !== null ? ` · ${slots[activeSlot]}` : ""}
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[color:var(--muted)]">
        <Video size={12} /> Meeting link sent instantly on confirmation
      </p>
    </div>
  );
}
