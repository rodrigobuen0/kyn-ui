"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ChevronDown, Globe, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "./theme-provider";
import { useSound } from "./sound-provider";
import { useLocale, type KynLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

const LOCALE_OPTIONS: { id: KynLocale; code: string; name: string }[] = [
  { id: "en", code: "EN", name: "English" },
  { id: "pt-BR", code: "PT", name: "Português" },
  { id: "es", code: "ES", name: "Español" },
  { id: "fr", code: "FR", name: "Français" },
  { id: "de", code: "DE", name: "Deutsch" },
  { id: "ja", code: "JA", name: "日本語" },
  { id: "zh", code: "ZH", name: "中文" },
];

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound } = useSound();
  const { locale, setLocale } = useLocale();
  const reducedMotion = useReducedMotion();
  const t = LOCALE_STRINGS[locale];
  const [langOpen, setLangOpen] = React.useState(false);
  const langRef = React.useRef<HTMLDivElement>(null);

  const currentLang =
    LOCALE_OPTIONS.find((opt) => opt.id === locale) ?? LOCALE_OPTIONS[0];

  React.useEffect(() => {
    if (!langOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!langRef.current?.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--kyn-border)] bg-[var(--kyn-bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label="Kyn UI Home"
            className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--kyn-text)] no-underline"
          >
            <img
              src={
                theme === "dark"
                  ? "/kyn-logo-dark.svg"
                  : "/kyn-logo-light.svg"
              }
              alt="Kyn UI"
              className="h-7 w-auto"
            />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <div ref={langRef} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={langOpen}
              aria-label="Language"
              onClick={() => setLangOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)] sm:px-3"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--kyn-muted)]" />
              <span>{currentLang.code}</span>
              <ChevronDown
                className={`h-3 w-3 text-[var(--kyn-muted)] transition-transform ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  role="menu"
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -4, scale: 0.96 }
                  }
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="absolute right-0 top-full z-50 mt-2 w-40 origin-top-right rounded-[var(--kyn-radius-md)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-1 shadow-[var(--kyn-shadow-card)]"
                >
                  {LOCALE_OPTIONS.map((opt) => {
                    const active = opt.id === locale;
                    return (
                      <button
                        key={opt.id}
                        role="menuitemradio"
                        aria-checked={active}
                        type="button"
                        onClick={() => {
                          setLocale(opt.id);
                          setLangOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--kyn-radius-sm)] border-0 px-2.5 py-1.5 text-left text-xs transition-colors ${
                          active
                            ? "bg-[var(--kyn-surface)] font-medium text-[var(--kyn-text)]"
                            : "bg-transparent text-[var(--kyn-muted)] hover:bg-[var(--kyn-surface)] hover:text-[var(--kyn-text)]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-5 font-mono text-[10px] opacity-70">
                            {opt.code}
                          </span>
                          <span>{opt.name}</span>
                        </span>
                        {active ? (
                          <Check className="h-3.5 w-3.5 text-[#3ecf8e]" />
                        ) : null}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Disable sound effects" : "Enable sound effects"}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] px-3 py-1.5 text-xs font-medium transition-colors ${
              soundEnabled
                ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                : "bg-[var(--kyn-card)] text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{soundEnabled ? t.soundOn : t.soundOff}</span>
          </button>

          <a
            href="https://github.com/rodrigobuen0/kyn-ui"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="inline-flex items-center gap-1.5 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--kyn-text)] no-underline transition-colors hover:border-[var(--kyn-border-strong)] sm:px-3"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-current"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span className="hidden md:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              toggleTheme({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              });
            }}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2.5 py-1.5 text-xs font-medium text-[var(--kyn-text)] transition-colors hover:border-[var(--kyn-border-strong)] sm:px-3"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{theme === "dark" ? t.lightMode : t.darkMode}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
