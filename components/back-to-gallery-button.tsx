"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "./locale-provider";
import { LOCALE_STRINGS } from "@/lib/i18n-presets";

export function BackToGalleryButton() {
  const router = useRouter();
  const { locale } = useLocale();
  const t = LOCALE_STRINGS[locale];

  return (
    <Link
      href="/"
      scroll={false}
      onClick={(e) => {
        if (
          !e.metaKey &&
          !e.ctrlKey &&
          !e.shiftKey &&
          !e.altKey &&
          window.history.length > 1
        ) {
          e.preventDefault();
          router.back();
        }
      }}
      className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-[var(--kyn-muted)] no-underline transition-colors hover:text-[var(--kyn-text)]"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      <span>{t.backToGallery}</span>
    </Link>
  );
}
