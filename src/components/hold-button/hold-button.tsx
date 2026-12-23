"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface HoldButtonProps {
  /** Default idle button label */
  label?: string;
  /** Label shown while holding */
  holdingLabel?: string;
  /** Label shown after confirmation */
  confirmedLabel?: string;
  /** Hold duration in milliseconds */
  duration?: number;
  /** Delay before resetting after confirmation (ms) */
  resetDelay?: number;
  /** Progress fill color */
  fillColor?: string;
  /** Callback fired when hold completes */
  onConfirm?: () => void;
  /** Disable the button */
  disabled?: boolean;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playConfirmTone(enabled: boolean) {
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
    osc.frequency.value = 780;
    gain.gain.setValueAtTime(0.04, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch {
    // Ignore audio errors
  }
}

export function HoldButton({
  label = "Hold to confirm",
  holdingLabel = "Keep holding...",
  confirmedLabel = "Confirmed",
  duration = 1200,
  resetDelay = 1400,
  fillColor = "#e5484d",
  onConfirm,
  disabled = false,
  sound = false,
  className = "",
}: HoldButtonProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [progress, setProgress] = React.useState(0);
  const [status, setStatus] = React.useState<"idle" | "holding" | "confirmed">("idle");
  const rafRef = React.useRef<number | null>(null);
  const resetTimerRef = React.useRef<number | null>(null);
  const holdingRef = React.useRef(false);

  const clearTimers = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  React.useEffect(() => clearTimers, []);

  const startHold = () => {
    if (disabled || holdingRef.current) return;
    clearTimers();
    holdingRef.current = true;
    setStatus("holding");
    const startedAt = performance.now();

    const tick = (now: number) => {
      if (!holdingRef.current) return;
      const p = Math.min(1, Math.max(0, (now - startedAt) / duration));
      setProgress(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        holdingRef.current = false;
        setStatus("confirmed");
        playConfirmTone(sound);
        onConfirm?.();
        resetTimerRef.current = window.setTimeout(() => {
          setProgress(0);
          setStatus("idle");
        }, resetDelay);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const cancelHold = () => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setProgress(0);
    setStatus("idle");
  };

  const displayLabel =
    status === "holding"
      ? holdingLabel
      : status === "confirmed"
        ? confirmedLabel
        : label;

  return (
    <motion.button
      type="button"
      disabled={disabled}
      whileTap={disabled || prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 450, damping: 24 }}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onBlur={cancelHold}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          cancelHold();
        }
      }}
      aria-label={`${label} (hold for ${Math.round(duration / 100) / 10}s)`}
      className={`relative h-[52px] w-full cursor-pointer overflow-hidden rounded-[16px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] text-sm font-medium text-[var(--kyn-text)] touch-none select-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <span
        aria-hidden="true"
        style={{
          backgroundColor: fillColor,
          transform: `scaleX(${progress})`,
        }}
        className="pointer-events-none absolute inset-0 origin-left"
      />
      <span
        className={`relative z-10 transition-colors ${
          progress > 0.45 ? "text-white" : ""
        }`}
      >
        {displayLabel}
      </span>
    </motion.button>
  );
}
