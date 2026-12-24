"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { playTone } from "../_shared/sound";

export interface SortableColumn {
  key: string;
  label: string;
  numeric?: boolean;
}

export type SortableRow = Record<string, string | number> & { id: string };

export interface SortableTableProps {
  columns?: SortableColumn[];
  rows?: SortableRow[];
  defaultSortKey?: string;
  defaultSortDir?: "asc" | "desc";
  sound?: boolean;
  className?: string;
}

const DEFAULT_COLUMNS: SortableColumn[] = [
  { key: "name", label: "Component" },
  { key: "size", label: "Size (kB)", numeric: true },
  { key: "fps", label: "Target FPS", numeric: true },
];

const DEFAULT_ROWS: SortableRow[] = [
  { id: "r1", name: "RingChart", size: 11.8, fps: 60 },
  { id: "r2", name: "ElasticSlider", size: 9.2, fps: 60 },
  { id: "r3", name: "HoldButton", size: 4.8, fps: 60 },
  { id: "r4", name: "VectorField", size: 5.4, fps: 60 },
];

export function SortableTable({
  columns = DEFAULT_COLUMNS,
  rows = DEFAULT_ROWS,
  defaultSortKey = "size",
  defaultSortDir = "desc",
  sound = false,
  className = "",
}: SortableTableProps) {
  const reducedMotion = useReducedMotion();
  const [sortKey, setSortKey] = React.useState(defaultSortKey);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">(defaultSortDir);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    playTone(460, sound);
  };

  const sortedRows = React.useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return copy;
  }, [rows, sortKey, sortDir]);

  return (
    <div
      className={`w-full max-w-[440px] overflow-hidden rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-[var(--kyn-border)] bg-[var(--kyn-surface)]">
            {columns.map((col) => {
              const active = sortKey === col.key;
              return (
                <th key={col.key} className="p-0">
                  <button
                    type="button"
                    onClick={() => toggleSort(col.key)}
                    className={`flex w-full cursor-pointer items-center gap-1.5 border-0 bg-transparent px-4 py-2.5 text-xs font-medium transition-colors hover:text-[var(--kyn-text)] ${
                      col.numeric ? "justify-end" : "justify-start"
                    } ${
                      active
                        ? "text-[var(--kyn-text)]"
                        : "text-[var(--kyn-muted)]"
                    }`}
                  >
                    <span>{col.label}</span>
                    {active ? (
                      sortDir === "asc" ? (
                        <ArrowUp className="h-3 w-3 text-[#8b7cff]" />
                      ) : (
                        <ArrowDown className="h-3 w-3 text-[#8b7cff]" />
                      )
                    ) : (
                      <ArrowUpDown className="h-3 w-3 opacity-45" />
                    )}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row) => (
            <motion.tr
              key={row.id}
              layout={!reducedMotion}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="border-b border-[var(--kyn-border)] last:border-b-0"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-2.5 ${
                    col.numeric
                      ? "text-right font-mono tabular-nums text-[var(--kyn-muted)]"
                      : "font-medium text-[var(--kyn-text)]"
                  }`}
                >
                  {row[col.key]}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
