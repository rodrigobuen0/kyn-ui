"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  label?: string;
  placeholder?: string;
  maxTags?: number;
  allowDuplicates?: boolean;
  sound?: boolean;
  className?: string;
}

export function TagInput({
  value,
  defaultValue = ["react", "motion"],
  onChange,
  label,
  placeholder = "Add tag and press Enter...",
  maxTags,
  allowDuplicates = false,
  sound = false,
  className = "",
}: TagInputProps) {
  const reducedMotion = useReducedMotion();
  const inputId = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [internalTags, setInternalTags] = React.useState<string[]>(defaultValue);
  const [draft, setDraft] = React.useState("");
  const [shaking, setShaking] = React.useState(false);

  const tags = value !== undefined ? value : internalTags;

  const commitTags = (next: string[]) => {
    if (value === undefined) setInternalTags(next);
    onChange?.(next);
  };

  const triggerShake = () => {
    if (reducedMotion) return;
    setShaking(true);
    playTone(210, sound, 0.06);
    window.setTimeout(() => setShaking(false), 300);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (maxTags !== undefined && tags.length >= maxTags) {
      triggerShake();
      return;
    }
    if (!allowDuplicates && tags.includes(clean)) {
      triggerShake();
      return;
    }
    commitTags([...tags, clean]);
    setDraft("");
    playTone(540, sound);
  };

  const removeAt = (index: number) => {
    const next = tags.filter((_, i) => i !== index);
    commitTags(next);
    playTone(340, sound);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(draft);
      return;
    }
    if (e.key === "Backspace" && draft === "" && tags.length > 0) {
      e.preventDefault();
      removeAt(tags.length - 1);
    }
  };

  return (
    <div className={`flex w-full max-w-[380px] flex-col gap-1.5 ${className}`}>
      {label ? (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-[var(--kyn-text)]"
        >
          {label}
        </label>
      ) : null}

      <motion.div
        animate={shaking ? { x: [0, -6, 6, -4, 0] } : { x: 0 }}
        transition={{ duration: 0.28 }}
        onClick={() => inputRef.current?.focus()}
        className="flex min-h-[46px] flex-wrap items-center gap-1.5 rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-2.5 py-2 transition-colors focus-within:border-[var(--kyn-border-strong)]"
      >
        <AnimatePresence initial={false}>
          {tags.map((tag, idx) => (
            <motion.span
              key={`${tag}-${idx}`}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="inline-flex items-center gap-1 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2.5 py-1 text-xs font-medium text-[var(--kyn-text)]"
            >
              <span>{tag}</span>
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={(e) => {
                  e.stopPropagation();
                  removeAt(idx);
                }}
                className="inline-flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)]"
              >
                <X className="h-3 w-3" />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>

        <input
          ref={inputRef}
          id={inputId}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (draft.trim()) addTag(draft);
          }}
          placeholder={tags.length === 0 ? placeholder : ""}
          className="min-w-[110px] flex-1 border-0 bg-transparent px-1 py-0.5 text-sm text-[var(--kyn-text)] placeholder:text-[var(--kyn-muted)] focus:outline-none"
        />
      </motion.div>
    </div>
  );
}
