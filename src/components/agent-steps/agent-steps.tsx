"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export type AgentStepStatus = "pending" | "running" | "done";

export interface AgentStepItem {
  /** Optional unique identifier */
  id?: string;
  /** Step label */
  label: string;
  /** Metadata shown on the right once completed (e.g. "12 files") */
  detail?: string;
  /** Optional controlled status */
  status?: AgentStepStatus;
}

export interface AgentStepsProps {
  /** Steps to display */
  steps: AgentStepItem[];
  /** Optional card title */
  title?: string;
  /** Show the Run / Repeat action button for built-in playback */
  showAction?: boolean;
  /** Step interval in milliseconds when using built-in playback */
  stepDuration?: number;
  /** Action button labels */
  actionLabels?: { run: string; running: string; repeat: string };
  /** Callback when built-in playback completes */
  onComplete?: () => void;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playStepTone(stepIndex: number, enabled: boolean) {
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
    osc.frequency.value = 400 + stepIndex * 100;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Ignore audio errors
  }
}

export function AgentSteps({
  steps,
  title = "Agent",
  showAction = true,
  stepDuration = 900,
  actionLabels = { run: "Run", running: "Running", repeat: "Repeat" },
  onComplete,
  sound = false,
  className = "",
}: AgentStepsProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [statuses, setStatuses] = React.useState<AgentStepStatus[]>(() =>
    steps.map((s) => s.status ?? "pending")
  );
  const [isRunning, setIsRunning] = React.useState(false);
  const [hasRun, setHasRun] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    setStatuses(steps.map((s) => s.status ?? "pending"));
  }, [steps]);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const runSequence = () => {
    if (isRunning || steps.length === 0) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setIsRunning(true);
    setStatuses(steps.map(() => "pending"));

    let idx = 0;
    const advance = () => {
      if (idx > 0) {
        const completedIdx = idx - 1;
        setStatuses((prev) =>
          prev.map((st, i) => (i === completedIdx ? "done" : st))
        );
        playStepTone(idx, sound);
      }

      if (idx === steps.length) {
        setIsRunning(false);
        setHasRun(true);
        onComplete?.();
        return;
      }

      const activeIdx = idx;
      setStatuses((prev) =>
        prev.map((st, i) => (i === activeIdx ? "running" : st))
      );
      idx += 1;
      timerRef.current = window.setTimeout(advance, stepDuration);
    };

    advance();
  };

  const resolvedStatuses = steps.map((s, i) => s.status ?? statuses[i] ?? "pending");
  const doneCount = resolvedStatuses.filter((s) => s === "done").length;
  const progressPct =
    steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0;

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
        {showAction && (
          <button
            type="button"
            disabled={isRunning}
            onClick={runSequence}
            className={`cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 px-3.5 py-1.5 text-xs font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-55 ${
              isRunning
                ? "bg-[var(--kyn-control-bg)] text-[var(--kyn-muted)]"
                : "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)] hover:opacity-90"
            }`}
          >
            {isRunning
              ? actionLabels.running
              : hasRun
                ? actionLabels.repeat
                : actionLabels.run}
          </button>
        )}
      </div>

      <div className="mt-4 h-1 overflow-hidden rounded-full bg-[var(--kyn-border)]">
        <motion.div
          className="h-full bg-[#3ecf8e]"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 26 }
          }
        />
      </div>

      <ul aria-live="polite" className="m-0 mt-2 list-none p-0">
        {steps.map((step, i) => {
          const st = resolvedStatuses[i];
          const isLast = i === steps.length - 1;
          return (
            <li
              key={step.id ?? `${step.label}-${i}`}
              className={`relative flex items-center gap-3 py-2.5 text-sm transition-colors ${
                st === "pending"
                  ? "text-[var(--kyn-muted)]"
                  : "text-[var(--kyn-text)]"
              }`}
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-[28px] bottom-[-6px] left-[7px] w-[2px] bg-[var(--kyn-border)]"
                />
              )}

              <span className="relative z-10 flex h-4 w-4 shrink-0 items-center justify-center">
                {st === "done" ? (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#3ecf8e] text-[10px] font-bold text-[#0a0a0a]">
                    ✓
                  </span>
                ) : st === "running" ? (
                  <span
                    className={`h-4 w-4 rounded-full border-2 border-[var(--kyn-border-strong)] border-t-[var(--kyn-text)] ${
                      prefersReducedMotion ? "" : "animate-spin"
                    }`}
                  />
                ) : (
                  <span className="h-4 w-4 rounded-full border-2 border-[var(--kyn-border-strong)] bg-[var(--kyn-card)]" />
                )}
              </span>

              <span className="flex-1 truncate">{step.label}</span>

              {st === "done" && step.detail && (
                <span className="text-xs text-[var(--kyn-muted)]">
                  {step.detail}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
