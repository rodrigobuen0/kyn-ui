"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface DateRangeCalendarProps {
  /** Initial month (YYYY-MM) */
  initialMonth?: string;
  /** Locale for month/year formatting (e.g. "pt-BR", "en-US") */
  locale?: string;
  /** 7 weekday column headers */
  weekdays?: string[];
  /** Custom footer placeholder labels */
  labels?: { start?: string; end?: string };
  /** Callback when date range changes */
  onRangeChange?: (range: DateRange) => void;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playCalTone(freq: number, enabled: boolean) {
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
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.045);
  } catch {
    // Ignore audio errors
  }
}

export function DateRangeCalendar({
  initialMonth = "2026-12",
  locale = "en-US",
  weekdays = WEEKDAYS,
  labels,
  onRangeChange,
  sound = false,
  className = "",
}: DateRangeCalendarProps) {
  const startPlaceholder = labels?.start ?? "Start";
  const endPlaceholder = labels?.end ?? "End";
  useReducedMotion();
  const [yearMonth, setYearMonth] = React.useState(() => {
    const [y, m] = initialMonth.split("-").map(Number);
    return { year: y || 2026, month: (m || 12) - 1 };
  });
  const [anchor, setAnchor] = React.useState<string | null>(null);
  const [range, setRange] = React.useState<DateRange>({
    start: "2026-12-08",
    end: "2026-12-14",
  });
  const [dragging, setDragging] = React.useState(false);

  const daysInMonth = new Date(yearMonth.year, yearMonth.month + 1, 0).getDate();
  const firstWeekday = new Date(yearMonth.year, yearMonth.month, 1).getDay();

  const formatIso = (day: number) =>
    `${yearMonth.year}-${String(yearMonth.month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const updateRange = (a: string, b: string) => {
    const next = a <= b ? { start: a, end: b } : { start: b, end: a };
    setRange(next);
    onRangeChange?.(next);
  };

  const stepMonth = (delta: number) => {
    const d = new Date(yearMonth.year, yearMonth.month + delta, 1);
    setYearMonth({ year: d.getFullYear(), month: d.getMonth() });
    playCalTone(500, sound);
  };

  const monthLabel = new Date(
    yearMonth.year,
    yearMonth.month,
    1
  ).toLocaleDateString(locale, { month: "long", year: "numeric" });

  return (
    <div
      onPointerUp={() => setDragging(false)}
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] select-none ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => stepMonth(-1)}
          aria-label="Previous month"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] text-xs text-[var(--kyn-text)] hover:border-[var(--kyn-border-strong)]"
        >
          ←
        </button>
        <span className="text-sm font-semibold text-[var(--kyn-text)]">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={() => stepMonth(1)}
          aria-label="Next month"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] text-xs text-[var(--kyn-text)] hover:border-[var(--kyn-border-strong)]"
        >
          →
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 text-center text-[11px] font-medium text-[var(--kyn-muted)]">
        {weekdays.map((w, idx) => (
          <span key={`${w}-${idx}`}>{w}</span>
        ))}
      </div>

      <div
        role="grid"
        aria-label={monthLabel}
        className="grid grid-cols-7 gap-1 touch-none"
      >
        {Array.from({ length: firstWeekday }, (_, i) => (
          <span key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const iso = formatIso(day);
          const isEdge = iso === range.start || iso === range.end;
          const inRange =
            Boolean(range.start && range.end) &&
            iso >= (range.start as string) &&
            iso <= (range.end as string);

          return (
            <button
              key={iso}
              type="button"
              data-iso={iso}
              aria-label={iso}
              aria-pressed={inRange}
              onPointerDown={(e) => {
                e.preventDefault();
                setDragging(true);
                setAnchor(iso);
                updateRange(iso, iso);
                playCalTone(520, sound);
              }}
              onPointerEnter={() => {
                if (dragging && anchor) {
                  updateRange(anchor, iso);
                  playCalTone(580, sound);
                }
              }}
              onClick={() => {
                if (!dragging && anchor && anchor !== iso) {
                  updateRange(anchor, iso);
                  setAnchor(null);
                }
              }}
              className={`grid aspect-square cursor-pointer place-items-center rounded-[10px] border-0 text-xs font-medium tabular-nums transition-colors ${
                isEdge
                  ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                  : inRange
                    ? "bg-[#3ecf8e]/20 text-[var(--kyn-text)]"
                    : "bg-transparent text-[var(--kyn-text)] hover:bg-[var(--kyn-control-bg)]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--kyn-border)] pt-3 text-xs text-[var(--kyn-muted)] tabular-nums">
        <span>{range.start ?? startPlaceholder}</span>
        <span>→</span>
        <span>{range.end ?? endPlaceholder}</span>
      </div>
    </div>
  );
}
