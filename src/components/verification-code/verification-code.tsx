"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface VerificationCodeProps {
  /** Number of digits */
  length?: number;
  /** Optional expected code for built-in validation */
  expectedCode?: string;
  /** Controlled code value */
  value?: string;
  /** Callback when value changes */
  onValueChange?: (value: string) => void;
  /** Callback when all digits are entered */
  onComplete?: (code: string) => void;
  /** External status override */
  status?: "idle" | "success" | "error";
  /** Accessible label */
  ariaLabel?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playTone(freq: number, enabled: boolean) {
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
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch {
    // Ignore audio errors
  }
}

export function VerificationCode({
  length = 4,
  expectedCode,
  value: controlledValue,
  onValueChange,
  onComplete,
  status: controlledStatus,
  ariaLabel = "Verification code",
  sound = false,
  className = "",
}: VerificationCodeProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalValue, setInternalValue] = React.useState("");
  const [internalStatus, setInternalStatus] = React.useState<
    "idle" | "success" | "error"
  >("idle");
  const [isFocused, setIsFocused] = React.useState(false);

  const code = controlledValue ?? internalValue;
  const status = controlledStatus ?? internalStatus;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, length);
    if (controlledValue === undefined) {
      setInternalValue(digits);
    }
    setInternalStatus("idle");
    onValueChange?.(digits);

    if (digits.length === length) {
      onComplete?.(digits);
      if (expectedCode !== undefined) {
        const ok = digits === expectedCode;
        setInternalStatus(ok ? "success" : "error");
        playTone(ok ? 800 : 200, sound);
      }
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    if (code.length === length) {
      if (controlledValue === undefined) {
        setInternalValue("");
      }
      setInternalStatus("idle");
      onValueChange?.("");
    }
  };

  const slots = Array.from({ length }, (_, i) => i);

  return (
    <motion.div
      animate={
        status === "error" && !prefersReducedMotion
          ? { x: [0, -9, 9, -6, 6, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.38 }}
      className={`relative grid w-full gap-2.5 ${className}`}
      style={{ gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))` }}
    >
      <input
        type="text"
        suppressHydrationWarning
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        value={code}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={() => setIsFocused(false)}
        aria-label={ariaLabel}
        className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
      />

      {slots.map((i) => {
        const char = code[i] ?? "";
        const isCurrent = isFocused && i === Math.min(code.length, length - 1);
        const borderClass =
          status === "error"
            ? "border-[#e5484d] text-[#e5484d]"
            : status === "success"
              ? "border-[#3ecf8e] text-[#3ecf8e]"
              : isCurrent
                ? "border-[var(--kyn-text)] text-[var(--kyn-text)]"
                : "border-[var(--kyn-border)] text-[var(--kyn-text)]";

        return (
          <motion.span
            key={i}
            animate={{
              y: char && !prefersReducedMotion ? -3 : 0,
            }}
            transition={{ type: "spring", stiffness: 460, damping: 24 }}
            className={`grid h-16 place-items-center rounded-[16px] border-2 bg-[var(--kyn-control-bg)] text-[28px] font-semibold tabular-nums transition-colors ${borderClass}`}
          >
            {char}
          </motion.span>
        );
      })}
    </motion.div>
  );
}
