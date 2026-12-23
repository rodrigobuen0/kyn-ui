"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface SpringTabItem {
  /** Unique tab identifier */
  id: string;
  /** Tab label */
  label: string;
  /** Optional tab panel content */
  content?: React.ReactNode;
}

export interface SpringTabsProps {
  /** List of tabs */
  tabs: SpringTabItem[];
  /** Controlled active tab id */
  value?: string;
  /** Default active tab id */
  defaultValue?: string;
  /** Callback when active tab changes */
  onValueChange?: (id: string) => void;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playTabTone(enabled: boolean) {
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
    osc.frequency.value = 540;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  } catch {
    // Ignore audio errors
  }
}

export function SpringTabs({
  tabs,
  value: controlledValue,
  defaultValue,
  onValueChange,
  sound = false,
  className = "",
}: SpringTabsProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const layoutGroupId = React.useId();
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? tabs[0]?.id ?? ""
  );
  const activeId = controlledValue ?? internalValue;
  const listRef = React.useRef<HTMLDivElement>(null);

  const selectTab = (id: string) => {
    if (id === activeId) return;
    if (controlledValue === undefined) setInternalValue(id);
    playTabTone(sound);
    onValueChange?.(id);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextTab = tabs[nextIdx];
      if (nextTab) {
        selectTab(nextTab.id);
        const btn = listRef.current?.querySelector<HTMLButtonElement>(
          `[data-tab-index="${nextIdx}"]`
        );
        btn?.focus();
      }
    }
  };

  const activeTab = tabs.find((t) => t.id === activeId);

  return (
    <div className={`flex w-full max-w-[400px] flex-col gap-3 ${className}`}>
      <div
        ref={listRef}
        role="tablist"
        className="relative flex w-full rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] p-1"
      >
        {tabs.map((tab, i) => {
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-tab-index={i}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`relative z-10 flex-1 cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 bg-transparent px-3 py-2 text-xs font-medium transition-colors ${
                isSelected
                  ? "text-[var(--kyn-accent-fg)]"
                  : "text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={`tab-pill-${layoutGroupId}`}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 28 }
                  }
                  className="absolute inset-0 -z-10 rounded-[var(--kyn-radius-pill)] bg-[var(--kyn-accent)]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab?.content && (
        <div
          role="tabpanel"
          className="rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-4 text-sm text-[var(--kyn-muted)] shadow-[var(--kyn-shadow-card)]"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
