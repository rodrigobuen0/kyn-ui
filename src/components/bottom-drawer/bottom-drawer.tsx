"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface BottomDrawerProps {
  /** Trigger button label */
  triggerLabel?: string;
  /** Drawer heading */
  title: string;
  /** Drawer body */
  children?: React.ReactNode;
  /** Accessible label for close button */
  closeLabel?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playDrawerTone(open: boolean, enabled: boolean) {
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
    osc.frequency.value = open ? 520 : 360;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function BottomDrawer({
  triggerLabel = "Open drawer",
  title,
  children,
  closeLabel = "Close drawer",
  sound = false,
  className = "",
}: BottomDrawerProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [open, setOpen] = React.useState(false);

  const toggle = (next: boolean) => {
    setOpen(next);
    playDrawerTone(next, sound);
  };

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => toggle(true)}
        className="cursor-pointer rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-5 py-2.5 text-sm font-medium text-[var(--kyn-text)] shadow-[var(--kyn-shadow-card)] hover:border-[var(--kyn-border-strong)]"
      >
        {triggerLabel}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => toggle(false)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={title}
              drag={prefersReducedMotion ? false : "y"}
              dragConstraints={{ top: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.y > 90 || info.velocity.y > 380) {
                  toggle(false);
                }
              }}
              initial={prefersReducedMotion ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[520px] rounded-t-[24px] border border-b-0 border-[var(--kyn-border-strong)] bg-[var(--kyn-card)] p-6 pb-8 shadow-2xl touch-none"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[var(--kyn-border-strong)]"
              />
              <div className="flex items-center justify-between gap-3">
                <h3 className="m-0 text-base font-semibold text-[var(--kyn-text)]">
                  {title}
                </h3>
                <button
                  type="button"
                  onClick={() => toggle(false)}
                  aria-label={closeLabel}
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border-0 bg-[var(--kyn-control-bg)] text-xs text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
                >
                  ×
                </button>
              </div>
              <div className="mt-4 text-sm text-[var(--kyn-muted)]">
                {children}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
