"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { playTone } from "../_shared/sound";

export type AlertBannerVariant = "info" | "success" | "warning" | "danger";

export interface AlertBannerProps {
  title?: string;
  description?: string;
  variant?: AlertBannerVariant;
  dismissible?: boolean;
  onDismiss?: () => void;
  sound?: boolean;
  className?: string;
}

const VARIANT_STYLES: Record<
  AlertBannerVariant,
  { border: string; iconColor: string; Icon: typeof Info }
> = {
  info: {
    border: "border-[#5fb4ff]/30",
    iconColor: "text-[#5fb4ff]",
    Icon: Info,
  },
  success: {
    border: "border-[#3ecf8e]/30",
    iconColor: "text-[#3ecf8e]",
    Icon: CheckCircle2,
  },
  warning: {
    border: "border-[#f5c542]/30",
    iconColor: "text-[#f5c542]",
    Icon: AlertCircle,
  },
  danger: {
    border: "border-rose-400/35",
    iconColor: "text-rose-400",
    Icon: AlertCircle,
  },
};

export function AlertBanner({
  title = "Deployment ready",
  description = "Your latest build passed all checks and is live.",
  variant = "info",
  dismissible = true,
  onDismiss,
  sound = false,
  className = "",
}: AlertBannerProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = React.useState(true);
  const { border, iconColor, Icon } = VARIANT_STYLES[variant];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          initial={reducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 360, damping: 26 }}
          className={`flex w-full max-w-[420px] items-start gap-3 rounded-[var(--kyn-radius-md)] border bg-[var(--kyn-card)] px-4 py-3 shadow-[var(--kyn-shadow-card)] ${border} ${className}`}
        >
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
          <div className="min-w-0 flex-1">
            <p className="m-0 text-xs font-semibold text-[var(--kyn-text)]">
              {title}
            </p>
            {description ? (
              <p className="m-0 mt-0.5 text-xs leading-relaxed text-[var(--kyn-muted)]">
                {description}
              </p>
            ) : null}
          </div>
          {dismissible ? (
            <button
              type="button"
              aria-label="Dismiss alert"
              onClick={() => {
                setVisible(false);
                playTone(360, sound);
                onDismiss?.();
              }}
              className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
