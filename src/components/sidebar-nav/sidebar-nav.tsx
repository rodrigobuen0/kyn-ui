"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BarChart3,
  ChevronDown,
  CreditCard,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
} from "lucide-react";
import { playTone } from "../_shared/sound";

export interface SidebarSubItem {
  id: string;
  label: string;
  badge?: string;
}

export interface SidebarNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  children?: SidebarSubItem[];
}

export interface SidebarNavProps {
  title?: string;
  subtitle?: string;
  items?: SidebarNavItem[];
  activeId?: string;
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
  collapsible?: boolean;
  sound?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: SidebarNavItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: <BarChart3 className="h-4 w-4" />,
    badge: "New",
    children: [
      { id: "analytics-traffic", label: "Traffic" },
      { id: "analytics-funnels", label: "Funnels" },
      { id: "analytics-retention", label: "Retention" },
    ],
  },
  {
    id: "customers",
    label: "Customers",
    icon: <Users className="h-4 w-4" />,
    children: [
      { id: "customers-all", label: "All accounts", badge: "128" },
      { id: "customers-segments", label: "Segments" },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    icon: <CreditCard className="h-4 w-4" />,
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings className="h-4 w-4" />,
  },
];

export function SidebarNav({
  title = "Kyn Studio",
  subtitle = "Workspace",
  items = DEFAULT_ITEMS,
  activeId,
  defaultActiveId = "analytics-traffic",
  onSelect,
  collapsible = true,
  sound = false,
  className = "",
}: SidebarNavProps) {
  const reducedMotion = useReducedMotion();
  const navId = React.useId();
  const [internalActive, setInternalActive] = React.useState(defaultActiveId);
  const [collapsed, setCollapsed] = React.useState(false);
  const [expandedGroups, setExpandedGroups] = React.useState<string[]>([
    "analytics",
  ]);

  const current = activeId !== undefined ? activeId : internalActive;

  const handleSelect = (id: string) => {
    if (activeId === undefined) setInternalActive(id);
    onSelect?.(id);
    playTone(500, sound);
  };

  const toggleGroup = (id: string) => {
    if (collapsed) {
      setCollapsed(false);
      if (!expandedGroups.includes(id)) {
        setExpandedGroups((prev) => [...prev, id]);
      }
      playTone(460, sound);
      return;
    }
    setExpandedGroups((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
    playTone(440, sound);
  };

  return (
    <motion.nav
      aria-label="Sidebar navigation"
      animate={{ width: collapsed ? 68 : 244 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 360, damping: 30 }
      }
      className={`flex flex-col gap-3 rounded-[var(--kyn-radius-lg)] border border-[var(--kyn-border)] bg-[var(--kyn-card)] p-3 shadow-[var(--kyn-shadow-card)] ${className}`}
    >
      {/* Header */}
      <div
        className={`flex items-center border-b border-[var(--kyn-border)] pb-2.5 ${
          collapsed ? "justify-center" : "justify-between gap-2"
        }`}
      >
        {!collapsed || !collapsible ? (
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-[#8b7cff] text-xs font-bold text-white">
              {title.slice(0, 1)}
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="m-0 truncate text-xs font-semibold text-[var(--kyn-text)]">
                  {title}
                </p>
                {subtitle ? (
                  <p className="m-0 truncate text-[10px] text-[var(--kyn-muted)]">
                    {subtitle}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}

        {collapsible ? (
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => {
              setCollapsed((v) => !v);
              playTone(400, sound);
            }}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--kyn-radius-sm)] border-0 bg-transparent text-[var(--kyn-muted)] transition-colors hover:bg-[var(--kyn-surface)] hover:text-[var(--kyn-text)]"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        ) : null}
      </div>

      {/* Items */}
      <div className="flex flex-col gap-1">
        {items.map((item) => {
          const hasChildren = Boolean(item.children && item.children.length > 0);
          const isExpanded = !collapsed && expandedGroups.includes(item.id);
          const isParentActive =
            item.id === current ||
            Boolean(item.children?.some((c) => c.id === current));

          return (
            <div key={item.id} className="flex flex-col">
              <button
                type="button"
                aria-expanded={hasChildren ? isExpanded : undefined}
                aria-current={!hasChildren && item.id === current ? "page" : undefined}
                title={collapsed ? item.label : undefined}
                onClick={() =>
                  hasChildren ? toggleGroup(item.id) : handleSelect(item.id)
                }
                className={`relative flex cursor-pointer items-center rounded-[var(--kyn-radius-sm)] border-0 bg-transparent py-2 text-left text-xs font-medium transition-colors ${
                  collapsed
                    ? "mx-auto h-9 w-9 justify-center px-0"
                    : "justify-between gap-2 px-2.5"
                } ${
                  !hasChildren && item.id === current
                    ? "text-[var(--kyn-accent-fg)]"
                    : isParentActive
                      ? "text-[var(--kyn-text)]"
                      : "text-[var(--kyn-muted)] hover:bg-[var(--kyn-surface)] hover:text-[var(--kyn-text)]"
                }`}
              >
                {!hasChildren && item.id === current && (
                  <motion.span
                    layoutId={`sidebar-${navId}`}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 30 }
                    }
                    className="absolute inset-0 rounded-[var(--kyn-radius-sm)] bg-[var(--kyn-accent)]"
                  />
                )}

                <span className="relative z-10 flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex shrink-0 items-center justify-center">
                    {item.icon ?? (
                      <span className="flex h-4 w-4 items-center justify-center text-[10px]">
                        {item.label.slice(0, 1)}
                      </span>
                    )}
                  </span>
                  {!collapsed ? (
                    <span className="truncate">{item.label}</span>
                  ) : null}
                </span>

                {!collapsed ? (
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.badge ? (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                          !hasChildren && item.id === current
                            ? "bg-black/15"
                            : "bg-[#8b7cff]/15 text-[#8b7cff]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                    {hasChildren ? (
                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 26,
                        }}
                        className="inline-flex text-[var(--kyn-muted)]"
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </motion.span>
                    ) : null}
                  </span>
                ) : null}
              </button>

              <AnimatePresence initial={false}>
                {hasChildren && isExpanded && (
                  <motion.div
                    initial={
                      reducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l border-[var(--kyn-border)] pl-2.5">
                      {item.children?.map((sub) => {
                        const subActive = sub.id === current;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            aria-current={subActive ? "page" : undefined}
                            onClick={() => handleSelect(sub.id)}
                            className={`relative flex cursor-pointer items-center justify-between gap-2 rounded-[var(--kyn-radius-sm)] border-0 bg-transparent px-2.5 py-1.5 text-left text-xs transition-colors ${
                              subActive
                                ? "font-medium text-[var(--kyn-accent-fg)]"
                                : "text-[var(--kyn-muted)] hover:bg-[var(--kyn-surface)] hover:text-[var(--kyn-text)]"
                            }`}
                          >
                            {subActive && (
                              <motion.span
                                layoutId={`sidebar-${navId}`}
                                transition={
                                  reducedMotion
                                    ? { duration: 0 }
                                    : {
                                        type: "spring",
                                        stiffness: 420,
                                        damping: 30,
                                      }
                                }
                                className="absolute inset-0 rounded-[var(--kyn-radius-sm)] bg-[var(--kyn-accent)]"
                              />
                            )}
                            <span className="relative z-10 truncate">
                              {sub.label}
                            </span>
                            {sub.badge ? (
                              <span
                                className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] ${
                                  subActive
                                    ? "bg-black/15"
                                    : "bg-[var(--kyn-surface)] text-[var(--kyn-muted)]"
                                }`}
                              >
                                {sub.badge}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.nav>
  );
}
