"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface WizardStep {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface StepWizardProps {
  /** Ordered form steps */
  steps: WizardStep[];
  /** Callback when final step is submitted */
  onComplete?: () => void;
  /** Custom text labels */
  labels?: {
    back?: string;
    next?: string;
    finish?: string;
    restart?: string;
    completed?: string;
    completedTitle?: string;
    completedDescription?: string;
    stepOf?: (current: number, total: number) => string;
  };
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playStepTone(freq: number, enabled: boolean) {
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
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function StepWizard({
  steps,
  onComplete,
  labels,
  sound = false,
  className = "",
}: StepWizardProps) {
  const resolvedLabels = {
    back: labels?.back ?? "Back",
    next: labels?.next ?? "Next",
    finish: labels?.finish ?? "Finish",
    restart: labels?.restart ?? "Restart",
    completed: labels?.completed ?? "Completed",
    completedTitle: labels?.completedTitle ?? "All steps completed",
    completedDescription:
      labels?.completedDescription ?? "Your configuration is ready.",
    stepOf:
      labels?.stepOf ?? ((c: number, t: number) => `Step ${c} of ${t}`),
  };
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [stepIndex, setStepIndex] = React.useState(0);
  const [done, setDone] = React.useState(false);

  const current = steps[stepIndex];
  const progress =
    done ? 100 : Math.round(((stepIndex + 1) / Math.max(1, steps.length)) * 100);

  const next = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex((i) => i + 1);
      playStepTone(560, sound);
    } else {
      setDone(true);
      playStepTone(740, sound);
      onComplete?.();
    }
  };

  const prev = () => {
    if (done) {
      setDone(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      playStepTone(420, sound);
    }
  };

  return (
    <div
      className={`w-full max-w-[400px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-3 flex items-center justify-between text-xs text-[var(--kyn-muted)]">
        <span>
          {done
            ? resolvedLabels.completed
            : resolvedLabels.stepOf(stepIndex + 1, steps.length)}
        </span>
        <span className="font-mono tabular-nums">{progress}%</span>
      </div>

      <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--kyn-control-bg)]">
        <motion.div
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 280, damping: 24 }
          }
          className="h-full rounded-full bg-[#3ecf8e]"
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-4 text-center"
          >
            <p className="m-0 text-sm font-semibold text-[var(--kyn-text)]">
              {resolvedLabels.completedTitle}
            </p>
            <p className="m-0 mt-1 text-xs text-[var(--kyn-muted)]">
              {resolvedLabels.completedDescription}
            </p>
          </motion.div>
        ) : (
          current && (
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="min-h-[92px]"
            >
              <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--kyn-text)]">
                {current.title}
              </h3>
              <div className="text-xs text-[var(--kyn-muted)]">
                {current.content}
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--kyn-border)] pt-3">
        <button
          type="button"
          onClick={prev}
          disabled={!done && stepIndex === 0}
          className="cursor-pointer rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-transparent px-3.5 py-1.5 text-xs font-medium text-[var(--kyn-muted)] hover:text-[var(--kyn-text)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          {resolvedLabels.back}
        </button>

        {!done ? (
          <button
            type="button"
            onClick={next}
            className="cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-[var(--kyn-accent)] px-4 py-1.5 text-xs font-semibold text-[var(--kyn-accent-fg)]"
          >
            {stepIndex === steps.length - 1
              ? resolvedLabels.finish
              : resolvedLabels.next}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setStepIndex(0);
            }}
            className="cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-[var(--kyn-accent)] px-4 py-1.5 text-xs font-semibold text-[var(--kyn-accent-fg)]"
          >
            {resolvedLabels.restart}
          </button>
        )}
      </div>
    </div>
  );
}
