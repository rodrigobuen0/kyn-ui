"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface SpringModalProps {
  /** Trigger button label */
  triggerLabel?: string;
  /** Modal title */
  title: string;
  /** Modal description */
  description?: string;
  /** Modal body content */
  children?: React.ReactNode;
  /** Footer close button label */
  closeLabel?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playModalTone(open: boolean, enabled: boolean) {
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
    osc.frequency.value = open ? 600 : 420;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function SpringModal({
  triggerLabel = "Open modal",
  title,
  description,
  children,
  closeLabel = "Done",
  sound = false,
  className = "",
}: SpringModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [open, setOpen] = React.useState(false);
  const [originOffset, setOriginOffset] = React.useState({ x: 0, y: 0 });
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);

  const openFromTrigger = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      setOriginOffset({
        x: rect.left + rect.width / 2 - window.innerWidth / 2,
        y: rect.top + rect.height / 2 - window.innerHeight / 2,
      });
    }
    setOpen(true);
    playModalTone(true, sound);
  };

  const close = React.useCallback(() => {
    setOpen(false);
    playModalTone(false, sound);
    window.setTimeout(() => triggerRef.current?.focus(), 20);
  }, [sound]);

  // Trap keyboard focus inside the modal while open
  React.useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const getFocusable = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled"));

    const focusables = getFocusable();
    focusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const list = getFocusable();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  return (
    <div className={className}>
      <button
        ref={triggerRef}
        type="button"
        onClick={openFromTrigger}
        className="cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-[var(--kyn-accent)] px-5 py-2.5 text-sm font-medium text-[var(--kyn-accent-fg)] shadow-[var(--kyn-shadow-card)] transition-opacity hover:opacity-90"
      >
        {triggerLabel}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={title}
              initial={
                prefersReducedMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.4,
                      x: originOffset.x,
                      y: originOffset.y,
                    }
              }
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.5,
                      x: originOffset.x * 0.6,
                      y: originOffset.y * 0.6,
                    }
              }
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-[22px] border border-[var(--kyn-border-strong)] bg-[var(--kyn-card)] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="m-0 text-lg font-semibold text-[var(--kyn-text)]">
                  {title}
                </h3>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close modal"
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border-0 bg-[var(--kyn-control-bg)] text-xs text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
                >
                  ×
                </button>
              </div>
              {description && (
                <p className="m-0 mt-2 text-sm text-[var(--kyn-muted)]">
                  {description}
                </p>
              )}
              {children && <div className="mt-4">{children}</div>}
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={close}
                  className="cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-[var(--kyn-accent)] px-4 py-2 text-xs font-medium text-[var(--kyn-accent-fg)]"
                >
                  {closeLabel}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
