"use client";

import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-6 bg-[color:var(--gold)]/60" />
              Services
              <span className="h-px w-6 bg-[color:var(--gold)]/60" />
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[color:var(--ink)] sm:text-4xl">
              A full-stack <span className="gold-text">growth engine</span>, engineered end to end
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 text-[color:var(--body)]">
              Front-end conversion and back-end automation working as one system — so every click
              becomes a tracked, booked, paid opportunity.
            </p>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.08} className="h-full">
              <article className="glow-card group flex h-full flex-col p-6">
                <span className="icon-tile">
                  <service.icon size={22} />
                </span>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-[color:var(--ink)]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--body)]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[color:var(--line)] pt-5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-[color:var(--body)]">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-[color:var(--gold-bright)]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
