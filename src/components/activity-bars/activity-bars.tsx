"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ActivityBarItem {
  /** Optional unique identifier */
  id?: string;
  /** Accessible label (e.g. "Mon", "Day 1") */
  label: string;
  /** Numeric value */
  value: number;
  /** Optional custom bar color */
  color?: string;
}

export interface ActivityBarsProps {
  /** Bars to render */
  bars: ActivityBarItem[];
  /** Card title */
  title?: string;
  /** Default subtitle shown when no bar is active */
  subtitle?: string;
  /** Unit suffix shown in the readout */
  unit?: string;
  /** Default bar color */
  barColor?: string;
  /** Chart height in pixels */
  height?: number;
  /** Enable subtle Web Audio feedback on hover/focus (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playBarTone(freq: number, enabled: boolean) {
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

export function ActivityBars({
  bars,
  title = "Activity",
  subtitle = "Week",
  unit = "min",
  barColor = "#f5c542",
  height = 150,
  sound = false,
  className = "",
}: ActivityBarsProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const maxValue = React.useMemo(
    () => Math.max(1, ...bars.map((b) => Math.max(0, b.value))),
    [bars]
  );

  const activeBar = activeIndex !== null ? bars[activeIndex] : null;

  const activate = (index: number) => {
    setActiveIndex(index);
    const pct = (Math.max(0, bars[index].value) / maxValue) * 100;
    playBarTone(350 + pct * 4, sound);
  };

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
        <span className="text-xs font-medium text-[var(--kyn-muted)] tabular-nums">
          {activeBar ? `${activeBar.value} ${unit}` : subtitle}
        </span>
      </div>

      <div
        style={{ height }}
        className="mt-5 flex items-end gap-2"
      >
        {bars.map((bar, i) => {
          const pct = Math.max(4, (Math.max(0, bar.value) / maxValue) * 100);
          const isActive = activeIndex === i;
          return (
            <motion.button
              key={bar.id ?? `${bar.label}-${i}`}
              type="button"
              aria-label={`${bar.label}: ${bar.value} ${unit}`}
              initial={prefersReducedMotion ? { height: `${pct}%` } : { height: "0%" }}
              animate={{ height: `${pct}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 18,
                      delay: i * 0.06,
                    }
              }
              onPointerEnter={() => activate(i)}
              onPointerLeave={() => setActiveIndex(null)}
              onFocus={() => activate(i)}
              onBlur={() => setActiveIndex(null)}
              style={{
                backgroundColor: bar.color ?? barColor,
                filter: isActive ? "brightness(1.25)" : undefined,
              }}
              className="flex-1 cursor-pointer rounded-[8px] border-0 p-0 transition-[filter] duration-150"
            />
          );
        })}
      </div>
    </div>
  );
}
