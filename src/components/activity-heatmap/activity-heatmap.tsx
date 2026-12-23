"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ActivityHeatmapDay {
  /** Optional unique identifier */
  id?: string;
  /** ISO date or short date string */
  date: string;
  /** Activity value for that day */
  value: number;
  /** Optional formatted label shown on hover/focus */
  label?: string;
}

export interface ActivityHeatmapProps {
  /** Daily activity entries ordered chronologically */
  data: ActivityHeatmapDay[];
  /** Optional card title */
  title?: string;
  /** Default header readout when no day is active */
  subtitle?: string;
  /** Unit suffix shown next to the day value */
  unit?: string;
  /** Base accent color for active cells */
  accentColor?: string;
  /** Number of rows per column (default 7 for a week) */
  rows?: number;
  /** Show the Less / More intensity legend */
  showLegend?: boolean;
  /** Custom legend labels */
  legendLabels?: { less: string; more: string };
  /** Callback when a day cell is clicked or toggled via keyboard */
  onDaySelect?: (day: ActivityHeatmapDay | null) => void;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playCellTone(level: number, enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  const now = Date.now();
  if (now - lastToneAt < 45) return;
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
    osc.frequency.value = 340 + level * 95;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  } catch {
    // Ignore audio errors
  }
}

function getIntensityLevel(value: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (value <= 0 || max <= 0) return 0;
  const ratio = value / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function getLevelBackground(level: 0 | 1 | 2 | 3 | 4, accentColor: string): string {
  switch (level) {
    case 0:
      return "var(--kyn-control-bg)";
    case 1:
      return `color-mix(in srgb, ${accentColor} 28%, var(--kyn-control-bg))`;
    case 2:
      return `color-mix(in srgb, ${accentColor} 52%, var(--kyn-control-bg))`;
    case 3:
      return `color-mix(in srgb, ${accentColor} 76%, var(--kyn-control-bg))`;
    case 4:
      return accentColor;
  }
}

export function ActivityHeatmap({
  data,
  title = "Activity heatmap",
  subtitle,
  unit = "actions",
  accentColor = "#3ecf8e",
  rows = 7,
  showLegend = true,
  legendLabels = { less: "Less", more: "More" },
  onDaySelect,
  sound = false,
  className = "",
}: ActivityHeatmapProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);

  const activeIndex = hoveredIndex ?? selectedIndex;

  const maxVal = React.useMemo(
    () => Math.max(0, ...data.map((d) => Math.max(0, d.value))),
    [data]
  );

  const total = React.useMemo(
    () => data.reduce((sum, d) => sum + Math.max(0, d.value), 0),
    [data]
  );

  const columnsCount = Math.max(1, Math.ceil(data.length / rows));
  const activeDay = activeIndex !== null ? data[activeIndex] : null;

  const activateDay = (index: number, level: number) => {
    setHoveredIndex(index);
    playCellTone(level, sound);
  };

  const toggleSelect = (index: number, level: number) => {
    const next = selectedIndex === index ? null : index;
    setSelectedIndex(next);
    playCellTone(level, sound);
    onDaySelect?.(next !== null ? data[next] : null);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = index + rows;
    else if (e.key === "ArrowLeft") nextIndex = index - rows;
    else if (e.key === "ArrowDown") nextIndex = index + 1;
    else if (e.key === "ArrowUp") nextIndex = index - 1;
    else if (e.key === "Escape") {
      setSelectedIndex(null);
      setHoveredIndex(null);
      onDaySelect?.(null);
      return;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      if (nextIndex >= 0 && nextIndex < data.length) {
        const target = gridRef.current?.querySelector<HTMLButtonElement>(
          `[data-day-index="${nextIndex}"]`
        );
        target?.focus();
      }
    }
  };

  const defaultReadout = subtitle ?? `${total} ${unit}`;

  return (
    <div
      className={`w-full max-w-[400px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
        <span
          aria-live="polite"
          className="truncate text-xs font-medium text-[var(--kyn-muted)] tabular-nums"
        >
          {activeDay
            ? `${activeDay.label ?? activeDay.date}: ${activeDay.value} ${unit}`
            : defaultReadout}
        </span>
      </div>

      <div
        ref={gridRef}
        role="grid"
        aria-label={title}
        style={{
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          gridTemplateColumns: `repeat(${columnsCount}, minmax(0, 1fr))`,
          gridAutoFlow: "column",
        }}
        className="grid gap-1 sm:gap-1.5"
      >
        {data.map((day, i) => {
          const level = getIntensityLevel(Math.max(0, day.value), maxVal);
          const isActive = activeIndex === i;
          const col = Math.floor(i / rows);

          return (
            <motion.button
              key={day.id ?? `${day.date}-${i}`}
              type="button"
              data-day-index={i}
              aria-label={`${day.label ?? day.date}: ${day.value} ${unit}`}
              aria-pressed={selectedIndex === i}
              initial={
                prefersReducedMotion
                  ? false
                  : { scale: 0.65, opacity: 0 }
              }
              animate={{
                scale: isActive && !prefersReducedMotion ? 1.24 : 1,
                opacity: 1,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 420,
                      damping: 22,
                      delay: Math.min(col * 0.025, 0.35),
                    }
              }
              onPointerEnter={() => activateDay(i, level)}
              onPointerLeave={() => setHoveredIndex(null)}
              onFocus={() => activateDay(i, level)}
              onBlur={() => setHoveredIndex(null)}
              onClick={() => toggleSelect(i, level)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              style={{
                backgroundColor: getLevelBackground(level, accentColor),
                zIndex: isActive ? 10 : 1,
              }}
              className={`aspect-square w-full cursor-pointer rounded-[4px] border p-0 transition-colors focus-visible:outline-none ${
                isActive
                  ? "border-[var(--kyn-text)]"
                  : "border-[var(--kyn-border)]"
              }`}
            />
          );
        })}
      </div>

      {showLegend && (
        <div className="mt-4 flex items-center justify-end gap-1.5 text-[11px] text-[var(--kyn-muted)]">
          <span>{legendLabels.less}</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              aria-hidden="true"
              style={{ backgroundColor: getLevelBackground(lvl, accentColor) }}
              className="inline-block h-2.5 w-2.5 rounded-[3px] border border-[var(--kyn-border)]"
            />
          ))}
          <span>{legendLabels.more}</span>
        </div>
      )}
    </div>
  );
}
