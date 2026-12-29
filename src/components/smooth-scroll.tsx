"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setScroller } from "@/lib/scroll";

/**
 * Smooth wheel scrolling. It eases the page towards where the wheel asked it to
 * go; it never changes how far a scroll travels or takes control away. Touch
 * screens keep their native scroll, and it stays off for anyone who has asked
 * for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      wheelMultiplier: 1,
      // In-page links (#method, #mosaic) glide to their target, clear of the fixed header.
      anchors: { offset: -92 },
    });
    setScroller(lenis);
    return () => {
      setScroller(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
