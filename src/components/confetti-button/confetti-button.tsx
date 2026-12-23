"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

interface Particle {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  size: number;
}

export interface ConfettiButtonProps {
  /** Button label */
  children?: React.ReactNode;
  /** Number of particles per burst */
  particleCount?: number;
  /** Palette for confetti particles */
  colors?: string[];
  /** Click callback */
  onClick?: () => void;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

const DEFAULT_COLORS = [
  "#ff6b4a",
  "#f5c542",
  "#3ecf8e",
  "#5fb4ff",
  "#8b7cff",
  "#ff5fa2",
];

let audioCtx: AudioContext | null = null;

function playPopTone(enabled: boolean) {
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
    osc.frequency.setValueAtTime(460, t);
    osc.frequency.exponentialRampToValueAtTime(860, t + 0.09);
    gain.gain.setValueAtTime(0.04, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  } catch {
    // Ignore audio errors
  }
}

export function ConfettiButton({
  children = "Celebrate",
  particleCount = 24,
  colors = DEFAULT_COLORS,
  onClick,
  sound = false,
  className = "",
}: ConfettiButtonProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [particles, setParticles] = React.useState<Particle[]>([]);
  const idRef = React.useRef(0);

  const burst = () => {
    playPopTone(sound);
    onClick?.();
    if (prefersReducedMotion) return;

    const batch: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.4;
      const dist = 55 + Math.random() * 75;
      return {
        id: ++idRef.current,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 20,
        rotate: Math.round((Math.random() - 0.5) * 360),
        color: colors[i % colors.length],
        size: 6 + Math.round(Math.random() * 4),
      };
    });

    setParticles(batch);
    window.setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !batch.some((b) => b.id === p.id))
      );
    }, 850);
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
      >
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
            animate={{
              x: p.x,
              y: p.y + 30,
              scale: 0.4,
              opacity: 0,
              rotate: p.rotate,
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              backgroundColor: p.color,
              width: p.size,
              height: p.size * 0.65,
              left: "50%",
              top: "50%",
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-[2px]"
          />
        ))}
      </div>

      <motion.button
        type="button"
        onClick={burst}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
        transition={{ type: "spring", stiffness: 460, damping: 20 }}
        className={`relative z-10 cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-[var(--kyn-accent)] px-6 py-3 text-sm font-medium text-[var(--kyn-accent-fg)] shadow-[var(--kyn-shadow-card)] ${className}`}
      >
        {children}
      </motion.button>
    </div>
  );
}
