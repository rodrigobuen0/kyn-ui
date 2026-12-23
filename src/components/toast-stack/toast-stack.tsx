"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type ToastVariant = "neutral" | "success" | "warning" | "danger";

export interface ToastItem {
  /** Unique identifier */
  id: string;
  /** Toast heading */
  title: string;
  /** Optional secondary message */
  description?: string;
  /** Visual variant */
  variant?: ToastVariant;
}

export interface ToastStackProps {
  /** Active toast items (newest first) */
  toasts: ToastItem[];
  /** Callback when a toast is dismissed by drag or button */
  onDismiss: (id: string) => void;
  /** Maximum visible stacked toasts */
  maxVisible?: number;
  /** Text shown when there are no active notifications */
  emptyText?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playDismissTone(enabled: boolean) {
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
    osc.frequency.value = 460;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

const ACCENT_BAR: Record<ToastVariant, string> = {
  neutral: "bg-[var(--kyn-muted)]",
  success: "bg-[#3ecf8e]",
  warning: "bg-[#f5c542]",
  danger: "bg-[#e5484d]",
};

export function ToastStack({
  toasts,
  onDismiss,
  maxVisible = 3,
  emptyText = "No active notifications.",
  sound = false,
  className = "",
}: ToastStackProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const visible = toasts.slice(0, maxVisible);

  const dismiss = (id: string) => {
    playDismissTone(sound);
    onDismiss(id);
  };

  return (
    <div
      role="region"
      aria-label="Notifications"
      aria-live="polite"
      className={`relative flex min-h-[140px] w-full max-w-[360px] flex-col items-center justify-center ${className}`}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {visible.length === 0 ? (
          <motion.p
            key="empty"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="m-0 text-xs text-[var(--kyn-muted)]"
          >
            {emptyText}
          </motion.p>
        ) : (
          visible.map((toast, index) => {
            const variant = toast.variant ?? "neutral";
            const isTop = index === 0;
            return (
              <motion.div
                key={toast.id}
                layout={!prefersReducedMotion}
                drag={prefersReducedMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.65}
                onDragEnd={(_, info) => {
                  if (
                    Math.abs(info.offset.x) > 85 ||
                    Math.abs(info.velocity.x) > 400
                  ) {
                    dismiss(toast.id);
                  }
                }}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: -16, scale: 0.94 }
                }
                animate={{
                  opacity: 1 - index * 0.16,
                  y: index * 10,
                  scale: 1 - index * 0.04,
                }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 180, scale: 0.92 }
                }
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                style={{ zIndex: visible.length - index }}
                className={`w-full cursor-grab rounded-[16px] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-4 shadow-[var(--kyn-shadow-card)] touch-pan-y select-none active:cursor-grabbing ${
                  isTop ? "relative" : "absolute top-0 right-0 left-0"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${ACCENT_BAR[variant]}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
                      {toast.title}
                    </p>
                    {toast.description && (
                      <p className="m-0 mt-0.5 text-xs text-[var(--kyn-muted)]">
                        {toast.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => dismiss(toast.id)}
                    aria-label={`Dismiss ${toast.title}`}
                    className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-xs text-[var(--kyn-muted)] hover:bg-[var(--kyn-control-bg)] hover:text-[var(--kyn-text)]"
                  >
                    ×
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </AnimatePresence>
    </div>
  );
}
