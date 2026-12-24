"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronsUpDown } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface ComboboxOption {
  value: string;
  label: string;
  hint?: string;
}

export interface ComboboxProps {
  options?: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  emptyText?: string;
  sound?: boolean;
  className?: string;
}

const DEFAULT_OPTIONS: ComboboxOption[] = [
  { value: "react", label: "React 19", hint: "UI" },
  { value: "next", label: "Next.js 15", hint: "App Router" },
  { value: "motion", label: "Motion", hint: "Springs" },
  { value: "ts", label: "TypeScript", hint: "Strict" },
  { value: "vite", label: "Vite", hint: "SPA" },
];

export function Combobox({
  options = DEFAULT_OPTIONS,
  value,
  defaultValue = "motion",
  onValueChange,
  label,
  placeholder = "Search framework...",
  emptyText = "No matches found.",
  sound = false,
  className = "",
}: ComboboxProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inputId = React.useId();

  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const selectedValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((o) => o.value === selectedValue);

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q)
    );
  }, [options, query]);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const selectOption = (opt: ComboboxOption) => {
    if (value === undefined) setInternalValue(opt.value);
    onValueChange?.(opt.value);
    setOpen(false);
    setQuery("");
    playTone(540, sound);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      else setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && open && filtered[activeIdx]) {
      e.preventDefault();
      selectOption(filtered[activeIdx]);
    } else if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  };

  return (
    <div
      ref={rootRef}
      className={`relative flex w-full max-w-[280px] flex-col gap-1.5 ${className}`}
    >
      {label ? (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-[var(--kyn-text)]"
        >
          {label}
        </label>
      ) : null}

      <div className="relative flex items-center">
        <input
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          value={open ? query : selectedOption?.label ?? ""}
          placeholder={selectedOption?.label ?? placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="h-11 w-full rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] pl-3.5 pr-9 text-sm text-[var(--kyn-text)] placeholder:text-[var(--kyn-muted)] transition-colors focus:border-[var(--kyn-border-strong)] focus:outline-none"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label="Toggle options"
          onClick={() => {
            const next = !open;
            setOpen(next);
            if (!next) setQuery("");
            playTone(next ? 460 : 360, sound);
          }}
          className="absolute right-2.5 flex h-6 w-6 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[var(--kyn-muted)]"
        >
          <ChevronsUpDown className="h-4 w-4" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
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
            className="absolute left-0 top-full z-40 mt-1.5 max-h-56 w-full overflow-y-auto rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-1.5 shadow-[var(--kyn-shadow-card)]"
          >
            {filtered.length === 0 ? (
              <p className="m-0 px-3 py-2 text-xs text-[var(--kyn-muted)]">
                {emptyText}
              </p>
            ) : (
              filtered.map((opt, idx) => {
                const isSelected = opt.value === selectedValue;
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => selectOption(opt)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--kyn-radius-sm)] border-0 px-3 py-2 text-left text-xs transition-colors ${
                      isActive
                        ? "bg-[var(--kyn-surface)] text-[var(--kyn-text)]"
                        : "bg-transparent text-[var(--kyn-text)]"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium">
                      <Check
                        className={`h-3.5 w-3.5 text-[#3ecf8e] transition-opacity ${
                          isSelected ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <span>{opt.label}</span>
                    </span>
                    {opt.hint ? (
                      <span className="text-[11px] text-[var(--kyn-muted)]">
                        {opt.hint}
                      </span>
                    ) : null}
                  </button>
                );
              })
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
