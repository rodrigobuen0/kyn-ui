"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface RankingItem {
  /** Unique identifier (used for layout reordering) */
  id: string;
  /** Item label */
  label: string;
  /** Numeric score/value */
  value: number;
  /** Optional bar color */
  color?: string;
}

export interface RankingBarsProps {
  /** Items to sort and display */
  items: RankingItem[];
  /** Card title */
  title?: string;
  /** Unit suffix */
  unit?: string;
  /** Default bar color */
  barColor?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playTone(freq: number, enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  const now = Date.now();
  if (now - lastToneAt < 50) return;
  lastToneAt = now;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const t = audioCtx.currentTime;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function RankingBars({
  items,
  title = "Ranking",
  unit = "",
  barColor = "#8b7cff",
  sound = false,
  className = "",
}: RankingBarsProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const sorted = React.useMemo(
    () => [...items].sort((a, b) => b.value - a.value),
    [items]
  );

  const maxValue = React.useMemo(
    () => Math.max(1, ...items.map((item) => Math.max(0, item.value))),
    [items]
  );

  return (
    <div
      className={`w-full max-w-[400px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {title && (
        <h3 className="m-0 mb-4 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
      )}

      <div className="flex flex-col gap-3">
        {sorted.map((item, rank) => {
          const pct = Math.max(4, (Math.max(0, item.value) / maxValue) * 100);
          const isHovered = hoveredId === item.id;
          return (
            <motion.div
              key={item.id}
              layout={!prefersReducedMotion}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 26,
              }}
              tabIndex={0}
              onPointerEnter={() => {
                setHoveredId(item.id);
                playTone(580 - rank * 60, sound);
              }}
              onPointerLeave={() => setHoveredId(null)}
              onFocus={() => {
                setHoveredId(item.id);
                playTone(580 - rank * 60, sound);
              }}
              onBlur={() => setHoveredId(null)}
              className="flex flex-col gap-1.5 rounded-[10px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--kyn-text)]"
            >
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-4 font-mono text-[var(--kyn-muted)]">
                    #{rank + 1}
                  </span>
                  <span className="font-medium text-[var(--kyn-text)]">
                    {item.label}
                  </span>
                </div>
                <span className="font-mono text-[var(--kyn-muted)] tabular-nums">
                  {item.value}
                  {unit ? ` ${unit}` : ""}
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--kyn-control-bg)]">
                <motion.div
                  initial={false}
                  animate={{
                    width: `${pct}%`,
                    filter: isHovered ? "brightness(1.2)" : "brightness(1)",
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 280, damping: 24 }
                  }
                  style={{ backgroundColor: item.color ?? barColor }}
                  className="h-full rounded-full"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
