"use client";

import * as React from "react";

const STORAGE_KEY = "kyn-gallery-scroll-y";

export function GalleryScrollRestorer() {
  React.useEffect(() => {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const y = Number(saved);
      if (!Number.isNaN(y) && y > 0) {
        const restore = () => {
          window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
        };
        requestAnimationFrame(restore);
        window.setTimeout(restore, 50);
      }
    }

    let timer: number | null = null;
    const saveScroll = () => {
      if (window.location.pathname !== "/") return;
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        window.sessionStorage.setItem(STORAGE_KEY, String(window.scrollY));
      }, 60);
    };

    const attachTimer = window.setTimeout(() => {
      window.addEventListener("scroll", saveScroll, { passive: true });
    }, 120);

    return () => {
      window.clearTimeout(attachTimer);
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener("scroll", saveScroll);
    };
  }, []);

  return null;
}
