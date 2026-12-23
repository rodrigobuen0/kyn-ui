"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface AIResponseProps {
  /** Text to stream word by word */
  responseText: string;
  /** Card title */
  title?: string;
  /** Initial idle prompt text */
  idleText?: string;
  /** Thinking indicator text */
  thinkingText?: string;
  /** Delay before streaming starts (ms) */
  thinkingDelay?: number;
  /** Interval between words (ms) */
  wordInterval?: number;
  /** Custom button and status labels */
  labels?: {
    generate?: string;
    generateAgain?: string;
    stop?: string;
    copy?: string;
    copied?: string;
    interrupted?: string;
  };
  /** Enable subtle Web Audio feedback on completion (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playDoneTone(enabled: boolean) {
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
    osc.frequency.value = 640;
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch {
    // Ignore audio errors
  }
}

export function AIResponse({
  responseText,
  title = "AI Response",
  idleText = "Click generate to stream a response.",
  thinkingText = "Thinking...",
  thinkingDelay = 900,
  wordInterval = 85,
  labels,
  sound = false,
  className = "",
}: AIResponseProps) {
  const resolvedLabels = {
    generate: labels?.generate ?? "Generate response",
    generateAgain: labels?.generateAgain ?? "Generate again",
    stop: labels?.stop ?? "Stop",
    copy: labels?.copy ?? "Copy",
    copied: labels?.copied ?? "Copied",
    interrupted: labels?.interrupted ?? "Response interrupted.",
  };
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [phase, setPhase] = React.useState<
    "idle" | "thinking" | "streaming" | "done" | "stopped"
  >("idle");
  const [words, setWords] = React.useState<string[]>([]);
  const [copied, setCopied] = React.useState(false);

  const timerRef = React.useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  React.useEffect(() => clearTimer, []);

  const allWords = React.useMemo(
    () => responseText.trim().split(/\s+/).filter(Boolean),
    [responseText]
  );

  const startOrStop = () => {
    if (phase === "thinking" || phase === "streaming") {
      clearTimer();
      setPhase("stopped");
      return;
    }

    clearTimer();
    setCopied(false);
    setWords([]);
    setPhase("thinking");

    let index = 0;
    const step = () => {
      if (index === 0) {
        setPhase("streaming");
      }
      if (prefersReducedMotion) {
        setWords(allWords);
        setPhase("done");
        playDoneTone(sound);
        return;
      }

      if (index < allWords.length) {
        const nextWord = allWords[index];
        index += 1;
        setWords((prev) => [...prev, nextWord]);
        if (index === allWords.length) {
          setPhase("done");
          playDoneTone(sound);
        } else {
          timerRef.current = window.setTimeout(step, wordInterval);
        }
      }
    };

    timerRef.current = window.setTimeout(step, thinkingDelay);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(words.join(" "));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const isActive = phase === "thinking" || phase === "streaming";

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          style={{
            background:
              "conic-gradient(#8b7cff, #5fb4ff, #3ecf8e, #ff8fab, #8b7cff)",
            boxShadow: isActive ? "0 0 18px #8b7cff" : undefined,
          }}
          className={`h-[26px] w-[26px] shrink-0 rounded-full transition-shadow ${
            isActive && !prefersReducedMotion ? "animate-spin" : ""
          }`}
        />
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
      </div>

      <p
        aria-live="polite"
        className={`my-4 min-h-[105px] text-sm leading-relaxed ${
          phase === "thinking"
            ? "text-[var(--kyn-muted)]"
            : "text-[var(--kyn-text)]"
        }`}
      >
        {phase === "idle" && (
          <span className="text-[var(--kyn-muted)]">{idleText}</span>
        )}
        {phase === "thinking" && (
          <span className={prefersReducedMotion ? "" : "animate-pulse"}>
            {thinkingText}
          </span>
        )}
        {(phase === "streaming" || phase === "done" || phase === "stopped") && (
          <>
            {words.length === 0 && phase === "stopped" ? (
              <span className="text-[var(--kyn-muted)]">
                {resolvedLabels.interrupted}
              </span>
            ) : (
              words.map((word, idx) => (
                <motion.span
                  key={`${idx}-${word}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, filter: "blur(5px)" }
                  }
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.3 }}
                >
                  {word}{" "}
                </motion.span>
              ))
            )}
            {phase === "streaming" && (
              <span
                aria-hidden="true"
                className="inline-block h-4 w-2 translate-y-[3px] rounded-[2px] bg-[var(--kyn-text)]"
              />
            )}
          </>
        )}
      </p>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={startOrStop}
          aria-pressed={isActive}
          className={`cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90 ${
            isActive
              ? "bg-[var(--kyn-control-bg)] text-[var(--kyn-text)]"
              : "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
          }`}
        >
          {isActive
            ? resolvedLabels.stop
            : phase === "idle"
              ? resolvedLabels.generate
              : resolvedLabels.generateAgain}
        </button>

        {words.length > 0 && !isActive && (
          <button
            type="button"
            onClick={handleCopy}
            className="cursor-pointer rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-transparent px-3.5 py-1.5 text-xs font-medium text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)]"
          >
            {copied ? resolvedLabels.copied : resolvedLabels.copy}
          </button>
        )}
      </div>
    </div>
  );
}
