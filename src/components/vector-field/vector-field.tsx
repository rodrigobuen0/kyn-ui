"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";

export interface VectorFieldProps {
  /** Accent color for active dashes near the cursor. Defaults to "#8b7cff". */
  color?: string;
  /** Grid spacing in CSS pixels. Defaults to 44. */
  spacing?: number;
  /** Interaction radius in CSS pixels. Defaults to 220. */
  radius?: number;
  /** Color theme mode. Defaults to "auto" (watches html.light class). */
  theme?: "auto" | "dark" | "light";
  className?: string;
  children?: React.ReactNode;
}

export function VectorField({
  color = "#8b7cff",
  spacing = 44,
  radius = 220,
  theme = "auto",
  className = "",
  children,
}: VectorFieldProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const [detectedLight, setDetectedLight] = React.useState(false);

  React.useEffect(() => {
    if (theme !== "auto") {
      setDetectedLight(theme === "light");
      return;
    }
    const sync = () => {
      setDetectedLight(document.documentElement.classList.contains("light"));
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [theme]);

  const isLight = theme === "light" || (theme === "auto" && detectedLight);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    if (!reducedMotion) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
    }

    let rafId = 0;
    let inView = true;
    let tabVisible = document.visibilityState !== "hidden";
    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      if (pointer.active) {
        if (pointer.x < -1000) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        } else {
          pointer.x += (pointer.tx - pointer.x) * 0.14;
          pointer.y += (pointer.ty - pointer.y) * 0.14;
        }
      }

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;
      const radiusSq = radius * radius;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;

          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const distSq = dx * dx + dy * dy;

          let influence = 0;
          let angle = Math.sin(x * 0.012 + y * 0.012 + t * 0.7) * 0.45;

          if (pointer.active && !reducedMotion && distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            influence = 1 - dist / radius;
            influence = influence * influence * (3 - 2 * influence);
            const targetAngle = Math.atan2(dy, dx);
            angle = angle * (1 - influence) + targetAngle * influence;
          }

          const len = 3.5 + influence * 6.5;
          const baseAlpha = isLight ? 0.09 : 0.08;
          const alpha = baseAlpha + influence * (isLight ? 0.38 : 0.48);

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.strokeStyle =
            influence > 0.12
              ? color
              : isLight
                ? "rgba(15, 23, 42, 1)"
                : "rgba(250, 250, 250, 1)";
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1.25;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-len * 0.5, 0);
          ctx.lineTo(len * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    const tick = (now: number) => {
      if (!inView || !tabVisible || reducedMotion) return;
      draw(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        draw(start);
        return;
      }
      if (!rafId && inView && tabVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(start);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && tabVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const onVisibility = () => {
      tabVisible = document.visibilityState !== "hidden";
      if (isInViewAndVisible()) startLoop();
      else stopLoop();
    };
    const isInViewAndVisible = () => inView && tabVisible;

    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (!reducedMotion) {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerleave", onLeave);
      }
    };
  }, [color, spacing, radius, isLight, reducedMotion]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block h-full w-full"
      />
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}
