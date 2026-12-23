"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface LineChartPoint {
  /** Optional unique identifier */
  id?: string;
  /** X-axis label (e.g. "Mon", "Jan") */
  label: string;
  /** Numeric Y value */
  value: number;
}

export interface LineChartProps {
  /** Ordered data points */
  data: LineChartPoint[];
  /** Optional card title */
  title?: string;
  /** Unit suffix shown next to the rolling number */
  unit?: string;
  /** Line and marker color */
  color?: string;
  /** Show subtle area gradient under the line */
  showArea?: boolean;
  /** Show X-axis labels */
  showLabels?: boolean;
  /** Enable subtle Web Audio feedback when scrubbing points (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playPointTone(ratio: number, enabled: boolean) {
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
    osc.frequency.value = 360 + ratio * 340;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  } catch {
    // Ignore audio errors
  }
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function RollingNumber({
  value,
  unit,
  reducedMotion,
}: {
  value: number;
  unit: string;
  reducedMotion: boolean;
}) {
  const chars = String(Math.round(value)).split("");

  return (
    <div
      aria-hidden="true"
      className="flex h-[1.2em] items-center overflow-hidden text-[32px] leading-[1.2] font-semibold tracking-[-0.03em] text-[var(--kyn-text)] tabular-nums select-none"
    >
      {chars.map((ch, idx) => {
        const digit = Number(ch);
        if (Number.isNaN(digit)) {
          return (
            <span key={`c-${idx}`} className="inline-block">
              {ch}
            </span>
          );
        }
        return (
          <span
            key={`col-${chars.length - idx}`}
            className="block h-[1.2em] w-[0.6em] overflow-hidden text-center"
          >
            <motion.span
              className="block"
              initial={false}
              animate={{ y: `${-digit * 1.2}em` }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 380, damping: 28, mass: 0.7 }
              }
            >
              {DIGITS.map((d) => (
                <b key={d} className="block h-[1.2em] font-semibold">
                  {d}
                </b>
              ))}
            </motion.span>
          </span>
        );
      })}
      {unit && (
        <span className="ml-1 text-lg font-medium text-[var(--kyn-muted)]">
          {unit}
        </span>
      )}
    </div>
  );
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M${points[0].x},${points[0].y}`;

  let d = `M${points[0].x.toFixed(2)},${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C${cp1x.toFixed(2)},${cp1y.toFixed(2)} ${cp2x.toFixed(2)},${cp2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }
  return d;
}

export function LineChart({
  data,
  title = "Line chart",
  unit = "",
  color = "#3ecf8e",
  showArea = true,
  showLabels = true,
  sound = false,
  className = "",
}: LineChartProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const gradientId = React.useId();
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const width = 320;
  const height = 140;
  const padX = 12;
  const padY = 16;

  const { coords, minVal, maxVal } = React.useMemo(() => {
    if (data.length === 0) return { coords: [], minVal: 0, maxVal: 1 };
    const values = data.map((d) => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;

    const pts = data.map((d, i) => {
      const x =
        data.length === 1
          ? width / 2
          : padX + (i / (data.length - 1)) * (width - padX * 2);
      const y =
        padY + (1 - (d.value - min) / span) * (height - padY * 2);
      return { x, y };
    });

    return { coords: pts, minVal: min, maxVal: max };
  }, [data]);

  const linePath = React.useMemo(() => buildSmoothPath(coords), [coords]);
  const areaPath = React.useMemo(() => {
    if (coords.length === 0) return "";
    const first = coords[0];
    const last = coords[coords.length - 1];
    return `${linePath} L${last.x.toFixed(2)},${height} L${first.x.toFixed(2)},${height} Z`;
  }, [coords, linePath]);

  const fallbackIndex = Math.max(0, data.length - 1);
  const currentIndex = activeIndex ?? fallbackIndex;
  const currentPoint = data[currentIndex];
  const currentCoord = coords[currentIndex];

  const selectIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(data.length - 1, idx));
    if (clamped === activeIndex) return;
    setActiveIndex(clamped);
    const span = maxVal - minVal || 1;
    const ratio = (data[clamped].value - minVal) / span;
    playPointTone(ratio, sound);
  };

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (data.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    let nearest = 0;
    let bestDist = Infinity;
    coords.forEach((c, i) => {
      const dist = Math.abs(c.x - relX);
      if (dist < bestDist) {
        bestDist = dist;
        nearest = i;
      }
    });
    selectIndex(nearest);
  };

  const handleKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (data.length === 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      selectIndex(currentIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      selectIndex(currentIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectIndex(data.length - 1);
    }
  };

  return (
    <div
      className={`w-full max-w-[400px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          {title && (
            <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
              {title}
            </h3>
          )}
          {currentPoint && (
            <span className="text-xs text-[var(--kyn-muted)]">
              {currentPoint.label}
            </span>
          )}
        </div>

        {currentPoint && (
          <RollingNumber
            value={currentPoint.value}
            unit={unit}
            reducedMotion={prefersReducedMotion}
          />
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        tabIndex={0}
        role="slider"
        aria-label={title}
        aria-valuemin={minVal}
        aria-valuemax={maxVal}
        aria-valuenow={currentPoint?.value ?? 0}
        aria-valuetext={
          currentPoint
            ? `${currentPoint.label}: ${currentPoint.value}${unit}`
            : undefined
        }
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={() => setActiveIndex(null)}
        onKeyDown={handleKeyDown}
        className="block w-full cursor-crosshair touch-none overflow-visible select-none focus-visible:outline-none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.28} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>

        {showArea && areaPath && (
          <path d={areaPath} fill={`url(#${gradientId})`} />
        )}

        {linePath && (
          <motion.path
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        )}

        {currentCoord && (
          <>
            <motion.line
              x1={currentCoord.x}
              x2={currentCoord.x}
              y1={padY / 2}
              y2={height}
              stroke="var(--kyn-border-strong)"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              initial={false}
              animate={{ x1: currentCoord.x, x2: currentCoord.x }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 28 }
              }
            />
            <motion.circle
              r={6}
              fill={color}
              stroke="var(--kyn-card)"
              strokeWidth={3}
              initial={false}
              animate={{ cx: currentCoord.x, cy: currentCoord.y }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 26 }
              }
            />
          </>
        )}
      </svg>

      {showLabels && data.length > 1 && (
        <div className="mt-2 flex justify-between text-[11px] text-[var(--kyn-muted)]">
          <span>{data[0].label}</span>
          <span>{data[Math.floor(data.length / 2)].label}</span>
          <span>{data[data.length - 1].label}</span>
        </div>
      )}
    </div>
  );
}
