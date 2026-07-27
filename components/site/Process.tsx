"use client";

import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { steps } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="relative px-5 py-24 sm:px-8">
      {/* subtle top divider */}
      <div className="mx-auto mb-16 hairline max-w-6xl" />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-[color:var(--gold)]/60" />
              How It Works
              <span className="h-px w-6 bg-[color:var(--gold)]/60" />
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[color:var(--ink)] sm:text-4xl">
              From audit to <span className="gold-text">automated scale</span> in three moves
            </h2>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-9 hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(231,193,115,0.4) 15%, rgba(231,193,115,0.4) 85%, transparent)",
            }}
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.12}>
                <div className="group relative h-full">
                  {/* node */}
                  <div className="relative z-10 mb-6 flex justify-center lg:justify-start">
                    <span
                      className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-2xl border border-[color:var(--gold)]/30 bg-[color:var(--base)] text-2xl font-bold text-[color:var(--gold-bright)] transition-all duration-300 group-hover:border-[color:var(--gold)]/70"
                      style={{ boxShadow: "0 0 30px -10px rgba(231,193,115,0.35)" }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div className="glow-card h-full p-6 text-center lg:text-left">
                    <div className="mb-3 flex items-center justify-center gap-2 lg:justify-start">
                      <h3 className="text-lg font-semibold text-[color:var(--ink)]">
                        {step.title}
                      </h3>
                      {i < steps.length - 1 && (
                        <ArrowRight
                          size={16}
                          className="hidden text-[color:var(--gold)]/60 lg:block"
                        />
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-[color:var(--body)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
