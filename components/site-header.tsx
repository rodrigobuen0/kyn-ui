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
          <span className="hidden rounded-[var(--kyn-radius-pill)] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-2.5 py-0.5 text-xs text-[var(--kyn-muted)] sm:inline-block">
            MIT · Open Source
          </span>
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

          <button
            type="button"
            onClick={toggleTheme}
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
