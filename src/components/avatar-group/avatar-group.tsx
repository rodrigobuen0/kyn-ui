"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { playTone } from "../_shared/sound";

export interface AvatarGroupItem {
  id: string;
  name: string;
  initials: string;
  color?: string;
}

export interface AvatarGroupProps {
  items?: AvatarGroupItem[];
  max?: number;
  sound?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: AvatarGroupItem[] = [
  { id: "a1", name: "Ana Lima", initials: "AL", color: "#8b7cff" },
  { id: "a2", name: "Bruno Costa", initials: "BC", color: "#3ecf8e" },
  { id: "a3", name: "Carla Dias", initials: "CD", color: "#5fb4ff" },
  { id: "a4", name: "Diego Alves", initials: "DA", color: "#f5c542" },
  { id: "a5", name: "Eva Souza", initials: "ES", color: "#ff6b4a" },
];

export function AvatarGroup({
  items = DEFAULT_ITEMS,
  max = 4,
  sound = false,
  className = "",
}: AvatarGroupProps) {
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);

  const visible = items.slice(0, max);
  const overflow = Math.max(0, items.length - max);

  return (
    <div
      onMouseEnter={() => {
        setHovered(true);
        playTone(460, sound);
      }}
      onMouseLeave={() => setHovered(false)}
      className={`inline-flex items-center ${className}`}
    >
      {visible.map((item, idx) => (
        <motion.div
          key={item.id}
          title={item.name}
          animate={
            reducedMotion
              ? undefined
              : {
                  marginLeft: idx === 0 ? 0 : hovered ? 4 : -10,
                }
          }
          whileHover={reducedMotion ? undefined : { y: -4, scale: 1.08 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          style={{
            backgroundColor: item.color ?? "var(--kyn-card)",
            zIndex: idx + 1,
          }}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--kyn-surface)] text-xs font-semibold text-[#0a0a0a] shadow-sm"
        >
          {item.initials}
        </motion.div>
      ))}

      {overflow > 0 && (
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : { marginLeft: hovered ? 4 : -10 }
          }
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          style={{ zIndex: visible.length + 1 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--kyn-surface)] bg-[var(--kyn-card)] text-xs font-semibold text-[var(--kyn-text)]"
        >
          +{overflow}
        </motion.div>
      )}
    </div>
  );
}
