"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ElasticSliderProps {
  /** Controlled value */
  value?: number;
  /** Default value when uncontrolled */
  defaultValue?: number;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Keyboard arrow step increment (defaults to `step`) */
  keyboardStep?: number;
  /** Callback when value changes */
  onValueChange?: (value: number) => void;
  /** Optional card heading */
  title?: string;
  /** Unit suffix shown after the value (e.g. "%", "px", "h") */
  unit?: string;
  /** Show the large rolling digit display */
  showValue?: boolean;
  /** Show the proximity-reactive tick marks below the track */
  showTicks?: boolean;
  /** Number of tick marks to render */
  tickCount?: number;
  /** Track height in pixels */
  trackHeight?: number;
  /** Wrap in a styled card container */
  card?: boolean;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Accessible label for the slider */
  ariaLabel?: string;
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
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") {
      void audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const t = audioCtx.currentTime;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.065);
  } catch {
    // Ignore audio errors when blocked
  }
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function RollingDigits({
  value,
  unit,
  reducedMotion,
}: {
  value: number;
  unit: string;
  reducedMotion: boolean;
}) {
  const formatted = String(Math.round(value));
  const chars = formatted.split("");

  return (
    <div
      aria-hidden="true"
      className="my-3 flex h-[1.2em] items-center overflow-hidden text-[44px] leading-[1.2] font-semibold tracking-[-0.03em] text-[var(--kyn-text)] tabular-nums select-none"
    >
      {chars.map((ch, idx) => {
        const digit = Number(ch);
        if (Number.isNaN(digit)) {
          return (
            <span key={`char-${idx}`} className="inline-block">
              {ch}
            </span>
          );
        }
        return (
          <span
            key={`col-${chars.length - idx}`}
            className="block h-[1.2em] w-[0.62em] overflow-hidden text-center"
          >
            <motion.span
              className="block"
              initial={false}
              animate={{ y: `${-digit * 1.2}em` }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 360, damping: 28, mass: 0.7 }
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
      {unit && <span className="ml-0.5">{unit}</span>}
    </div>
  );
}

export function ElasticSlider({
  value: controlledValue,
  defaultValue = 60,
  min = 0,
  max = 100,
  step = 1,
  keyboardStep,
  onValueChange,
  title,
  unit = "%",
  showValue = true,
  showTicks = true,
  tickCount = 31,
  trackHeight = 56,
  card = true,
  sound = false,
  ariaLabel = "Elastic slider",
  className = "",
}: ElasticSliderProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const currentValue = controlledValue ?? internalValue;

  const trackRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [stretch, setStretch] = React.useState<{
    scaleX: number;
    scaleY: number;
    origin: "left" | "right";
  }>({ scaleX: 1, scaleY: 1, origin: "left" });

  const clampAndSnap = React.useCallback(
    (raw: number) => {
      const clamped = Math.max(min, Math.min(max, raw));
      const snapped = Math.round((clamped - min) / step) * step + min;
      return Math.max(min, Math.min(max, Number(snapped.toFixed(6))));
    },
    [min, max, step]
  );

  const percent =
    max > min ? ((currentValue - min) / (max - min)) * 100 : 0;

  const commitValue = React.useCallback(
    (nextRaw: number) => {
      const next = clampAndSnap(nextRaw);
      if (next === currentValue) return;
      if (controlledValue === undefined) {
        setInternalValue(next);
      }
      const nextPct = max > min ? ((next - min) / (max - min)) * 100 : 0;
      playTone(300 + nextPct * 5, sound);
      onValueChange?.(next);
    },
    [clampAndSnap, controlledValue, currentValue, max, min, onValueChange, sound]
  );

  const updateFromPointer = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = rect.width > 0 ? (clientX - rect.left) / rect.width : 0;
    commitValue(min + ratio * (max - min));

    if (prefersReducedMotion) return;
    const overflow =
      clientX > rect.right
        ? clientX - rect.right
        : clientX < rect.left
          ? clientX - rect.left
          : 0;
    const dist = Math.min(Math.abs(overflow), 120);
    setStretch({
      origin: overflow < 0 ? "right" : "left",
      scaleX: 1 + dist / 1000,
      scaleY: 1 - dist / 600,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromPointer(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromPointer(e.clientX);
  };

  const handlePointerRelease = () => {
    if (!isDragging) return;
    setIsDragging(false);
    setStretch({ scaleX: 1, scaleY: 1, origin: "left" });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const delta = keyboardStep ?? step;
    const largeDelta = delta * 5;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      commitValue(currentValue + (e.shiftKey ? largeDelta : delta));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      commitValue(currentValue - (e.shiftKey ? largeDelta : delta));
    } else if (e.key === "Home") {
      e.preventDefault();
      commitValue(min);
    } else if (e.key === "End") {
      e.preventDefault();
      commitValue(max);
    }
  };

  const ticks = React.useMemo(
    () => Array.from({ length: Math.max(2, tickCount) }, (_, i) => i),
    [tickCount]
  );

  const content = (
    <div className={card ? "" : className}>
      {title && (
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
      )}

      {showValue && (
        <RollingDigits
          value={currentValue}
          unit={unit}
          reducedMotion={prefersReducedMotion}
        />
      )}

      <motion.div
        ref={trackRef}
        animate={{
          scaleX: stretch.scaleX,
          scaleY: stretch.scaleY,
        }}
        transition={
          isDragging || prefersReducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 460, damping: 20, mass: 0.6 }
        }
        style={{ transformOrigin: stretch.origin }}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={currentValue}
          aria-valuetext={`${currentValue}${unit}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerRelease}
          onPointerCancel={handlePointerRelease}
          onLostPointerCapture={handlePointerRelease}
          onKeyDown={handleKeyDown}
          style={{ height: trackHeight }}
          className="relative w-full cursor-ew-resize touch-none overflow-hidden rounded-[18px] bg-[var(--kyn-control-bg)] select-none"
        >
          <div
            style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
            className="relative h-full min-w-[20px] rounded-r-[18px] bg-[var(--kyn-accent)]"
          >
            <motion.span
              aria-hidden="true"
              animate={{
                scaleX: isDragging && !prefersReducedMotion ? 1.55 : 1,
                scaleY: isDragging && !prefersReducedMotion ? 0.72 : 1,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 500, damping: 22 }
              }
              className="absolute top-1/2 right-2 h-1/2 w-[5px] -translate-y-1/2 rounded-full bg-[var(--kyn-accent-fg)]"
            />
          </div>
        </div>
      </motion.div>

      {showTicks && (
        <div
          aria-hidden="true"
          className="mx-1 mt-2.5 flex h-7 items-center justify-between"
        >
          {ticks.map((i) => {
            const tickPct = (i / (ticks.length - 1)) * 100;
            const proximity = Math.max(0, 1 - Math.abs(tickPct - percent) / 14);
            const active = tickPct <= percent;
            return (
              <span
                key={i}
                style={{
                  transform: prefersReducedMotion
                    ? undefined
                    : `scaleY(${(1 + proximity * 1.8).toFixed(2)})`,
                  backgroundColor: active
                    ? "var(--kyn-text)"
                    : "var(--kyn-border-strong)",
                }}
                className="h-2 w-[2px] rounded-full transition-colors duration-150"
              />
            );
          })}
        </div>
      )}
    </div>
  );

  if (!card) {
    return content;
  }

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {content}
    </div>
  );
}
