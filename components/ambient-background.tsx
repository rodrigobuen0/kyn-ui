"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useTheme } from "@/components/theme-provider";

const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function AmbientBackground() {
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const isLight = theme === "light";

  const mouseX = useMotionValue(720);
  const mouseY = useMotionValue(320);
  const glowX = useSpring(mouseX, { stiffness: 140, damping: 30 });
  const glowY = useSpring(mouseY, { stiffness: 140, damping: 30 });

  React.useEffect(() => {
    if (reducedMotion) return;
    mouseX.set(window.innerWidth * 0.65);
    mouseY.set(window.innerHeight * 0.35);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY, reducedMotion]);

  const darkCursorBg = useMotionTemplate`radial-gradient(620px circle at ${glowX}px ${glowY}px, rgba(139, 124, 255, 0.055), rgba(0, 0, 0, 0.22) 48%, transparent 78%)`;
  const lightCursorBg = useMotionTemplate`radial-gradient(620px circle at ${glowX}px ${glowY}px, rgba(139, 124, 255, 0.075), rgba(255, 255, 255, 0.5) 48%, transparent 78%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle full-screen base gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: isLight
            ? "linear-gradient(180deg, rgba(139, 124, 255, 0.065) 0%, rgba(247, 247, 248, 0) 48%, rgba(15, 23, 42, 0.045) 100%)"
            : "linear-gradient(180deg, rgba(139, 124, 255, 0.04) 0%, rgba(10, 10, 12, 0) 45%, rgba(0, 0, 0, 0.32) 100%)",
        }}
      />

      {/* Very subtle cursor-reactive layer */}
      <motion.div
        className="absolute inset-0"
        style={
          reducedMotion
            ? {
                background: isLight
                  ? "radial-gradient(620px circle at 65% 35%, rgba(139, 124, 255, 0.07), transparent 75%)"
                  : "radial-gradient(620px circle at 65% 35%, rgba(139, 124, 255, 0.05), transparent 75%)",
              }
            : { background: isLight ? lightCursorBg : darkCursorBg }
        }
      />

      {/* Fine film grain */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: NOISE_SVG,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
          opacity: isLight ? 0.035 : 0.045,
          mixBlendMode: isLight ? "multiply" : "overlay",
        }}
      />
    </div>
  );
}
