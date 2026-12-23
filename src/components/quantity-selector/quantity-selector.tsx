"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface QuantitySelectorProps {
  /** Controlled quantity */
  value?: number;
  /** Default quantity when uncontrolled */
  defaultValue?: number;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Callback when quantity changes */
  onValueChange?: (value: number) => void;
  /** Optional label */
  label?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playTickTone(freq: number, enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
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

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function QuantitySelector({
  value: controlledValue,
  defaultValue = 1,
  min = 0,
  max = 999,
  step = 1,
  onValueChange,
  label = "Quantity",
  sound = false,
  className = "",
}: QuantitySelectorProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const current = controlledValue ?? internalValue;

  const valueRef = React.useRef(current);
  valueRef.current = current;

  const holdTimerRef = React.useRef<number | null>(null);

  const stopHold = React.useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => stopHold, [stopHold]);

  const applyDelta = React.useCallback(
    (delta: number) => {
      const next = Math.max(min, Math.min(max, valueRef.current + delta));
      if (next === valueRef.current) return;
      valueRef.current = next;
      if (controlledValue === undefined) setInternalValue(next);
      playTickTone(delta > 0 ? 580 : 440, sound);
      onValueChange?.(next);
    },
    [controlledValue, max, min, onValueChange, sound]
  );

  const startHold = (direction: 1 | -1) => {
    stopHold();
    applyDelta(direction * step);
    let delay = 300;
    const repeat = () => {
      applyDelta(direction * step);
      delay = Math.max(45, Math.round(delay * 0.78));
      holdTimerRef.current = window.setTimeout(repeat, delay);
    };
    holdTimerRef.current = window.setTimeout(repeat, delay);
  };

  const chars = String(current).split("");

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-1.5 shadow-[var(--kyn-shadow-card)] select-none ${className}`}
      role="group"
      aria-label={label}
    >
      <motion.button
        type="button"
        disabled={current <= min}
        aria-label={`Decrease ${label}`}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
        onPointerDown={() => startHold(-1)}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onBlur={stopHold}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
            e.preventDefault();
            startHold(-1);
          }
        }}
        onKeyUp={stopHold}
        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-0 bg-[var(--kyn-control-bg)] text-lg font-medium text-[var(--kyn-text)] touch-none transition-colors hover:bg-[var(--kyn-border)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        −
      </motion.button>

      <div
        aria-live="polite"
        className="flex h-[1.25em] min-w-[3.2ch] items-center justify-center overflow-hidden px-1 text-xl font-semibold text-[var(--kyn-text)] tabular-nums"
      >
        {chars.map((ch, idx) => {
          const digit = Number(ch);
          if (Number.isNaN(digit)) {
            return <span key={`c-${idx}`}>{ch}</span>;
          }
          return (
            <span
              key={`col-${chars.length - idx}`}
              className="block h-[1.25em] w-[0.65em] overflow-hidden text-center leading-[1.25em]"
            >
              <motion.span
                className="block"
                initial={false}
                animate={{ y: `${-digit * 1.25}em` }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 28 }
                }
              >
                {DIGITS.map((d) => (
                  <b key={d} className="block h-[1.25em] font-semibold">
                    {d}
                  </b>
                ))}
              </motion.span>
            </span>
          );
        })}
      </div>

      <motion.button
        type="button"
        disabled={current >= max}
        aria-label={`Increase ${label}`}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.88 }}
        onPointerDown={() => startHold(1)}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onBlur={stopHold}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
            e.preventDefault();
            startHold(1);
          }
        }}
        onKeyUp={stopHold}
        className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-0 bg-[var(--kyn-accent)] text-lg font-medium text-[var(--kyn-accent-fg)] touch-none transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
      >
        +
      </motion.button>
    </div>
  );
}
