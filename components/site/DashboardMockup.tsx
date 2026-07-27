"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, Users, CalendarCheck } from "lucide-react";

const bars = [42, 58, 49, 71, 63, 88, 96];

export default function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
      className="relative"
      style={{ perspective: 1200 }}
    >
      {/* Glow behind card */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 30%, rgba(231,193,115,0.22), transparent 70%)",
        }}
      />

      <div className="glass grid-overlay overflow-hidden p-5 sm:p-6">
        {/* Window chrome */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
          </div>
          <span className="badge-gold !py-1 !text-[0.62rem]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--gold-bright)]" />
            Live
          </span>
        </div>

        {/* Header row */}
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-xs text-[color:var(--muted)]">Conversion Revenue</p>
            <p className="text-2xl font-bold text-[color:var(--ink)]">$248,900</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#28c840]/10 px-2 py-1 text-xs font-semibold text-[#3ddc84]">
            <TrendingUp size={13} /> +38.2%
          </span>
        </div>

        {/* Chart */}
        <div className="mb-5 flex h-28 items-end gap-2 rounded-xl border border-[color:var(--line)] bg-black/20 p-3">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.7, delay: 0.6 + i * 0.08, ease: "easeOut" }}
              className="flex-1 rounded-md"
              style={{
                background:
                  i === bars.length - 1
                    ? "linear-gradient(180deg, #F5D98B, #C9A24B)"
                    : "linear-gradient(180deg, rgba(231,193,115,0.35), rgba(231,193,115,0.08))",
              }}
            />
          ))}
        </div>

        {/* Stat tiles */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Users, label: "Leads", value: "1,204" },
            { icon: CalendarCheck, label: "Booked", value: "312" },
            { icon: ArrowUpRight, label: "Close Rate", value: "27%" },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="rounded-xl border border-[color:var(--line)] bg-black/20 p-3"
            >
              <Icon size={15} className="mb-2 text-[color:var(--gold-bright)]" />
              <p className="text-sm font-bold text-[color:var(--ink)]">{value}</p>
              <p className="text-[0.68rem] text-[color:var(--muted)]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating pill */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="glass absolute -bottom-5 -left-4 hidden items-center gap-2.5 px-4 py-3 sm:flex"
      >
        <span className="icon-tile !h-8 !w-8">
          <CalendarCheck size={15} />
        </span>
        <div>
          <p className="text-xs font-semibold text-[color:var(--ink)]">New booking</p>
          <p className="text-[0.68rem] text-[color:var(--muted)]">Auto-synced to CRM</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
