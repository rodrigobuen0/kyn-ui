"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface AvatarProps {
  src?: string;
  alt?: string;
  fallback: string;
  size?: "sm" | "md" | "lg";
  status?: "online" | "busy" | "offline";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
};

const STATUS_COLOR = {
  online: "bg-[#3ecf8e]",
  busy: "bg-[#e5484d]",
  offline: "bg-[var(--kyn-muted)]",
};

export function Avatar({
  src,
  alt = "",
  fallback,
  size = "md",
  status,
  className = "",
}: AvatarProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [imgFailed, setImgFailed] = React.useState(false);

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--kyn-border-strong)] bg-[var(--kyn-control-bg)] font-semibold text-[var(--kyn-text)] select-none ${SIZE_MAP[size]} ${className}`}
    >
      {src && !imgFailed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgFailed(true)}
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <span>{fallback.slice(0, 2).toUpperCase()}</span>
      )}
      {status && (
        <span
          aria-label={`Status: ${status}`}
          className={`absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-[var(--kyn-card)] ${STATUS_COLOR[status]}`}
        />
      )}
    </motion.div>
  );
}
