"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface SharedTooltipItem {
  id: string;
  label: string;
  tooltip: string;
}

export interface SharedTooltipGroupProps {
  /** Items sharing the sliding tooltip */
  items: SharedTooltipItem[];
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;
let lastToneAt = 0;

function playTipTone(enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  const now = Date.now();
  if (now - lastToneAt < 50) return;
  lastToneAt = now;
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
    osc.frequency.value = 580;
    gain.gain.setValueAtTime(0.02, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.04);
  } catch {
    // Ignore audio errors
  }
}

export function SharedTooltipGroup({
  items,
  sound = false,
  className = "",
}: SharedTooltipGroupProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState<{
    id: string;
    text: string;
    x: number;
  } | null>(null);

  const activate = (
    el: HTMLElement,
    item: SharedTooltipItem
  ) => {
    const containerRect = containerRef.current?.getBoundingClientRect();
    const itemRect = el.getBoundingClientRect();
    if (!containerRect) return;
    setActive({
      id: item.id,
      text: item.tooltip,
      x: itemRect.left - containerRect.left + itemRect.width / 2,
    });
    playTipTone(sound);
  };

  return (
    <div
      ref={containerRef}
      onPointerLeave={() => setActive(null)}
      className={`relative inline-flex flex-wrap items-center gap-2 rounded-[18px] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-2 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <AnimatePresence>
        {active && (
          <motion.div
            role="tooltip"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 4, x: active.x }
            }
            animate={{ opacity: 1, y: 0, x: active.x }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            style={{ left: 0 }}
            className="pointer-events-none absolute -top-11 z-20 -translate-x-1/2 whitespace-nowrap rounded-[10px] border border-[var(--kyn-border-strong)] bg-[var(--kyn-accent)] px-3 py-1.5 text-xs font-medium text-[var(--kyn-accent-fg)] shadow-lg"
          >
            {active.text}
          </motion.div>
        )}
      </AnimatePresence>

      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onPointerEnter={(e) => activate(e.currentTarget, item)}
          onFocus={(e) => activate(e.currentTarget, item)}
          onBlur={() => setActive(null)}
          className="cursor-pointer rounded-[12px] border-0 bg-[var(--kyn-control-bg)] px-3.5 py-2 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:bg-[var(--kyn-border)]"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
