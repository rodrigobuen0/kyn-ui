"use client";

import * as React from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

export interface NumberTickerProps {
  value?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  locale?: string;
  className?: string;
}

export function NumberTicker({
  value = 1280,
  prefix = "",
  suffix = "",
  decimals = 0,
  locale = "en-US",
  className = "",
}: NumberTickerProps) {
  const reducedMotion = useReducedMotion();
  const motionVal = useMotionValue(reducedMotion ? value : 0);
  const springVal = useSpring(motionVal, { stiffness: 90, damping: 20 });

  const formatter = React.useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
    [locale, decimals]
  );

  const [display, setDisplay] = React.useState(() => formatter.format(value));

  React.useEffect(() => {
    if (reducedMotion) {
      motionVal.jump(value);
      setDisplay(formatter.format(value));
      return;
    }
    motionVal.set(value);
  }, [value, reducedMotion, motionVal, formatter]);

  React.useEffect(() => {
    if (reducedMotion) return;
    const unsubscribe = springVal.on("change", (latest) => {
      setDisplay(formatter.format(latest));
    });
    return () => unsubscribe();
  }, [springVal, formatter, reducedMotion]);

  return (
    <span
      className={`inline-flex items-baseline font-mono tabular-nums tracking-tight text-[var(--kyn-text)] ${className}`}
    >
      {prefix ? <span>{prefix}</span> : null}
      <span>{display}</span>
      {suffix ? <span>{suffix}</span> : null}
    </span>
  );
}
