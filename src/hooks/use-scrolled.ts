"use client";

import { useEffect, useState } from "react";

/**
 * Tracks whether the viewport has scrolled past a pixel threshold.
 */
export function useScrolled(threshold = 16): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [threshold]);

  return scrolled;
}
