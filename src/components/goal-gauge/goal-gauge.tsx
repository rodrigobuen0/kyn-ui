"use client";

import * as React from "react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";

export interface GoalGaugeProps {
  /** Target percentage (0 to 100) */
  value?: number;
  /** Optional card title */
  title?: string;
  /** Arc fill color */
  color?: string;
  /** Show the replay animation button */
  showReplay?: boolean;
  /** Label for the replay button */
  replayLabel?: string;
  /** Enable subtle Web Audio feedback on replay (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playTone(enabled: boolean) {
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
    osc.frequency.value = 580;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch {
    // Ignore audio errors
  }
}

export function GoalGauge({
  value = 72,
  title = "Monthly goal",
  color = "#3ecf8e",
  showReplay = true,
  replayLabel = "Replay animation",
  sound = false,
  className = "",
}: GoalGaugeProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const clampedTarget = Math.max(0, Math.min(100, value));
  const progress = useMotionValue(0);
  const [displayValue, setDisplayValue] = React.useState(
    prefersReducedMotion ? clampedTarget : 0
  );
  const [replayKey, setReplayKey] = React.useState(0);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      progress.set(clampedTarget);
      setDisplayValue(clampedTarget);
      return;
    }

    progress.set(0);
    setDisplayValue(0);
    const controls = animate(progress, clampedTarget, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [clampedTarget, prefersReducedMotion, progress, replayKey]);

  const handleReplay = () => {
    playTone(sound);
    setReplayKey((k) => k + 1);
  };

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {title && (
        <h3 className="m-0 mb-2 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
      )}

      <svg
        viewBox="0 0 200 115"
        className="block w-full overflow-visible"
        role="img"
        aria-label={`${title}: ${clampedTarget}%`}
      >
        <path
          d="M20 100a80 80 0 0 1 160 0"
          fill="none"
          stroke="var(--kyn-control-bg)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M20 100a80 80 0 0 1 160 0"
          fill="none"
          stroke={color}
          strokeWidth="18"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${displayValue} 200`}
        />
        <text
          x="100"
          y="98"
          fill="var(--kyn-text)"
          fontSize="28"
          fontWeight="600"
          textAnchor="middle"
          className="tabular-nums"
        >
          {displayValue}%
        </text>
      </svg>

      {showReplay && (
        <button
          type="button"
          onClick={handleReplay}
          className="mt-2 cursor-pointer rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-transparent px-3.5 py-1.5 text-xs font-medium text-[var(--kyn-muted)] transition-colors hover:border-[var(--kyn-border-strong)] hover:text-[var(--kyn-text)]"
        >
          {replayLabel}
        </button>
      )}
    </div>
  );
}
