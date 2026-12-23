"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface VoiceInputProps {
  /** Idle label */
  label?: string;
  /** Listening label */
  listeningLabel?: string;
  /** Number of waveform bars */
  barCount?: number;
  /** Callback when recording starts or stops */
  onListeningChange?: (listening: boolean) => void;
  /** Enable subtle Web Audio click feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playMicTone(active: boolean, enabled: boolean) {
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
    osc.frequency.value = active ? 660 : 420;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore audio errors
  }
}

export function VoiceInput({
  label = "Start voice input",
  listeningLabel = "Listening...",
  barCount = 7,
  onListeningChange,
  sound = false,
  className = "",
}: VoiceInputProps) {
  const safeBarCount = Math.max(3, Math.min(32, Math.round(barCount)));
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [listening, setListening] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [levels, setLevels] = React.useState<number[]>(() =>
    Array(safeBarCount).fill(0.15)
  );

  const barCountRef = React.useRef(safeBarCount);
  barCountRef.current = safeBarCount;

  React.useEffect(() => {
    setLevels(Array(safeBarCount).fill(0.15));
  }, [safeBarCount]);

  const streamRef = React.useRef<MediaStream | null>(null);
  const rafRef = React.useRef<number | null>(null);
  const ctxRef = React.useRef<AudioContext | null>(null);

  const stopMic = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (ctxRef.current) {
      void ctxRef.current.close();
      ctxRef.current = null;
    }
    setListening(false);
    setLevels(Array(barCountRef.current).fill(0.15));
    onListeningChange?.(false);
  }, [onListeningChange]);

  React.useEffect(() => stopMic, [stopMic]);

  const toggle = async () => {
    if (listening) {
      playMicTone(false, sound);
      stopMic();
      return;
    }

    setErrorMsg(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setErrorMsg("Microphone API unavailable in this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        ctxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        const sample = () => {
          analyser.getByteFrequencyData(data);
          const count = barCountRef.current;
          const next = Array.from({ length: count }, (_, i) => {
            const bin = Math.min(
              data.length - 1,
              Math.floor(((i + 1) / (count + 1)) * data.length * 0.7)
            );
            const raw = data[bin] ?? 0;
            return Math.max(0.15, Math.min(1, raw / 180));
          });
          setLevels(next);
          rafRef.current = requestAnimationFrame(sample);
        };
        rafRef.current = requestAnimationFrame(sample);
      }

      playMicTone(true, sound);
      setListening(true);
      onListeningChange?.(true);
    } catch {
      setErrorMsg("Microphone permission denied.");
    }
  };

  return (
    <div
      className={`flex w-full max-w-[340px] flex-col items-center gap-3 rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex h-10 items-center justify-center gap-1.5">
        {levels.map((lvl, i) => (
          <motion.span
            key={i}
            animate={{
              height: prefersReducedMotion
                ? listening
                  ? 22
                  : 8
                : Math.round(8 + lvl * 28),
            }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className={`w-1.5 rounded-full transition-colors ${
              listening ? "bg-[#3ecf8e]" : "bg-[var(--kyn-border-strong)]"
            }`}
          />
        ))}
      </div>

      <motion.button
        type="button"
        onClick={() => void toggle()}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        aria-pressed={listening}
        className={`cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 px-5 py-2.5 text-xs font-semibold transition-colors ${
          listening
            ? "bg-[#e5484d] text-white"
            : "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
        }`}
      >
        {listening ? listeningLabel : label}
      </motion.button>

      {errorMsg && (
        <span className="text-center text-xs text-[#e5484d]">{errorMsg}</span>
      )}
    </div>
  );
}
