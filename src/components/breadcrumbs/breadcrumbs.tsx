"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
}

const DEFAULT_ITEMS: BreadcrumbItem[] = [
  { id: "home", label: "Home", href: "#" },
  { id: "components", label: "Components", href: "#gallery" },
  { id: "breadcrumbs", label: "Breadcrumbs" },
];

export function Breadcrumbs({
  items = DEFAULT_ITEMS,
  separator,
  className = "",
}: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-xs">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.id} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <span
                  aria-hidden="true"
                  className="inline-flex text-[var(--kyn-muted)]"
                >
                  {separator ?? <ChevronRight className="h-3.5 w-3.5" />}
                </span>
              ) : null}

              {isLast ? (
                <span
                  aria-current="page"
                  className="font-medium text-[var(--kyn-text)]"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  onClick={item.onClick}
                  className="text-[var(--kyn-muted)] no-underline transition-colors hover:text-[var(--kyn-text)]"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="cursor-pointer border-0 bg-transparent p-0 text-xs text-[var(--kyn-muted)] transition-colors hover:text-[var(--kyn-text)]"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
