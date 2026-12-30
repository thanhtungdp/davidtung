"use client";

import { motion } from "motion/react";
import { Bot, MessageCircle, Phone } from "lucide-react";
import type { OrgChartCopy, OrgDept, OrgSeat } from "@/content/simple";

const ease = [0.16, 1, 0.3, 1] as const;

const tints: Record<OrgDept["tint"], string> = {
  sky: "bg-tint-sky",
  orange: "bg-tint-orange",
  mint: "bg-tint-mint",
  lilac: "bg-tint-lilac",
  butter: "bg-tint-butter",
};

/** Two letters for a person's avatar. */
const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(-2)
    .join("")
    .toUpperCase();

function Seat({ seat, t, delay }: { seat: OrgSeat; t: OrgChartCopy; delay: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease, delay }}
      className="group flex items-center gap-3 rounded-xl bg-elev px-3 py-2.5 shadow-sm"
    >
      {seat.bot ? (
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-invert" title={t.bot}>
          <Bot className="size-5 text-brand" aria-hidden="true" />
        </span>
      ) : (
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sunken text-xs font-bold" title={t.person}>
          {initials(seat.holder)}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11px] font-semibold text-subtle">{seat.role}</span>
        <span className="block truncate text-sm font-bold">{seat.holder}</span>
      </span>
      <span className="flex shrink-0 gap-1 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true">
        <span className="grid size-7 place-items-center rounded-full bg-sunken" title={t.message}>
          <MessageCircle className="size-3.5" />
        </span>
        <span className="grid size-7 place-items-center rounded-full bg-sunken" title={t.call}>
          <Phone className="size-3.5" />
        </span>
      </span>
    </motion.li>
  );
}

function Dept({ dept, t, delay, className = "" }: { dept: OrgDept; t: OrgChartCopy; delay: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease, delay }}
      className={`rounded-2xl p-3 ${tints[dept.tint]} ${className}`}
    >
      <p className="px-1 pb-2 text-sm font-extrabold tracking-tight">{dept.name}</p>
      <ul className="grid gap-2">
        {dept.seats.map((s, i) => (
          <Seat key={s.role} seat={s} t={t} delay={delay + 0.15 + i * 0.08} />
        ))}
      </ul>
    </motion.div>
  );
}

/** Sample team chart: departments with seats for people and bots, as in Simple's chart tab. */
export function OrgChartArt({ t }: { t: OrgChartCopy }) {
  const line = "bg-fg/20";
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-sunken/60 p-4 sm:p-8">
      {/* dotted canvas */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:18px_18px]"
        aria-hidden="true"
      />

      {/* toolbar */}
      <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-line bg-elev p-1 text-xs font-semibold">
          <span className="rounded-full bg-invert px-3 py-1.5 text-invert-fg">{t.live}</span>
          <span className="px-3 py-1.5 text-muted">{t.draft}</span>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold text-muted">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full border border-fg/30 bg-elev" aria-hidden="true" />
            {t.person}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded bg-invert" aria-hidden="true" />
            {t.bot}
          </span>
        </div>
      </div>

      <div className="relative">
        <Dept dept={t.top} t={t} delay={0} className="mx-auto max-w-sm" />

        {/* connectors (wide screens) */}
        <div className="relative hidden h-12 lg:block" aria-hidden="true">
          <motion.span
            className={`absolute left-1/2 top-0 h-6 w-0.5 -translate-x-1/2 origin-top ${line}`}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease, delay: 0.3 }}
          />
          <motion.span
            className={`absolute left-[12.5%] right-[12.5%] top-6 h-0.5 ${line}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.6 }}
          />
          {[12.5, 37.5, 62.5, 87.5].map((x, i) => (
            <motion.span
              key={x}
              className={`absolute top-6 h-6 w-0.5 -translate-x-1/2 origin-top ${line}`}
              style={{ left: `${x}%` }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, ease, delay: 0.9 + i * 0.08 }}
            />
          ))}
        </div>
        {/* connector (phones and tablets) */}
        <div className="mx-auto h-6 w-0.5 bg-fg/20 lg:hidden" aria-hidden="true" />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.departments.map((d, i) => (
            <Dept key={d.name} dept={d} t={t} delay={0.9 + i * 0.12} />
          ))}
        </div>
      </div>
    </div>
  );
}
