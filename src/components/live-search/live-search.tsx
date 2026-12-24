"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface LiveSearchItem {
  id: string;
  title: string;
  category?: string;
}

export interface LiveSearchProps {
  items?: LiveSearchItem[];
  placeholder?: string;
  shortcutKey?: string;
  onSelect?: (item: LiveSearchItem) => void;
  sound?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: LiveSearchItem[] = [
  { id: "ring", title: "Ring Chart", category: "Charts" },
  { id: "area", title: "Area Chart", category: "Charts" },
  { id: "slider", title: "Elastic Slider", category: "Controls" },
  { id: "sidebar", title: "Sidebar Nav", category: "Navigation" },
  { id: "modal", title: "Spring Modal", category: "Overlay" },
];

export function LiveSearch({
  items = DEFAULT_ITEMS,
  placeholder = "Quick search...",
  shortcutKey = "/",
  onSelect,
  sound = false,
  className = "",
}: LiveSearchProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [activeIdx, setActiveIdx] = React.useState(0);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        (it.category ?? "").toLowerCase().includes(q)
    );
  }, [items, query]);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (!isEditable && e.key === shortcutKey) {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [shortcutKey]);

  const choose = (item: LiveSearchItem) => {
    setQuery(item.title);
    setOpen(false);
    playTone(540, sound);
    onSelect?.(item);
  };

  return (
    <div
      ref={rootRef}
      className={`relative w-full max-w-[320px] ${className}`}
    >
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--kyn-muted)]" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIdx((i) => Math.min(results.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIdx((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter" && results[activeIdx]) {
              e.preventDefault();
              choose(results[activeIdx]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className="h-10 w-full rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] pl-9 pr-9 text-xs text-[var(--kyn-text)] placeholder:text-[var(--kyn-muted)] transition-colors focus:border-[var(--kyn-border-strong)] focus:outline-none"
        />
        {shortcutKey ? (
          <kbd className="pointer-events-none absolute right-2.5 rounded border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--kyn-muted)]">
            {shortcutKey}
          </kbd>
        ) : null}
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -4, scale: 0.97 }
            }
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="absolute left-0 top-full z-40 mt-1.5 w-full rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-1.5 shadow-[var(--kyn-shadow-card)]"
          >
            {results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => choose(item)}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--kyn-radius-sm)] border-0 px-3 py-2 text-left text-xs transition-colors ${
                  idx === activeIdx
                    ? "bg-[var(--kyn-surface)] text-[var(--kyn-text)]"
                    : "bg-transparent text-[var(--kyn-text)]"
                }`}
              >
                <span className="font-medium">{item.title}</span>
                {item.category ? (
                  <span className="text-[10px] text-[var(--kyn-muted)]">
                    {item.category}
                  </span>
                ) : null}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
