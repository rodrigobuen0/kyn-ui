"use client";

import Link from "next/link";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "./theme-provider";
import { useSound } from "./sound-provider";
import { useLocale, type KynLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

const LOCALE_OPTIONS: { id: KynLocale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "pt-BR", label: "PT" },
  { id: "es", label: "ES" },
];

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound } = useSound();
  const { locale, setLocale } = useLocale();
  const t = LOCALE_STRINGS[locale];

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
          <div
            role="group"
            aria-label="Language"
            className="flex rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-0.5"
          >
            {LOCALE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLocale(opt.id)}
                aria-pressed={locale === opt.id}
                className={`cursor-pointer rounded-[var(--kyn-radius-pill)] border-0 px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  locale === opt.id
                    ? "bg-[var(--kyn-accent)] text-[var(--kyn-accent-fg)]"
                    : "bg-transparent text-[var(--kyn-muted)] hover:text-[var(--kyn-text)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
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
