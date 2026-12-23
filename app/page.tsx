import { Bot, ExternalLink, Terminal } from "lucide-react";
import { COMPONENTS } from "@/lib/registry";
import { CopyButton } from "@/components/copy-button";
import { GalleryScrollRestorer } from "@/components/gallery-scroll-restorer";
import { GalleryBrowser } from "@/components/gallery-browser";

const AI_INTEGRATION_PROMPT = `Use the Kyn UI library in this project:
1. Install: npm install kyn-ui motion
2. Import styles once in the root layout: import "kyn-ui/styles.css";
3. Import components from "kyn-ui" (e.g. RingChart, ElasticSlider, HoldButton, Button, Input, SpringModal).
4. Dark mode is default (:root); toggle class "light" on <html> for light mode.
5. Full component & prop reference: /llms.txt`;

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12">
      <GalleryScrollRestorer />

      <section className="flex flex-col gap-7 pt-4 sm:pt-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--kyn-muted)]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-3 py-1 font-medium text-[var(--kyn-text)]">
            <img src="/kyn-icon.svg" alt="" className="h-3.5 w-3.5" />
            <span>{COMPONENTS.length} Components</span>
          </span>
          <span>Spring Physics</span>
          <span>·</span>
          <span>Dark &amp; Light</span>
          <span>·</span>
          <span>MIT License</span>
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="m-0 max-w-2xl text-4xl font-semibold tracking-tight text-[var(--kyn-text)] sm:text-5xl">
            Interactive UI components built to feel alive.
          </h1>
          <p className="m-0 max-w-xl text-base leading-relaxed text-[var(--kyn-muted)]">
            Open-source React, TypeScript, and Motion library. Mouse, touch, and
            keyboard ready, reduced-motion aware, with optional Web Audio
            feedback.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Terminal className="h-4 w-4 shrink-0 text-[var(--kyn-muted)]" />
              <code className="truncate font-mono text-xs text-[var(--kyn-text)] sm:text-sm">
                npm install kyn-ui motion
              </code>
            </div>
            <CopyButton value="npm install kyn-ui motion" />
          </div>

          <div className="flex items-center gap-2 rounded-[14px] border border-[var(--kyn-border)] bg-[var(--kyn-surface)] px-3.5 py-2">
            <Bot className="h-4 w-4 shrink-0 text-[var(--kyn-muted)]" />
            <span className="text-xs font-medium text-[var(--kyn-text)]">
              AI Ready
            </span>
            <CopyButton value={AI_INTEGRATION_PROMPT} label="Copy prompt" />
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-[var(--kyn-radius-sm)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] px-2.5 py-1 text-xs font-medium text-[var(--kyn-muted)] no-underline transition-colors hover:text-[var(--kyn-text)]"
            >
              <span>llms.txt</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      <GalleryBrowser components={COMPONENTS} />
    </div>
  );
}
