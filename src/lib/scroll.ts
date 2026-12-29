import type Lenis from "lenis";

/**
 * One shared handle on the smooth scroller, so anything that scrolls or locks the
 * page goes through it. When smooth scrolling is off (reduced motion, touch
 * screens, no script yet) every helper falls back to the browser's own scroll.
 */
let lenis: Lenis | null = null;

export const setScroller = (instance: Lenis | null) => {
  lenis = instance;
};

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0);
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

/** Scroll the page to a position, as a drag on the scrollbar does: immediately. */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true });
  else window.scrollTo(0, y);
}

/** Stops the page scrolling behind an open dialog, and lets it go again. */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}
