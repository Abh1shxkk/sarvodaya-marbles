"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/**
 * Two fixed controls in the bottom corner. WhatsApp is always there, in the
 * service's own green so it is recognised at a glance. Back to top appears once
 * the page has been scrolled, and its border fills with the reading progress.
 */
export function FloatingActions() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const dock = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 700);
      // Ride up with the footer's wordmark, so the buttons never sit on top of it.
      // The wordmark fills the bottom of the footer: about 31% of the page width, plus its margin.
      const footer = document.querySelector("footer");
      if (!footer || !dock.current) return;
      const zone = window.innerWidth * 0.31 + 48;
      const top = footer.getBoundingClientRect().bottom - zone;
      const rise = Math.max(0, Math.min(zone, window.innerHeight - top));
      dock.current.style.translate = `0 ${-rise.toFixed(1)}px`;
      // On a phone there is no room beside the footer's links, and the footer has its
      // own WhatsApp and back-to-top links, so the buttons step aside there.
      const over =
        window.innerWidth < 768 &&
        footer.getBoundingClientRect().top < window.innerHeight - 24;
      dock.current.style.opacity = over ? "0" : "1";
      dock.current.style.visibility = over ? "hidden" : "visible";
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
  }, [pathname]);

  const toTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  // The stone library has its own bar along the bottom on small screens; sit above it.
  const lifted = pathname.startsWith("/materials") ? "max-lg:bottom-24" : "";
  const shadow =
    "shadow-[0_1px_2px_oklch(0_0_0/0.1),0_8px_20px_oklch(0_0_0/0.14)]";

  return (
    <div
      ref={dock}
      className={`fixed end-4 bottom-4 transition-[opacity,visibility] duration-200 ease-out z-30 flex flex-col items-end gap-2.5 sm:end-6 sm:bottom-6 print:hidden ${lifted}`}
    >
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={scrolled ? 0 : -1}
        style={{
          background:
            "conic-gradient(var(--udaipur-700) calc(var(--progress, 0) * 360deg), var(--dholpur-200) 0)",
        }}
        className={`group grid size-12 place-items-center p-[3px] ${shadow} transition-[opacity,visibility,scale,translate] duration-200 ease-[var(--ease-out)] active:scale-[0.96] motion-reduce:transition-[opacity,visibility] ${scrolled ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
      >
        <span className="grid size-full place-items-center bg-paper text-ink transition-colors duration-150 [@media(hover:hover)]:group-hover:bg-ink [@media(hover:hover)]:group-hover:text-paper">
          <ArrowUp
            aria-hidden
            className="size-5 transition-[translate] duration-200 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </span>
      </button>

      <a
        href={site.whatsapp.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Message us on WhatsApp, ${site.whatsapp.display} (opens in a new tab)`}
        className={`group flex h-12 items-center bg-[#0f7a6c] text-white ${shadow} transition-[background-color,scale] duration-150 ease-[var(--ease-out)] active:scale-[0.96] [@media(hover:hover)]:hover:bg-[#0b5f54]`}
      >
        {/* On a pointer device the label slides out; the accessible name is always the full one. */}
        <span
          aria-hidden
          className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-[var(--ease-out)] motion-reduce:transition-none [@media(hover:hover)]:group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]"
        >
          <span className="overflow-hidden text-small font-medium whitespace-nowrap">
            <span className="ps-4">Chat on WhatsApp</span>
          </span>
        </span>
        <span className="grid size-12 place-items-center">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="size-6"
            fill="currentColor"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24ZM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.39 1 2.56.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.27-.25-.14-1.47-.74-1.69-.82-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.26-.13-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43-.14 0-.3-.01-.47-.01Z" />
          </svg>
        </span>
      </a>
    </div>
  );
}
