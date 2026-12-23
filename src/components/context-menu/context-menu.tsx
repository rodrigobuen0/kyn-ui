"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export interface ContextMenuItem {
  id: string;
  label: string;
  danger?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  /** Menu items */
  items: ContextMenuItem[];
  /** Target area label */
  prompt?: string;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playMenuTone(freq: number, enabled: boolean) {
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
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.055);
  } catch {
    // Ignore audio errors
  }
}

export function ContextMenu({
  items,
  prompt = "Right-click or long-press here",
  sound = false,
  className = "",
}: ContextMenuProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [menuPos, setMenuPos] = React.useState<{ x: number; y: number } | null>(
    null
  );
  const [lastAction, setLastAction] = React.useState<string | null>(null);
  const areaRef = React.useRef<HTMLDivElement>(null);
  const longPressRef = React.useRef<number | null>(null);

  const openAt = (clientX: number, clientY: number) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMenuPos({
      x: Math.min(rect.width - 170, Math.max(8, clientX - rect.left)),
      y: Math.min(rect.height - 120, Math.max(8, clientY - rect.top)),
    });
    playMenuTone(560, sound);
  };

  React.useEffect(() => {
    if (!menuPos) return;
    const close = () => setMenuPos(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuPos]);

  return (
    <div
      ref={areaRef}
      tabIndex={0}
      onContextMenu={(e) => {
        e.preventDefault();
        openAt(e.clientX, e.clientY);
      }}
      onPointerDown={(e) => {
        if (e.button === 0) {
          const { clientX, clientY } = e;
          if (longPressRef.current !== null) {
            window.clearTimeout(longPressRef.current);
          }
          longPressRef.current = window.setTimeout(() => {
            longPressRef.current = null;
            openAt(clientX, clientY);
          }, 450);
        }
      }}
      onPointerUp={() => {
        if (longPressRef.current !== null) {
          window.clearTimeout(longPressRef.current);
          longPressRef.current = null;
        }
      }}
      onPointerLeave={() => {
        if (longPressRef.current !== null) {
          window.clearTimeout(longPressRef.current);
          longPressRef.current = null;
        }
      }}
      onPointerCancel={() => {
        if (longPressRef.current !== null) {
          window.clearTimeout(longPressRef.current);
          longPressRef.current = null;
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
          e.preventDefault();
          const rect = areaRef.current?.getBoundingClientRect();
          if (rect) openAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }
      }}
      className={`relative flex min-h-[180px] w-full max-w-[380px] flex-col items-center justify-center gap-1 rounded-[var(--kyn-radius-lg)] border border-dashed border-[var(--kyn-border-strong)] bg-[var(--kyn-card)] p-6 text-center select-none ${className}`}
    >
      <span className="text-sm font-medium text-[var(--kyn-text)]">
        {prompt}
      </span>
      {lastAction && (
        <span className="text-xs text-[var(--kyn-muted)]">
          Selected: {lastAction}
        </span>
      )}

      <AnimatePresence>
        {menuPos && (
          <motion.div
            role="menu"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.92, y: -4 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ left: menuPos.x, top: menuPos.y }}
            className="absolute z-30 min-w-[160px] rounded-[14px] border border-[var(--kyn-border-strong)] bg-[var(--kyn-card-elevated)] p-1.5 shadow-2xl"
          >
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  setLastAction(item.label);
                  playMenuTone(660, sound);
                  item.onSelect?.();
                  setMenuPos(null);
                }}
                className={`flex w-full cursor-pointer items-center rounded-[10px] border-0 bg-transparent px-3 py-2 text-left text-xs font-medium transition-colors hover:bg-[var(--kyn-control-bg)] ${
                  item.danger ? "text-[#e5484d]" : "text-[var(--kyn-text)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
