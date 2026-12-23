"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface TimelineEvent {
  /** Unique identifier */
  id: string;
  /** Event title */
  title: string;
  /** Timestamp or date label */
  time: string;
  /** Short summary shown when collapsed */
  summary: string;
  /** Expanded details */
  details: string;
  /** Optional dot color */
  color?: string;
}

export interface TimelineProps {
  /** Chronological events */
  events: TimelineEvent[];
  /** Card title */
  title?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playToggleTone(expanded: boolean, enabled: boolean) {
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
    osc.frequency.value = expanded ? 560 : 420;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  } catch {
    // Ignore audio errors
  }
}

export function Timeline({
  events,
  title = "Timeline",
  sound = false,
  className = "",
}: TimelineProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openIds, setOpenIds] = React.useState<string[]>(
    events[0] ? [events[0].id] : []
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const nextOpen = !prev.includes(id);
      playToggleTone(nextOpen, sound);
      return nextOpen ? [...prev, id] : prev.filter((item) => item !== id);
    });
  };

  return (
    <div
      className={`w-full max-w-[420px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {title && (
        <h3 className="m-0 mb-4 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
      )}

      <div className="flex flex-col">
        {events.map((ev, i) => {
          const isOpen = openIds.includes(ev.id);
          const isLast = i === events.length - 1;
          return (
            <div key={ev.id} className="relative pl-6 pb-4 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-3 bottom-0 left-[5px] w-[2px] bg-[var(--kyn-border)]"
                />
              )}
              <span
                aria-hidden="true"
                style={{ backgroundColor: ev.color ?? "#3ecf8e" }}
                className="absolute top-1.5 left-0 h-3 w-3 rounded-full ring-4 ring-[var(--kyn-card)]"
              />

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(ev.id)}
                className="flex w-full cursor-pointer flex-col gap-1 rounded-[12px] border border-transparent bg-transparent p-2 text-left transition-colors hover:bg-[var(--kyn-control-bg)]"
              >
                <div className="flex w-full items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--kyn-text)]">
                    {ev.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--kyn-muted)]">
                    {ev.time}
                  </span>
                </div>
                <span className="text-xs text-[var(--kyn-muted)]">
                  {ev.summary}
                </span>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 pt-2 text-xs leading-relaxed text-[var(--kyn-text)]/85">
                        {ev.details}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
