"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import DashboardMockup from "./DashboardMockup";

const scrollTo = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number] },
});

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
        {/* Copy */}
        <div>
          <motion.span {...fade(0)} className="badge-gold">
            <Sparkles size={13} />
            Bespoke Conversion Infrastructure
          </motion.span>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 text-[2.35rem] font-extrabold leading-[1.06] tracking-tight text-[color:var(--ink)] sm:text-5xl lg:text-[3.4rem]"
          >
            High-Converting{" "}
            <span className="gold-text">Websites, Ads,</span> &amp; Automated Growth Engines
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-6 max-w-xl text-base leading-relaxed text-[color:var(--body)] sm:text-lg"
          >
            We build bespoke digital experiences backed by powerful backend CRMs, automated
            bookings, and scalable conversion infrastructure for modern businesses.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button onClick={() => scrollTo("#booking")} className="btn-gold">
              Book a Strategy Call
              <ArrowRight size={17} />
            </button>
            <button onClick={() => scrollTo("#services")} className="btn-ghost">
              Explore Our Systems
              <ChevronDown size={17} />
            </button>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            {...fade(0.32)}
            className="mt-11 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-[color:var(--muted)]"
          >
            {[
              ["$40M+", "Revenue influenced"],
              ["3.4x", "Avg. conversion lift"],
              ["120+", "Systems shipped"],
            ].map(([stat, label]) => (
              <div key={label}>
                <span className="mr-2 text-lg font-bold text-[color:var(--ink)]">{stat}</span>
                {label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <DashboardMockup />
      </div>
    </section>
  );
}
