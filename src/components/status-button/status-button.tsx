"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type ButtonStatus = "idle" | "loading" | "success" | "error";

export interface StatusButtonProps {
  /** Controlled status */
  status?: ButtonStatus;
  /** Default status when uncontrolled */
  defaultStatus?: ButtonStatus;
  /** Async action handler; resolves -> success, rejects -> error */
  onAction?: () => Promise<void>;
  /** Labels for each state */
  labels?: Record<ButtonStatus, string>;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playStatusTone(freq: number, enabled: boolean) {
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
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Ignore audio errors
  }
}

export function StatusButton({
  status: controlledStatus,
  defaultStatus = "idle",
  onAction,
  labels = {
    idle: "Send",
    loading: "Sending...",
    success: "Sent",
    error: "Failed",
  },
  sound = false,
  className = "",
}: StatusButtonProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalStatus, setInternalStatus] =
    React.useState<ButtonStatus>(defaultStatus);
  const status = controlledStatus ?? internalStatus;

  const handleClick = async () => {
    if (status === "loading") return;
    if (controlledStatus !== undefined) {
      await onAction?.();
      return;
    }

    setInternalStatus("loading");
    playStatusTone(500, sound);
    try {
      if (onAction) {
        await onAction();
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }
      setInternalStatus("success");
      playStatusTone(760, sound);
    } catch {
      setInternalStatus("error");
      playStatusTone(240, sound);
    } finally {
      window.setTimeout(() => setInternalStatus("idle"), 1600);
    }
  };

  const bgClass =
    status === "success"
      ? "bg-[#3ecf8e] text-[#0a0a0a]"
      : status === "error"
        ? "bg-[#e5484d] text-white"
        : "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]";

  return (
    <motion.button
      type="button"
      disabled={status === "loading"}
      onClick={() => void handleClick()}
      whileTap={
        status === "loading" || prefersReducedMotion ? undefined : { scale: 0.95 }
      }
      animate={
        status === "error" && !prefersReducedMotion
          ? { x: [0, -6, 6, -4, 4, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.3 }}
      className={`inline-flex h-11 min-w-[140px] cursor-pointer items-center justify-center gap-2 rounded-[var(--kyn-radius-pill)] border-0 px-6 text-sm font-medium shadow-[var(--kyn-shadow-card)] transition-colors disabled:cursor-wait ${bgClass} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={status}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="inline-flex items-center gap-2"
        >
          {status === "loading" && (
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
            />
          )}
          {status === "success" && <span aria-hidden="true">✓</span>}
          {status === "error" && <span aria-hidden="true">!</span>}
          <span>{labels[status]}</span>
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
