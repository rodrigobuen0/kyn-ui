"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface UploadedFileItem {
  id: string;
  name: string;
  size: number;
  progress: number;
}

export interface FileUploadProps {
  /** Accepted file types (e.g. "image/*,.pdf") */
  accept?: string;
  /** Allow selecting multiple files */
  multiple?: boolean;
  /** Dropzone prompt label */
  label?: string;
  /** Secondary hint text */
  hint?: string;
  /** Callback when files are selected or dropped */
  onFilesSelected?: (files: File[]) => void;
  /** Enable subtle Web Audio feedback (off by default) */
  sound?: boolean;
  /** Optional extra className */
  className?: string;
}

let audioCtx: AudioContext | null = null;

function playUploadTone(freq: number, enabled: boolean) {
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
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.07);
  } catch {
    // Ignore audio errors
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUpload({
  accept,
  multiple = true,
  label = "Drop files here or click to browse",
  hint = "Supports drag & drop, touch, and keyboard",
  onFilesSelected,
  sound = false,
  className = "",
}: FileUploadProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isDragging, setIsDragging] = React.useState(false);
  const [uploads, setUploads] = React.useState<UploadedFileItem[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const simulateProgress = (items: UploadedFileItem[]) => {
    items.forEach((item) => {
      let current = 0;
      const timer = window.setInterval(() => {
        current = Math.min(100, current + Math.round(18 + Math.random() * 24));
        setUploads((prev) =>
          prev.map((u) => (u.id === item.id ? { ...u, progress: current } : u))
        );
        if (current >= 100) {
          window.clearInterval(timer);
          playUploadTone(720, sound);
        }
      }, 180);
    });
  };

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    onFilesSelected?.(files);
    playUploadTone(500, sound);

    const newItems: UploadedFileItem[] = files.slice(0, 4).map((f, idx) => ({
      id: `${f.name}-${Date.now()}-${idx}`,
      name: f.name,
      size: f.size,
      progress: 0,
    }));
    setUploads((prev) => [...newItems, ...prev].slice(0, 4));
    simulateProgress(newItems);
  };

  return (
    <div
      className={`w-full max-w-[400px] rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-5 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      <input
        ref={inputRef}
        type="file"
        suppressHydrationWarning
        accept={accept}
        multiple={multiple}
        onChange={(e) => handleFiles(e.target.files)}
        className="sr-only"
      />

      <motion.div
        role="button"
        tabIndex={0}
        aria-label={label}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: isDragging ? 1.03 : 1,
                paddingTop: isDragging ? 34 : 24,
                paddingBottom: isDragging ? 34 : 24,
              }
        }
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
        className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[16px] border-2 border-dashed px-4 py-6 text-center transition-colors ${
          isDragging
            ? "border-[#3ecf8e] bg-[#3ecf8e]/10"
            : "border-[var(--kyn-border-strong)] bg-[var(--kyn-control-bg)] hover:border-[var(--kyn-muted)]"
        }`}
      >
        <span className="text-sm font-medium text-[var(--kyn-text)]">
          {label}
        </span>
        <span className="text-xs text-[var(--kyn-muted)]">{hint}</span>
      </motion.div>

      {uploads.length > 0 && (
        <div className="mt-4 flex flex-col gap-2.5">
          {uploads.map((file) => (
            <div
              key={file.id}
              className="flex flex-col gap-1.5 rounded-[12px] border border-[var(--kyn-border)] bg-[var(--kyn-control-bg)] px-3 py-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate font-medium text-[var(--kyn-text)]">
                  {file.name}
                </span>
                <span className="shrink-0 font-mono text-[var(--kyn-muted)] tabular-nums">
                  {file.progress < 100
                    ? `${file.progress}%`
                    : formatBytes(file.size)}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--kyn-border)]">
                <motion.div
                  initial={false}
                  animate={{ width: `${file.progress}%` }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 260, damping: 24 }
                  }
                  className="h-full rounded-full bg-[#3ecf8e]"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
