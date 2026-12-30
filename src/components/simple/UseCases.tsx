"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Briefcase, CakeSlice, Check, FileSpreadsheet, LoaderCircle, Megaphone, RotateCcw, Sprout, Truck, Wheat, Wrench, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { UseCase, UseCaseCopy } from "@/content/simple";
import { BotFace, type BotMood } from "./BotFace";

const icons = { services: Briefcase, farm: Sprout, rice: Wheat, bakery: CakeSlice, agency: Megaphone, distribution: Truck, install: Wrench };
const tints = ["bg-tint-orange", "bg-tint-mint", "bg-tint-lilac", "bg-tint-rose", "bg-tint-sky", "bg-tint-butter", "bg-tint-orange"];
const ease = [0.16, 1, 0.3, 1] as const;

/** Industry cards. Each opens a modal where a bot takes the job and works through it block by block. */
export function UseCases({ t }: { t: UseCaseCopy }) {
  const [open, setOpen] = useState<UseCase | null>(null);

  return (
    <>
      <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
        {t.cases.map((c, i) => {
          const Icon = icons[c.key];
          return (
            <motion.button
              key={c.key}
              type="button"
              onClick={() => setOpen(c)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-elev p-5 text-left transition-colors hover:border-fg/30"
            >
              <div className="flex items-start justify-between">
                <span className={`grid size-11 place-items-center rounded-2xl ${tints[i % tints.length]}`}>
                  <Icon className="size-5 text-brand" aria-hidden="true" />
                </span>
                <BotFace color={c.bot.color} shape={c.bot.shape} size={40} className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold tracking-tight">{c.industry}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{c.teaser}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
                {t.open}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>{open && <Simulation key={open.key} c={open} t={t} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}

/** Timeline: 0 ask, 1 bot typing, 2..n+1 steps, n+2 result, n+3 approval (if any). */
function Simulation({ c, t, onClose }: { c: UseCase; t: UseCaseCopy; onClose: () => void }) {
  const [tick, setTick] = useState(0);
  const [decided, setDecided] = useState<null | "approve" | "reject">(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const last = c.steps.length + (c.approval ? 3 : 2);
  const stepsDone = Math.max(0, Math.min(c.steps.length, tick - 2));
  const showResult = tick >= c.steps.length + 2;
  const showApproval = c.approval && tick >= c.steps.length + 3;

  const replay = useCallback(() => {
    setDecided(null);
    setTick(0);
  }, []);

  useEffect(() => {
    if (tick >= last) return;
    const id = setTimeout(() => setTick((n) => n + 1), tick === 0 ? 700 : tick === 1 ? 900 : 850);
    return () => clearTimeout(id);
  }, [tick, last]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
    };
  }, [onClose]);

  const mood: BotMood = decided === "approve" || (showResult && !c.approval)
    ? "done"
    : showApproval
      ? "ask"
      : tick === 1
        ? "typing"
        : tick >= 2
          ? "working"
          : "idle";

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-neutral-950/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      data-lenis-prevent
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="usecase-title"
        className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-[1.75rem] border border-line bg-bg shadow-2xl"
        initial={{ y: 40, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 30, scale: 0.97, opacity: 0 }}
        transition={{ duration: 0.45, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="flex items-center gap-3 border-b border-line bg-elev px-5 py-4">
          <BotFace color={c.bot.color} shape={c.bot.shape} mood={mood} size={48} />
          <div className="min-w-0 flex-1">
            <p id="usecase-title" className="truncate font-extrabold tracking-tight">{c.bot.name}</p>
            <p className="text-xs font-semibold text-subtle">
              {c.industry} · {decided === "approve" || (showResult && !c.approval) ? t.done : showApproval ? t.waiting : t.working}
            </p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t.close} className="grid size-10 place-items-center rounded-full hover:bg-sunken">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* chat */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5" aria-live="polite">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-tint-mint px-4 py-3">
            <p className="text-[11px] font-bold text-subtle">{c.asker}</p>
            <p className="text-sm font-medium">{c.ask}</p>
          </motion.div>

          {tick >= 1 && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2.5">
              <BotFace color={c.bot.color} shape={c.bot.shape} size={30} className="mt-1" />
              <div className="flex-1 rounded-2xl rounded-tl-md border border-line bg-elev p-3">
                <p className="text-[11px] font-bold text-subtle">{c.bot.name}</p>
                <ol className="mt-2 grid gap-1.5">
                  {c.steps.map((step, i) => {
                    if (i > stepsDone) return null;
                    const done = i < stepsDone;
                    return (
                      <motion.li
                        key={step}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm ${done ? "bg-sunken" : "bg-tint-orange"}`}
                      >
                        {done ? (
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                            <Check className="size-3" aria-hidden="true" />
                          </span>
                        ) : (
                          <LoaderCircle className="size-5 shrink-0 animate-spin text-brand" aria-hidden="true" />
                        )}
                        <span className={done ? "text-muted" : "font-semibold"}>{step}</span>
                      </motion.li>
                    );
                  })}
                </ol>

                {showResult && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3">
                    <p className="text-sm font-semibold">{c.result}</p>
                    {c.file && (
                      <span className="mt-2 inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-3 py-2 text-sm font-semibold">
                        <FileSpreadsheet className="size-4 text-brand" aria-hidden="true" />
                        {c.file}
                      </span>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {showApproval && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="ml-10 rounded-2xl border-2 border-brand/40 bg-elev p-4">
              <p className="text-sm font-bold">{c.approval}</p>
              {decided ? (
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  <Check className="size-4" aria-hidden="true" />
                  {decided === "approve" ? t.approve : t.reject}
                </p>
              ) : (
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={() => setDecided("approve")} className="h-10 rounded-full bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-strong">
                    {t.approve}
                  </button>
                  <button type="button" onClick={() => setDecided("reject")} className="h-10 rounded-full border border-line px-5 text-sm font-semibold hover:bg-sunken">
                    {t.reject}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>

        <div className="flex justify-end border-t border-line bg-elev px-5 py-3">
          <button type="button" onClick={replay} className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold hover:bg-sunken">
            <RotateCcw className="size-4" aria-hidden="true" />
            {t.replay}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
