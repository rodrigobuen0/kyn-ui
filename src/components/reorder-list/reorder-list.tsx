"use client";

import * as React from "react";
import { Reorder, useReducedMotion } from "motion/react";

export interface ReorderListItem {
  id: string;
  label: string;
  meta?: string;
}

export interface ReorderListProps {
  /** Initial or controlled items */
  items: ReorderListItem[];
  /** Card title */
  title?: string;
  /** Callback when order changes */
  onReorder?: (items: ReorderListItem[]) => void;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playMoveTone(enabled: boolean) {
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
    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.045);
  } catch {
    // Ignore audio errors
  }
}

export function ReorderList({
  items: initialItems,
  title = "Priority queue",
  onReorder,
  sound = false,
  className = "",
}: ReorderListProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [items, setItems] = React.useState(initialItems);

  React.useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  const updateOrder = (next: ReorderListItem[]) => {
    setItems(next);
    onReorder?.(next);
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    playMoveTone(sound);
    updateOrder(copy);
  };

  return (
    <div
      className={`w-full max-w-[380px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {title && (
        <h3 className="m-0 mb-3 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
      )}

      <Reorder.Group
        axis="y"
        values={items}
        onReorder={updateOrder}
        className="m-0 flex list-none flex-col gap-2 p-0"
      >
        {items.map((item, i) => (
          <Reorder.Item
            key={item.id}
            value={item}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 400, damping: 28 }
            }
            className="flex cursor-grab items-center justify-between gap-2 rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-3.5 py-2.5 active:cursor-grabbing"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                aria-hidden="true"
                className="text-xs text-[var(--kyn-muted)] select-none"
              >
                ⋮⋮
              </span>
              <span className="truncate text-sm font-medium text-[var(--kyn-text)]">
                {item.label}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {item.meta && (
                <span className="mr-1 font-mono text-[11px] text-[var(--kyn-muted)]">
                  {item.meta}
                </span>
              )}
              <button
                type="button"
                disabled={i === 0}
                onClick={() => moveItem(i, -1)}
                aria-label={`Move ${item.label} up`}
                className="grid h-6 w-6 cursor-pointer place-items-center rounded-[6px] border-0 bg-transparent text-xs text-[var(--kyn-muted)] hover:bg-[var(--kyn-border)] hover:text-[var(--kyn-text)] disabled:cursor-not-allowed disabled:opacity-30"
              >
                ↑
              </button>
              <button
                type="button"
                disabled={i === items.length - 1}
                onClick={() => moveItem(i, 1)}
                aria-label={`Move ${item.label} down`}
                className="grid h-6 w-6 cursor-pointer place-items-center rounded-[6px] border-0 bg-transparent text-xs text-[var(--kyn-muted)] hover:bg-[var(--kyn-border)] hover:text-[var(--kyn-text)] disabled:cursor-not-allowed disabled:opacity-30"
              >
                ↓
              </button>
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
}
