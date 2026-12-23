"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export interface HolographicCardProps {
  /** Top-left card label */
  label?: string;
  /** Top-right serial or badge text */
  serial?: string;
  /** Bottom-left holder name */
  holder?: string;
  /** Bottom-right year or secondary metadata */
  year?: string;
  /** Show the metallic chip graphic */
  showChip?: boolean;
  /** Maximum tilt angle in degrees */
  maxTilt?: number;
  /** Enable subtle Web Audio feedback on hover/focus (off by default) */
  sound?: boolean;
  /** Optional custom content replacing the default card layout */
  children?: React.ReactNode;
  /** Accessible label for the card */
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
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Ignore audio errors when blocked
  }
}

export function HolographicCard({
  label = "Creator pass",
  serial = "NO. 0001",
  holder = "Your name here",
  year = "2026",
  showChip = true,
  maxTilt = 20,
  sound = false,
  children,
  ariaLabel,
  className = "",
}: HolographicCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isActive, setIsActive] = React.useState(false);
  const [pointerPct, setPointerPct] = React.useState({ x: 35, y: 15 });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 280, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 280, damping: 24, mass: 0.6 });

  const applyTilt = (nx: number, ny: number) => {
    const clampedX = Math.max(0, Math.min(1, nx));
    const clampedY = Math.max(0, Math.min(1, ny));
    setPointerPct({ x: clampedX * 100, y: clampedY * 100 });
    if (prefersReducedMotion) return;
    rawRotateX.set((0.5 - clampedY) * maxTilt);
    rawRotateY.set((clampedX - 0.5) * maxTilt);
  };

  const resetTilt = () => {
    setIsActive(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    setPointerPct({ x: 35, y: 15 });
  };

  const handlePointerEnter = () => {
    setIsActive(true);
    playTone(560, sound);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    applyTilt(
      (e.clientX - rect.left) / rect.width,
      (e.clientY - rect.top) / rect.height
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 12;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      applyTilt(Math.max(0, (pointerPct.x - step) / 100), pointerPct.y / 100);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      applyTilt(Math.min(1, (pointerPct.x + step) / 100), pointerPct.y / 100);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      applyTilt(pointerPct.x / 100, Math.max(0, (pointerPct.y - step) / 100));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      applyTilt(pointerPct.x / 100, Math.min(1, (pointerPct.y + step) / 100));
    } else if (e.key === "Escape") {
      resetTilt();
    }
  };

  return (
    <div style={{ perspective: 700 }} className="w-full max-w-[320px]">
      <motion.div
        tabIndex={0}
        role="region"
        aria-label={ariaLabel ?? `${label} ${serial} - ${holder}`}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onFocus={() => {
          setIsActive(true);
          playTone(560, sound);
        }}
        onBlur={resetTilt}
        onKeyDown={handleKeyDown}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
          background:
            "repeating-radial-gradient(circle at 100% 0, rgba(255,255,255,0.05) 0 1px, transparent 1px 9px), linear-gradient(135deg, #2c2b36, #101014)",
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,0.14), 0 30px 50px rgba(0,0,0,0.55)",
        }}
        className={`relative isolate flex aspect-[1.586] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] p-[22px] font-medium text-white touch-none select-none ${className}`}
      >
        {/* Holographic rainbow foil */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(115deg, transparent 15%, #ff5fa2 32%, #ffd86b 42%, #5fffc2 52%, #5fb4ff 62%, #b07bff 72%, transparent 88%)",
            backgroundSize: "250% 100%",
            backgroundPosition: `${pointerPct.x}% 0%`,
            mixBlendMode: "color-dodge",
            opacity: isActive ? 0.65 : 0.4,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        {/* Specular spotlight */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${pointerPct.x}% ${pointerPct.y}%, rgba(255,255,255,0.26), transparent 52%)`,
          }}
          className="pointer-events-none absolute inset-0"
        />

        {children ?? (
          <>
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="text-sm text-white/95">{label}</span>
              <span className="text-[11px] tracking-[0.12em] text-white/60 [text-shadow:0_-1px_#000]">
                {serial}
              </span>
            </div>

            {showChip && (
              <div
                aria-hidden="true"
                style={{
                  background:
                    "repeating-linear-gradient(0deg, transparent 0 10px, rgba(0,0,0,0.33) 10px 11px), linear-gradient(90deg, transparent 32%, rgba(0,0,0,0.33) 32% 34%, transparent 34% 66%, rgba(0,0,0,0.33) 66% 68%, transparent 68%), linear-gradient(135deg, #f7e3a1, #b88a2e 55%, #f3d98b)",
                }}
                className="relative z-10 h-[34px] w-[46px] rounded-[7px]"
              />
            )}

            <div className="relative z-10 flex items-baseline justify-between gap-2">
              <b className="truncate text-[21px] font-semibold tracking-tight text-white">
                {holder}
              </b>
              <span className="text-[11px] tracking-[0.12em] text-white/60 [text-shadow:0_-1px_#000]">
                {year}
              </span>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
