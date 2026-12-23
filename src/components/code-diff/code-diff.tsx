"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface DiffLine {
  type: "context" | "removed" | "added";
  content: string;
}

export interface CodeDiffProps {
  /** File path or title */
  filename?: string;
  /** Diff lines */
  lines: DiffLine[];
  /** Callback when accepted */
  onAccept?: () => void;
  /** Callback when rejected */
  onReject?: () => void;
  /** Custom button and status labels */
  labels?: {
    accept?: string;
    reject?: string;
    accepted?: string;
    rejected?: string;
    reset?: string;
  };
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playDiffTone(accepted: boolean, enabled: boolean) {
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
    osc.frequency.value = accepted ? 680 : 300;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Ignore audio errors
  }
}

export function CodeDiff({
  filename = "src/theme.ts",
  lines,
  onAccept,
  onReject,
  labels,
  sound = false,
  className = "",
}: CodeDiffProps) {
  const resolvedLabels = {
    accept: labels?.accept ?? "Accept",
    reject: labels?.reject ?? "Reject",
    accepted: labels?.accepted ?? "Accepted",
    rejected: labels?.rejected ?? "Rejected",
    reset: labels?.reset ?? "Reset",
  };
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [decision, setDecision] = React.useState<
    "pending" | "accepted" | "rejected"
  >("pending");

  const decide = (next: "accepted" | "rejected") => {
    setDecision(next);
    playDiffTone(next === "accepted", sound);
    if (next === "accepted") onAccept?.();
    else onReject?.();
  };

  return (
    <div
      className={`w-full max-w-[420px] overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-[var(--kyn-border)] px-4 py-3">
        <span className="font-mono text-xs font-medium text-[var(--kyn-text)]">
          {filename}
        </span>
        {decision !== "pending" && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              decision === "accepted"
                ? "bg-[#3ecf8e]/15 text-[#3ecf8e]"
                : "bg-[#e5484d]/15 text-[#e5484d]"
            }`}
          >
            {decision === "accepted"
              ? resolvedLabels.accepted
              : resolvedLabels.rejected}
          </span>
        )}
      </div>

      <div className="overflow-x-auto py-2 font-mono text-xs">
        {lines.map((line, i) => {
          const rowClass =
            line.type === "added"
              ? "bg-[#3ecf8e]/12 text-[#3ecf8e]"
              : line.type === "removed"
                ? "bg-[#e5484d]/12 text-[#e5484d]"
                : "text-[var(--kyn-muted)]";
          const prefix =
            line.type === "added" ? "+" : line.type === "removed" ? "-" : " ";

          return (
            <div key={i} className={`flex gap-3 px-4 py-1 ${rowClass}`}>
              <span className="w-3 shrink-0 select-none">{prefix}</span>
              <span className="whitespace-pre">{line.content}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 border-t border-[var(--kyn-border)] px-4 py-3">
        {decision === "pending" ? (
          <>
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              onClick={() => decide("accepted")}
              className="flex-1 cursor-pointer rounded-[12px] border-0 bg-[#3ecf8e] px-3 py-2 text-xs font-semibold text-[#0a0a0a] hover:opacity-90"
            >
              {resolvedLabels.accept}
            </motion.button>
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              onClick={() => decide("rejected")}
              className="flex-1 cursor-pointer rounded-[12px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-3 py-2 text-xs font-medium text-[var(--kyn-text)] hover:border-[#e5484d]/60 hover:text-[#e5484d]"
            >
              {resolvedLabels.reject}
            </motion.button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setDecision("pending")}
            className="cursor-pointer rounded-full border border-[var(--kyn-border)] bg-transparent px-3 py-1 text-xs text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
          >
            {resolvedLabels.reset}
          </button>
        )}
      </div>
    </div>
  );
}
