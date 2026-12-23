"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface MagneticButtonProps {
  /** Button label or content */
  children?: React.ReactNode;
  /** Magnetic attraction radius in pixels */
  radius?: number;
  /** Magnetic pull strength (0 to 1) */
  strength?: number;
  /** Click callback */
  onClick?: () => void;
  /** Enable subtle Web Audio feedback on click (off by default) */
  sound?: boolean;
  /** Disable the button */
  disabled?: boolean;
  /** Optional extra className for the button */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playClickTone(enabled: boolean) {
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
    osc.frequency.value = 600;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function MagneticButton({
  children = "Come closer",
  radius = 170,
  strength = 0.4,
  onClick,
  sound = false,
  disabled = false,
  className = "",
}: MagneticButtonProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    if (Math.hypot(dx, dy) < radius) {
      setOffset({ x: dx * strength, y: dy * strength });
    } else {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className="flex min-h-[160px] w-full items-center justify-center touch-none"
    >
      <motion.button
        type="button"
        disabled={disabled}
        animate={prefersReducedMotion ? { x: 0, y: 0 } : offset}
        whileTap={disabled || prefersReducedMotion ? undefined : { scale: 0.96 }}
        transition={{ type: "spring", stiffness: 320, damping: 18, mass: 0.6 }}
        onClick={() => {
          if (disabled) return;
          playClickTone(sound);
          onClick?.();
        }}
        className={`cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-[var(--kyn-accent)] px-7 py-4 text-sm font-medium text-[var(--kyn-accent-fg)] shadow-md disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      >
        {children}
      </motion.button>
    </div>
  );
}
