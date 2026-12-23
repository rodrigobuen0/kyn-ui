import * as React from "react";

export interface DividerProps {
  label?: string;
  className?: string;
}

export function Divider({ label, className = "" }: DividerProps) {
  if (!label) {
    return (
      <div
        role="separator"
        className={`h-px w-full bg-[var(--kyn-border)] ${className}`}
      />
    );
  }

  return (
    <div
      role="separator"
      className={`flex w-full items-center gap-3 ${className}`}
    >
      <span className="h-px flex-1 bg-[var(--kyn-border)]" />
      <span className="text-xs font-medium text-[var(--kyn-muted)]">
        {label}
      </span>
      <span className="h-px flex-1 bg-[var(--kyn-border)]" />
    </div>
  );
}
