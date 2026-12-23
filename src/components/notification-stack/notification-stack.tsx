"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface NotificationItem {
  /** Optional unique identifier */
  id?: string;
  /** Short icon or badge text */
  icon?: React.ReactNode;
  /** Accent color for the icon badge */
  accentColor?: string;
  /** Notification title */
  title: string;
  /** Notification subtitle/message */
  description: string;
  /** Relative timestamp */
  time: string;
}

export interface NotificationStackProps {
  /** Up to 3 notifications to stack */
  items: NotificationItem[];
  /** Controlled expanded state */
  expanded?: boolean;
  /** Default expanded state when uncontrolled */
  defaultExpanded?: boolean;
  /** Callback when expanded state changes */
  onExpandedChange?: (expanded: boolean) => void;
  /** Enable subtle Web Audio feedback on toggle (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playStackTone(enabled: boolean) {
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
    osc.frequency.value = 500;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Ignore audio errors
  }
}

export function NotificationStack({
  items,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  sound = false,
  className = "",
}: NotificationStackProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded);
  const isExpanded = controlledExpanded ?? internalExpanded;

  const visibleItems = items.slice(0, 3);

  const toggle = () => {
    const next = !isExpanded;
    if (controlledExpanded === undefined) {
      setInternalExpanded(next);
    }
    playStackTone(sound);
    onExpandedChange?.(next);
  };

  return (
    <button
      type="button"
      aria-expanded={isExpanded}
      aria-label={
        isExpanded ? "Collapse notifications" : "Expand notifications"
      }
      onClick={toggle}
      className={`relative h-[270px] w-full max-w-[310px] cursor-pointer rounded-[20px] border-0 bg-transparent p-0 text-left ${className}`}
    >
      {visibleItems.map((item, i) => {
        const collapsedY = i * 10;
        const collapsedScale = 1 - i * 0.06;
        const expandedY = i === 0 ? -80 : i === 1 ? 0 : 80;
        const expandedRotate = i === 0 ? -2 : i === 2 ? 2 : 0;

        return (
          <motion.span
            key={item.id ?? `${item.title}-${i}`}
            initial={false}
            animate={{
              y: isExpanded ? expandedY : collapsedY,
              scale: isExpanded ? 1 : collapsedScale,
              rotate: isExpanded && !prefersReducedMotion ? expandedRotate : 0,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 22, mass: 0.7 }
            }
            style={{ zIndex: visibleItems.length - i }}
            className="absolute top-[96px] right-0 left-0 grid grid-cols-[40px_1fr_auto] items-center gap-x-3 rounded-[20px] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-3.5 shadow-[0_10px_25px_rgba(0,0,0,0.35)]"
          >
            <span
              aria-hidden="true"
              style={{
                backgroundColor: `color-mix(in srgb, ${
                  item.accentColor ?? "#8b7cff"
                } 22%, transparent)`,
                opacity: isExpanded || i === 0 ? 1 : 0,
              }}
              className="row-span-2 grid h-10 w-10 place-items-center rounded-[12px] text-sm font-semibold text-[var(--kyn-text)] transition-opacity duration-200"
            >
              {item.icon ?? "•"}
            </span>

            <b
              style={{ opacity: isExpanded || i === 0 ? 1 : 0 }}
              className="truncate text-sm font-semibold text-[var(--kyn-text)] transition-opacity duration-200"
            >
              {item.title}
            </b>

            <em
              style={{ opacity: isExpanded || i === 0 ? 1 : 0 }}
              className="text-[11px] not-italic text-[var(--kyn-muted)] transition-opacity duration-200"
            >
              {item.time}
            </em>

            <small
              style={{ opacity: isExpanded || i === 0 ? 1 : 0 }}
              className="col-start-2 truncate text-xs text-[var(--kyn-muted)] transition-opacity duration-200"
            >
              {item.description}
            </small>
          </motion.span>
        );
      })}
    </button>
  );
}
