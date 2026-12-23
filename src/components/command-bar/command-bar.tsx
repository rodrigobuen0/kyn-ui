"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface CommandItem {
  /** Unique identifier */
  id: string;
  /** Command label */
  label: string;
  /** Optional category or shortcut hint */
  hint?: string;
  /** Callback when executed */
  onSelect?: () => void;
}

export interface CommandBarProps {
  /** Available commands */
  items: CommandItem[];
  /** Search placeholder */
  placeholder?: string;
  /** Empty state text */
  emptyText?: string;
  /** Trigger button label */
  triggerLabel?: string;
  /** Prefix shown before the last selected command */
  selectedLabel?: string;
  /** Enable Ctrl+K / Cmd+K global shortcut */
  shortcut?: boolean;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playCmdTone(freq: number, enabled: boolean) {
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

export function CommandBar({
  items,
  placeholder = "Type a command or search...",
  emptyText = "No matching commands.",
  triggerLabel = "Open command bar",
  selectedLabel = "Selected:",
  shortcut = true,
  sound = false,
  className = "",
}: CommandBarProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [lastExecuted, setLastExecuted] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q)
    );
  }, [items, query]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!shortcut) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          playCmdTone(next ? 620 : 420, sound);
          return next;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcut, sound]);

  React.useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery("");
    }
  }, [open]);

  const execute = (item: CommandItem) => {
    playCmdTone(740, sound);
    setLastExecuted(item.label);
    item.onSelect?.();
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((i) => (i + 1) % filtered.length);
        playCmdTone(460, sound);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
        playCmdTone(460, sound);
      }
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      execute(filtered[activeIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          playCmdTone(620, sound);
        }}
        className="inline-flex cursor-pointer items-center gap-3 rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-4 py-2.5 text-sm text-[var(--kyn-text)] shadow-[var(--kyn-shadow-card)] transition-colors hover:border-[var(--kyn-border-strong)]"
      >
        <span>{triggerLabel}</span>
        {shortcut && (
          <kbd className="rounded-[6px] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--kyn-muted)]">
            Ctrl+K
          </kbd>
        )}
      </button>

      {lastExecuted && (
        <span className="text-xs text-[var(--kyn-muted)]">
          {selectedLabel}{" "}
          <strong className="text-[var(--kyn-text)]">{lastExecuted}</strong>
        </span>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-24 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={triggerLabel}
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: -12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: -8 }
              }
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[460px] overflow-hidden rounded-[20px] border border-[var(--kyn-border-strong)] bg-[var(--kyn-card)] shadow-2xl"
            >
              <div className="border-b border-[var(--kyn-border)] px-4 py-3">
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={placeholder}
                  className="w-full border-0 bg-transparent text-sm text-[var(--kyn-text)] placeholder:text-[var(--kyn-muted)] outline-none"
                />
              </div>

              <div className="max-h-[260px] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="m-0 px-3 py-6 text-center text-xs text-[var(--kyn-muted)]">
                    {emptyText}
                  </p>
                ) : (
                  filtered.map((item, i) => {
                    const active = i === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onPointerEnter={() => setActiveIndex(i)}
                        onClick={() => execute(item)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] border-0 px-3.5 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                            : "bg-transparent text-[var(--kyn-text)]"
                        }`}
                      >
                        <span className="font-medium">{item.label}</span>
                        {item.hint && (
                          <span
                            className={`font-mono text-xs ${
                              active
                                ? "text-[var(--kyn-accent-fg)]/75"
                                : "text-[var(--kyn-muted)]"
                            }`}
                          >
                            {item.hint}
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
