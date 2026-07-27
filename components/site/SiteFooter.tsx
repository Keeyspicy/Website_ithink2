"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";
import { navLinks } from "@/lib/content";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative border-t border-[color:var(--line)] px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--body)]">
              Bespoke conversion infrastructure — high-converting sites, paid acquisition, and
              automated backend systems for modern businesses.
            </p>
          </div>

          {/* Nav */}
          <div className="flex gap-16">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                Navigate
              </p>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-sm text-[color:var(--body)] transition-colors hover:text-[color:var(--ink)]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                Legal
              </p>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-[color:var(--body)] transition-colors hover:text-[color:var(--ink)]"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-[color:var(--body)] transition-colors hover:text-[color:var(--ink)]"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div>
            <button onClick={() => scrollTo("#booking")} className="btn-gold">
              Book a Strategy Call
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div className="mt-12 hairline" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[color:var(--muted)] sm:flex-row">
          <p>© {year} Aurum. All rights reserved.</p>
          <p>Engineered for conversion.</p>
        </div>
      </div>
    </footer>
  );
}
