"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export type ActionApprovalStatus = "pending" | "approved" | "rejected";

export interface ActionApprovalProps {
  /** Action title */
  title: string;
  /** Description of what the agent wants to do */
  description: string;
  /** Optional command or code snippet preview */
  command?: string;
  /** Controlled status */
  status?: ActionApprovalStatus;
  /** Default status when uncontrolled */
  defaultStatus?: ActionApprovalStatus;
  /** Callback when approved */
  onApprove?: () => void;
  /** Callback when rejected */
  onReject?: () => void;
  /** Eyebrow label above the title */
  eyebrow?: string;
  /** Button labels */
  labels?: {
    approve?: string;
    reject?: string;
    approved?: string;
    rejected?: string;
    reset?: string;
  };
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playDecisionTone(approved: boolean, enabled: boolean) {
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
    osc.frequency.value = approved ? 700 : 280;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch {
    // Ignore audio errors
  }
}

export function ActionApproval({
  title,
  description,
  command,
  status: controlledStatus,
  defaultStatus = "pending",
  onApprove,
  onReject,
  eyebrow = "Agent permission",
  labels,
  sound = false,
  className = "",
}: ActionApprovalProps) {
  const resolvedLabels = {
    approve: labels?.approve ?? "Approve",
    reject: labels?.reject ?? "Reject",
    approved: labels?.approved ?? "Approved",
    rejected: labels?.rejected ?? "Rejected",
    reset: labels?.reset ?? "Reset",
  };
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalStatus, setInternalStatus] =
    React.useState<ActionApprovalStatus>(defaultStatus);

  const status = controlledStatus ?? internalStatus;

  const decide = (next: "approved" | "rejected") => {
    if (controlledStatus === undefined) setInternalStatus(next);
    playDecisionTone(next === "approved", sound);
    if (next === "approved") onApprove?.();
    else onReject?.();
  };

  return (
    <motion.div
      layout={!prefersReducedMotion}
      className={`w-full max-w-[400px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          {eyebrow && (
            <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--kyn-muted)]">
              {eyebrow}
            </span>
          )}
          <h3 className="m-0 mt-1 text-[15px] font-semibold tracking-tight text-[var(--kyn-text)]">
            {title}
          </h3>
        </div>

        {status !== "pending" && (
          <motion.span
            initial={prefersReducedMotion ? false : { scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`rounded-[var(--kyn-radius-pill)] px-2.5 py-0.5 text-xs font-medium ${
              status === "approved"
                ? "bg-[#3ecf8e]/15 text-[#3ecf8e]"
                : "bg-[#e5484d]/15 text-[#e5484d]"
            }`}
          >
            {status === "approved" ? resolvedLabels.approved : resolvedLabels.rejected}
          </motion.span>
        )}
      </div>

      <p className="m-0 mt-2 text-sm leading-relaxed text-[var(--kyn-muted)]">
        {description}
      </p>

      {command && (
        <pre className="m-0 mt-3 overflow-x-auto rounded-[12px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-3.5 py-2.5 font-mono text-xs text-[var(--kyn-text)]">
          <code>{command}</code>
        </pre>
      )}

      {status === "pending" ? (
        <div className="mt-4 flex items-center gap-2.5">
          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            onClick={() => decide("approved")}
            className="flex-1 cursor-pointer rounded-[14px] border-0 bg-[#3ecf8e] px-4 py-2.5 text-xs font-semibold text-[#0a0a0a] transition-opacity hover:opacity-90"
          >
            {resolvedLabels.approve}
          </motion.button>
          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            onClick={() => decide("rejected")}
            className="flex-1 cursor-pointer rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-4 py-2.5 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:border-[#e5484d]/60 hover:text-[#e5484d]"
          >
            {resolvedLabels.reject}
          </motion.button>
        </div>
      ) : (
        controlledStatus === undefined && (
          <button
            type="button"
            onClick={() => setInternalStatus("pending")}
            className="mt-4 cursor-pointer rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-transparent px-3 py-1 text-xs text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
          >
            {resolvedLabels.reset}
          </button>
        )
      )}
    </motion.div>
  );
}
