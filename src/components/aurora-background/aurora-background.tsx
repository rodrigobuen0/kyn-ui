"use client";

import * as React from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

export interface AuroraBackgroundProps {
  /** Three accent colors for the aurora bands [primary, secondary, highlight]. */
  colors?: [string, string, string];
  /** Color theme mode. Defaults to "auto" (watches html.light class). */
  theme?: "auto" | "dark" | "light";
  /** Animation speed multiplier. Defaults to 1. */
  speed?: number;
  /** Static per-pixel film-grain intensity (0 to 0.2). Defaults to 0.09. */
  grain?: number;
  /** Whether the cursor adds a small soft spring-delayed glow without moving the waves. Defaults to true. */
  interactive?: boolean;
  /** Darkens/softens the area behind the left-side title to preserve text contrast. Defaults to true. */
  titleVignette?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uLight;
uniform float uGrain;
uniform float uTitleVignette;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

vec2 ribbonField(vec2 p, float phase, float t) {
  float n = fbm(vec2(p.x * 1.35 + phase, p.y * 0.85 - t * 0.10));
  float wave = sin(p.x * 2.15 + t * 0.30 + phase * 1.7 + n * 2.0) * 0.14
             + sin(p.x * 1.02 - t * 0.18 + phase) * 0.085
             + (n - 0.5) * 0.16;

  float slope = (p.x - 0.5) * 0.32;
  float y = p.y - (0.50 + slope + wave);

  // Narrower bands so ~70% remains deep base; soft body + brighter fold
  float body = exp(-y * y * 16.0);
  float fold = exp(-abs(y) * 11.0) * smoothstep(-0.18, 0.04, y);
  float swell = 0.50 + 0.50 * sin(p.x * 2.2 + t * 0.22 + phase * 2.3);
  return vec2(body * swell, fold * swell);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect * 0.62 + 0.5, uv.y);

  float t = uTime;

  vec2 r1 = ribbonField(p + vec2(0.0, 0.14), 0.4, t);
  vec2 r2 = ribbonField(p + vec2(0.10, -0.04), 2.1, t * 0.88);
  vec2 r3 = ribbonField(p + vec2(-0.08, -0.20), 3.9, t * 1.06);

  // Concentrate bands behind right-side components, keep left title area dark
  float areaMask = 1.0;
  if (uTitleVignette > 0.5) {
    float rightFocus = smoothstep(0.12, 0.72, uv.x);
    areaMask = mix(0.18, 1.0, rightFocus);
  }

  // Smooth vertical fade at bottom so hero dissolves into page background
  float bottomFade = smoothstep(0.0, 0.28, uv.y);
  float topFade = smoothstep(1.0, 0.88, uv.y);
  float edgeMask = areaMask * bottomFade * mix(0.65, 1.0, topFade);

  // Small, soft cursor glow (spring-delayed in JS), without deforming waves
  vec2 mDiff = (uv - uMouse) * vec2(aspect, 1.0);
  float mDistSq = dot(mDiff, mDiff);
  float cursorGlow = exp(-mDistSq * 24.0) * uMouseActive * bottomFade;

  vec3 col;
  if (uLight < 0.5) {
    // Dark theme: #0a0a0a base (~70% area) with ~35% band intensity
    vec3 base = vec3(0.0392, 0.0392, 0.0392);
    vec3 bands = vec3(0.0);
    bands += uColor1 * (r1.x * 0.16 + r1.y * 0.22);
    bands += uColor2 * (r2.x * 0.13 + r2.y * 0.18);
    bands += uColor3 * (r3.x * 0.09 + r3.y * 0.13);

    float crest = r1.y * 0.08 + r2.y * 0.06 + r3.y * 0.04;
    bands += vec3(0.95, 0.94, 1.0) * crest;
    bands += uColor1 * cursorGlow * 0.14;

    col = base + bands * edgeMask;
  } else {
    // Light theme: #f7f7f8 base with soft pastel washes
    vec3 base = vec3(0.9686, 0.9686, 0.9725);
    float w1 = (r1.x * 0.22 + r1.y * 0.20) * edgeMask;
    float w2 = (r2.x * 0.18 + r2.y * 0.16) * edgeMask;
    float w3 = (r3.x * 0.13 + r3.y * 0.12) * edgeMask;

    col = base;
    col = mix(col, mix(base, uColor1, 0.24), clamp(w1, 0.0, 0.55));
    col = mix(col, mix(base, uColor2, 0.22), clamp(w2, 0.0, 0.50));
    col = mix(col, mix(base, uColor3, 0.18), clamp(w3, 0.0, 0.40));
    col = mix(col, mix(base, uColor1, 0.20), clamp(cursorGlow * 0.45, 0.0, 0.35));
  }

  // Static fine grain per real screen pixel (8%-10% default)
  float g = hash(floor(gl_FragCoord.xy)) - 0.5;
  col += g * uGrain * bottomFade;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [0.545, 0.486, 1.0];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function AuroraBackground({
  colors = ["#8b7cff", "#5fb4ff", "#e879f9"],
  theme = "auto",
  speed = 1,
  grain = 0.09,
  interactive = true,
  titleVignette = true,
  className = "",
  children,
}: AuroraBackgroundProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  const [webglSupported, setWebglSupported] = React.useState(true);
  const [detectedLight, setDetectedLight] = React.useState(false);

  const rawMouseX = useMotionValue(0.68);
  const rawMouseY = useMotionValue(0.5);
  const springMouseX = useSpring(rawMouseX, { stiffness: 85, damping: 24 });
  const springMouseY = useSpring(rawMouseY, { stiffness: 85, damping: 24 });
  const mouseActiveRef = React.useRef(0);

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
    if (!interactive || reducedMotion) {
      mouseActiveRef.current = 0;
      return;
    }
    const onMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = 1 - (e.clientY - rect.top) / rect.height;
      rawMouseX.set(Math.min(1, Math.max(0, nx)));
      rawMouseY.set(Math.min(1, Math.max(0, ny)));
      mouseActiveRef.current = 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [interactive, reducedMotion, rawMouseX, rawMouseY]);

  const colorKey = colors.join("|");

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl =
      canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) {
      setWebglSupported(false);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglSupported(false);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setWebglSupported(false);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uMouse = gl.getUniformLocation(program, "uMouse");
    const uMouseActive = gl.getUniformLocation(program, "uMouseActive");
    const uC1 = gl.getUniformLocation(program, "uColor1");
    const uC2 = gl.getUniformLocation(program, "uColor2");
    const uC3 = gl.getUniformLocation(program, "uColor3");
    const uLight = gl.getUniformLocation(program, "uLight");
    const uGrain = gl.getUniformLocation(program, "uGrain");
    const uVignette = gl.getUniformLocation(program, "uTitleVignette");

    const [c1, c2, c3] = [
      hexToRgb(colors[0]),
      hexToRgb(colors[1]),
      hexToRgb(colors[2]),
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(container.clientWidth * dpr));
      const h = Math.max(1, Math.floor(container.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();

    let isInView = true;
    let isTabVisible = document.visibilityState !== "hidden";
    let rafId = 0;
    let startTime = performance.now();
    let elapsedPaused = 0;

    const drawFrame = (timeSec: number) => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, timeSec);
      gl.uniform2f(uMouse, springMouseX.get(), springMouseY.get());
      gl.uniform1f(
        uMouseActive,
        interactive && !reducedMotion ? mouseActiveRef.current : 0
      );
      gl.uniform3f(uC1, c1[0], c1[1], c1[2]);
      gl.uniform3f(uC2, c2[0], c2[1], c2[2]);
      gl.uniform3f(uC3, c3[0], c3[1], c3[2]);
      gl.uniform1f(uLight, isLight ? 1 : 0);
      gl.uniform1f(uGrain, grain);
      gl.uniform1f(uVignette, titleVignette ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now: number) => {
      if (!isInView || !isTabVisible || reducedMotion) return;
      const t = ((now - startTime) / 1000) * speed * 0.45;
      drawFrame(t);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(2.4);
        return;
      }
      if (!rafId && isInView && isTabVisible) {
        startTime = performance.now() - elapsedPaused;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        elapsedPaused = performance.now() - startTime;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(2.4);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView && isTabVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const onVisibility = () => {
      isTabVisible = document.visibilityState !== "hidden";
      if (isInView && isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [
    colorKey,
    isLight,
    speed,
    grain,
    interactive,
    titleVignette,
    reducedMotion,
    springMouseX,
    springMouseY,
  ]);

  const fallbackGradient = isLight
    ? `radial-gradient(ellipse 65% 50% at 75% 42%, ${colors[0]}1f, transparent 65%), radial-gradient(ellipse 55% 45% at 62% 62%, ${colors[1]}18, transparent 68%), #f7f7f8`
    : `radial-gradient(ellipse 65% 50% at 75% 42%, ${colors[0]}22, transparent 65%), radial-gradient(ellipse 55% 45% at 62% 62%, ${colors[1]}1a, transparent 68%), #0a0a0a`;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={!webglSupported ? { background: fallbackGradient } : undefined}
    >
      {webglSupported && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block h-full w-full"
        />
      )}
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}
