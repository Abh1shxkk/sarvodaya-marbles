"use client";

import { useEffect } from "react";

/**
 * A two-pixel bar along the bottom of the header that fills as the page is read.
 * The value is published on <html> as --progress so the back-to-top button can show it too.
 */
export function ScrollProgress() {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      document.documentElement.style.setProperty(
        "--progress",
        value.toFixed(4),
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div aria-hidden className="progress" />;
}
