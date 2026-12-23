"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface SlideToConfirmProps {
  /** Idle prompt text */
  label?: string;
  /** Text shown after completion */
  confirmedLabel?: string;
  /** Callback fired when slid to the end */
  onConfirm?: () => void;
  /** Reset delay in ms after confirmation (0 disables auto-reset) */
  resetDelay?: number;
  /** Accent color on completion */
  accentColor?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playSlideTone(enabled: boolean) {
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
    osc.frequency.value = 740;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch {
    // Ignore audio errors
  }
}

export function SlideToConfirm({
  label = "Slide to confirm",
  confirmedLabel = "Confirmed",
  onConfirm,
  resetDelay = 1600,
  accentColor = "#3ecf8e",
  sound = false,
  className = "",
}: SlideToConfirmProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [offsetX, setOffsetX] = React.useState(0);
  const [confirmed, setConfirmed] = React.useState(false);

  const handleSize = 44;
  const padding = 4;

  const getMaxTravel = () => {
    const w = trackRef.current?.clientWidth ?? 280;
    return Math.max(1, w - handleSize - padding * 2);
  };

  const confirm = () => {
    setConfirmed(true);
    setOffsetX(getMaxTravel());
    playSlideTone(sound);
    onConfirm?.();
    if (resetDelay > 0) {
      window.setTimeout(() => {
        setConfirmed(false);
        setOffsetX(0);
      }, resetDelay);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || confirmed) return;
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const max = getMaxTravel();
    const x = Math.max(
      0,
      Math.min(max, e.clientX - rect.left - padding - handleSize / 2)
    );
    setOffsetX(x);
  };

  const release = () => {
    if (!dragging || confirmed) return;
    setDragging(false);
    const max = getMaxTravel();
    if (offsetX >= max * 0.86) {
      confirm();
    } else {
      setOffsetX(0);
    }
  };

  const maxTravel = trackRef.current ? getMaxTravel() : 228;
  const fillWidth = confirmed
    ? "100%"
    : offsetX > 0
      ? `${padding + handleSize / 2 + offsetX}px`
      : "0px";
  const progressRatio = maxTravel > 0 ? offsetX / maxTravel : 0;

  return (
    <div
      ref={trackRef}
      role="button"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !confirmed) {
          e.preventDefault();
          confirm();
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={release}
      onPointerCancel={release}
      className={`relative flex h-[52px] w-full max-w-[340px] items-center overflow-hidden rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] p-1 touch-none select-none ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ width: fillWidth }}
        transition={
          dragging || prefersReducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 420, damping: 26 }
        }
        style={{ backgroundColor: accentColor }}
        className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full"
      />

      <span
        className={`pointer-events-none relative z-10 w-full text-center text-xs font-medium transition-colors ${
          confirmed || progressRatio > 0.55
            ? "text-[#0a0a0a]"
            : "text-[var(--kyn-muted)]"
        }`}
      >
        {confirmed ? confirmedLabel : label}
      </span>

      <motion.div
        onPointerDown={(e) => {
          if (confirmed) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }}
        animate={{ x: offsetX }}
        transition={
          dragging || prefersReducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 420, damping: 26 }
        }
        style={{ width: handleSize, height: handleSize }}
        className="absolute top-1 left-1 z-20 grid cursor-grab place-items-center rounded-full bg-[var(--kyn-accent)] text-sm font-bold text-[var(--kyn-accent-fg)] shadow-md active:cursor-grabbing"
      >
        {confirmed ? "✓" : "→"}
      </motion.div>
    </div>
  );
}
