"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface CheckboxProps {
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state when uncontrolled */
  defaultChecked?: boolean;
  /** Callback when checked state changes */
  onCheckedChange?: (checked: boolean) => void;
  /** Optional label text */
  label?: string;
  /** Optional description below the label */
  description?: string;
  /** Disable interaction */
  disabled?: boolean;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playCheckTone(checked: boolean, enabled: boolean) {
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
    osc.frequency.value = checked ? 680 : 420;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  } catch {
    // Ignore audio errors
  }
}

export function Checkbox({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  label,
  description,
  disabled = false,
  sound = false,
  className = "",
}: CheckboxProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
  const isChecked = controlledChecked ?? internalChecked;
  const id = React.useId();

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) {
      setInternalChecked(next);
    }
    playCheckTone(next, sound);
    onCheckedChange?.(next);
  };

  return (
    <div
      className={`inline-flex items-start gap-3 select-none ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <div className="relative mt-0.5 flex items-center justify-center">
        {isChecked && !prefersReducedMotion && (
          <motion.span
            key="pulse"
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0.5 }}
            animate={{ scale: 1.75, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-[9px] bg-[var(--kyn-accent)]"
          />
        )}

        <motion.button
          id={id}
          type="button"
          role="checkbox"
          aria-checked={isChecked}
          disabled={disabled}
          onClick={toggle}
          whileHover={disabled || prefersReducedMotion ? undefined : { scale: 1.07 }}
          whileTap={disabled || prefersReducedMotion ? undefined : { scale: 0.82 }}
          animate={
            prefersReducedMotion ? undefined : { scale: isChecked ? 1 : 0.96 }
          }
          transition={{ type: "spring", stiffness: 520, damping: 20 }}
          className={`relative z-10 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[9px] border-2 shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)] transition-colors ${
            isChecked
              ? "border-[var(--kyn-accent)] bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
              : "border-[var(--kyn-border-strong)] bg-[var(--kyn-control-bg)] text-transparent hover:border-[var(--kyn-muted)]"
          }`}
        >
          <svg
            viewBox="0 0 14 14"
            className="h-3.5 w-3.5"
            fill="none"
            aria-hidden="true"
          >
            <motion.path
              d="M2.8 7.3L5.6 10L11.2 4"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{
                pathLength: isChecked ? 1 : 0,
                opacity: isChecked ? 1 : 0,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
              }
            />
          </svg>
        </motion.button>
      </div>

      {(label || description) && (
        <label htmlFor={id} className="flex cursor-pointer flex-col gap-0.5 pt-0.5">
          {label && (
            <span className="text-sm font-medium leading-tight text-[var(--kyn-text)]">
              {label}
            </span>
          )}
          {description && (
            <span className="text-xs text-[var(--kyn-muted)]">
              {description}
            </span>
          )}
        </label>
      )}
    </div>
  );
}
