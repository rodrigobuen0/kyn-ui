"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface FunnelStage {
  /** Optional unique identifier */
  id?: string;
  /** Stage name */
  label: string;
  /** Absolute count or volume at this stage */
  value: number;
  /** Optional bar color */
  color?: string;
}

export interface ConversionFunnelProps {
  /** Ordered funnel stages from top to bottom */
  stages: FunnelStage[];
  /** Card title */
  title?: string;
  /** Default bar color when stage.color is omitted */
  barColor?: string;
  /** Format numeric value */
  formatValue?: (value: number) => string;
  /** Custom text suffixes */
  labels?: { overall?: string; lost?: string; retained?: string };
  /** Enable subtle Web Audio feedback on hover/focus (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playStageTone(index: number, enabled: boolean) {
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
    osc.frequency.value = 560 - index * 55;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function ConversionFunnel({
  stages,
  title = "Conversion funnel",
  barColor = "#3ecf8e",
  formatValue = (v) => v.toLocaleString("en-US"),
  labels,
  sound = false,
  className = "",
}: ConversionFunnelProps) {
  const resolvedLabels = {
    overall: labels?.overall ?? "overall",
    lost: labels?.lost ?? "lost",
    retained: labels?.retained ?? "retained",
  };
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const firstValue = Math.max(1, stages[0]?.value ?? 1);
  const lastValue = stages[stages.length - 1]?.value ?? 0;
  const overallRate = Math.round((lastValue / firstValue) * 100);

  return (
    <div
      className={`w-full max-w-[420px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
        <span className="text-xs font-medium text-[var(--kyn-muted)] tabular-nums">
          {activeIndex !== null && stages[activeIndex]
            ? `${stages[activeIndex].label}: ${Math.round(
                (stages[activeIndex].value / firstValue) * 100
              )}%`
            : `${overallRate}% ${resolvedLabels.overall}`}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {stages.map((stage, i) => {
          const prev = i > 0 ? stages[i - 1] : null;
          const dropCount = prev ? Math.max(0, prev.value - stage.value) : 0;
          const dropPct =
            prev && prev.value > 0
              ? Math.round((dropCount / prev.value) * 100)
              : 0;

          const widthPct = Math.max(
            10,
            Math.min(100, (Math.max(0, stage.value) / firstValue) * 100)
          );
          const isActive = activeIndex === i;

          return (
            <React.Fragment key={stage.id ?? `${stage.label}-${i}`}>
              {prev && (
                <div className="flex items-center justify-between px-1 text-[11px] text-[var(--kyn-muted)] tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <span aria-hidden="true">↓</span>
                    <span>
                      -{dropPct}% ({formatValue(dropCount)} {resolvedLabels.lost})
                    </span>
                  </span>
                  <span>
                    {prev.value > 0
                      ? `${Math.round((stage.value / prev.value) * 100)}% ${resolvedLabels.retained}`
                      : "—"}
                  </span>
                </div>
              )}

              <button
                type="button"
                onPointerEnter={() => {
                  setActiveIndex(i);
                  playStageTone(i, sound);
                }}
                onPointerLeave={() => setActiveIndex(null)}
                onFocus={() => {
                  setActiveIndex(i);
                  playStageTone(i, sound);
                }}
                onBlur={() => setActiveIndex(null)}
                aria-label={`${stage.label}: ${formatValue(stage.value)}${
                  prev ? `, ${dropPct}% drop from previous stage` : ""
                }`}
                className={`group flex w-full cursor-pointer flex-col gap-1.5 rounded-[12px] border p-2.5 text-left transition-colors ${
                  isActive
                    ? "border-[var(--kyn-border-strong)] bg-[var(--kyn-control-bg)]"
                    : "border-transparent bg-[var(--kyn-control-bg)]/60 hover:border-[var(--kyn-border)]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[var(--kyn-text)]">
                    {stage.label}
                  </span>
                  <span className="font-mono text-[var(--kyn-muted)] tabular-nums">
                    {formatValue(stage.value)}
                  </span>
                </div>

                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--kyn-bg)]/50">
                  <motion.div
                    initial={prefersReducedMotion ? false : { width: "0%" }}
                    animate={{ width: `${widthPct}%` }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 260,
                            damping: 24,
                            delay: i * 0.06,
                          }
                    }
                    style={{
                      backgroundColor: stage.color ?? barColor,
                      filter: isActive ? "brightness(1.18)" : undefined,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
