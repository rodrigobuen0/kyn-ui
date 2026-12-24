"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface TreemapItem {
  id: string;
  label: string;
  value: number;
  color: string;
}

export interface TreemapProps {
  title?: string;
  items?: TreemapItem[];
  unit?: string;
  sound?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: TreemapItem[] = [
  { id: "t1", label: "Compute", value: 44, color: "#8b7cff" },
  { id: "t2", label: "Storage", value: 26, color: "#3ecf8e" },
  { id: "t3", label: "Bandwidth", value: 18, color: "#5fb4ff" },
  { id: "t4", label: "AI Tokens", value: 12, color: "#f5c542" },
];

export function Treemap({
  title = "Resource allocation",
  items = DEFAULT_ITEMS,
  unit = "%",
  sound = false,
  className = "",
}: TreemapProps) {
  const reducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const sorted = React.useMemo(
    () => [...items].sort((a, b) => b.value - a.value),
    [items]
  );
  const total = Math.max(
    sorted.reduce((s, item) => s + Math.max(0, item.value), 0),
    1
  );

  const primary = sorted[0];
  const rest = sorted.slice(1);
  const primaryPct = primary ? (primary.value / total) * 100 : 0;

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="m-0 text-sm font-medium text-[var(--kyn-text)]">
          {title}
        </h3>
        <span className="font-mono text-xs text-[var(--kyn-muted)]">
          {hoveredId
            ? (() => {
                const it = sorted.find((x) => x.id === hoveredId);
                return it ? `${it.label}: ${it.value}${unit}` : "";
              })()
            : `${total}${unit}`}
        </span>
      </div>

      <div className="flex h-36 w-full gap-1.5 overflow-hidden rounded-[12px]">
        {primary ? (
          <motion.div
            initial={reducedMotion ? false : { scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onMouseEnter={() => {
              setHoveredId(primary.id);
              playTone(460, sound);
            }}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              width: `${Math.max(28, Math.min(65, primaryPct))}%`,
              backgroundColor: primary.color,
            }}
            className={`flex flex-col justify-between rounded-[10px] p-3 text-[#0a0a0a] transition-opacity ${
              hoveredId && hoveredId !== primary.id ? "opacity-65" : "opacity-100"
            }`}
          >
            <span className="text-xs font-semibold">{primary.label}</span>
            <span className="font-mono text-sm font-bold">
              {primary.value}
              {unit}
            </span>
          </motion.div>
        ) : null}

        {rest.length > 0 ? (
          <div className="flex flex-1 flex-col gap-1.5">
            {rest.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 24,
                  delay: (idx + 1) * 0.05,
                }}
                onMouseEnter={() => {
                  setHoveredId(item.id);
                  playTone(500 + idx * 45, sound);
                }}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  flexGrow: Math.max(1, item.value),
                  backgroundColor: item.color,
                }}
                className={`flex items-center justify-between rounded-[10px] px-3 py-1.5 text-[#0a0a0a] transition-opacity ${
                  hoveredId && hoveredId !== item.id
                    ? "opacity-65"
                    : "opacity-100"
                }`}
              >
                <span className="truncate text-xs font-semibold">
                  {item.label}
                </span>
                <span className="font-mono text-xs font-bold">
                  {item.value}
                  {unit}
                </span>
              </motion.div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
