"use client";

import { motion } from "motion/react";
import { BotFace, type BotColor, type BotMood, type BotShape } from "./BotFace";

export type FloatingBot = {
  color: BotColor;
  shape: BotShape;
  mood: BotMood;
  size: number;
  /** Tailwind position classes, e.g. "left-[4%] top-24". */
  at: string;
  /** Seconds for one float cycle. */
  speed?: number;
  rotate?: number;
};

/** Simple's bot characters drifting gently around a section. Decorative only. */
export function FloatingBots({ bots, className = "" }: { bots: FloatingBot[]; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {bots.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute drop-shadow-[0_14px_18px_rgb(0_0_0/0.18)] ${b.at}`}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -16, 0, 10, 0],
            x: [0, 6, 0, -6, 0],
            rotate: [b.rotate ?? 0, (b.rotate ?? 0) + 6, b.rotate ?? 0, (b.rotate ?? 0) - 5, b.rotate ?? 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: 0.4 + i * 0.12 },
            scale: { duration: 0.6, delay: 0.4 + i * 0.12, type: "spring", bounce: 0.5 },
            default: { duration: b.speed ?? 7, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 },
          }}
        >
          <BotFace color={b.color} shape={b.shape} mood={b.mood} size={b.size} />
        </motion.div>
      ))}
    </div>
  );
}
