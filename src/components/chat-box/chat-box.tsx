"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface ChatMessage {
  /** Optional unique identifier */
  id?: string;
  /** Message author role */
  role: "user" | "assistant";
  /** Message text */
  content: string;
}

export interface ChatBoxProps {
  /** Controlled messages list */
  messages?: ChatMessage[];
  /** Initial messages when uncontrolled */
  defaultMessages?: ChatMessage[];
  /** Callback when the user submits a message; may return an assistant reply */
  onSendMessage?: (text: string) => string | void | Promise<string | void>;
  /** Card title */
  title?: string;
  /** Input placeholder */
  placeholder?: string;
  /** Show typing indicator */
  isTyping?: boolean;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playChatTone(freq: number, enabled: boolean) {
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
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.065);
  } catch {
    // Ignore audio errors
  }
}

export function ChatBox({
  messages: controlledMessages,
  defaultMessages = [],
  onSendMessage,
  title = "Chat",
  placeholder = "Ask something",
  isTyping: controlledTyping = false,
  sound = false,
  className = "",
}: ChatBoxProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [internalMessages, setInternalMessages] =
    React.useState<ChatMessage[]>(defaultMessages);
  const [internalTyping, setInternalTyping] = React.useState(false);
  const [draft, setDraft] = React.useState("");

  const listRef = React.useRef<HTMLDivElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const messages = controlledMessages ?? internalMessages;
  const isTyping = controlledTyping || internalTyping;

  React.useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleDraftChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight + 2, 120)}px`;
  };

  const submit = async () => {
    const trimmed = draft.trim();
    if (!trimmed) return;

    setDraft("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    playChatTone(650, sound);

    if (controlledMessages === undefined) {
      setInternalMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: "user", content: trimmed },
      ]);
    }

    if (onSendMessage) {
      setInternalTyping(true);
      try {
        const reply = await onSendMessage(trimmed);
        if (typeof reply === "string" && controlledMessages === undefined) {
          setInternalMessages((prev) => [
            ...prev,
            { id: `a-${Date.now()}`, role: "assistant", content: reply },
          ]);
          playChatTone(520, sound);
        }
      } finally {
        setInternalTyping(false);
      }
    }
  };

  return (
    <div
      className={`w-full max-w-[360px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {title && (
        <h3 className="m-0 text-[15px] font-medium tracking-tight text-[var(--kyn-text)]">
          {title}
        </h3>
      )}

      <div
        ref={listRef}
        aria-live="polite"
        className="my-3.5 flex h-[190px] flex-col gap-2 overflow-y-auto pr-1"
      >
        <div className="mt-auto" />
        {messages.map((msg, i) => {
          const isUser = msg.role === "user";
          return (
            <motion.p
              key={msg.id ?? `${msg.role}-${i}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`m-0 max-w-[85%] break-words px-3.5 py-2 text-sm leading-snug ${
                isUser
                  ? "self-end rounded-[18px_18px_5px_18px] bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                  : "self-start rounded-[18px_18px_18px_5px] bg-[var(--kyn-control-bg)] text-[var(--kyn-text)]"
              }`}
            >
              {msg.content}
            </motion.p>
          );
        })}

        {isTyping && (
          <div
            aria-label="Typing"
            className="flex items-center gap-1 self-start rounded-[18px_18px_18px_5px] bg-[var(--kyn-control-bg)] px-3.5 py-2.5"
          >
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                style={{
                  animationDelay: `${dot * 0.15}s`,
                }}
                className={`inline-block h-1.5 w-1.5 rounded-full bg-[var(--kyn-muted)] ${
                  prefersReducedMotion ? "" : "animate-bounce"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex items-end gap-1.5 rounded-[24px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] p-1.5 focus-within:border-[var(--kyn-border-strong)]">
        <textarea
          ref={textareaRef}
          rows={1}
          value={draft}
          onChange={handleDraftChange}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              void submit();
            }
          }}
          aria-label="Message"
          placeholder={placeholder}
          className="max-h-[120px] flex-1 resize-none border-0 bg-transparent px-2.5 py-1.5 text-sm text-[var(--kyn-text)] placeholder:text-[var(--kyn-muted)] outline-none"
        />
        <button
          type="button"
          onClick={() => void submit()}
          disabled={!draft.trim()}
          aria-label="Send message"
          className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-[var(--kyn-accent)] text-base font-semibold text-[var(--kyn-accent-fg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          ↑
        </button>
      </div>
    </div>
  );
}
