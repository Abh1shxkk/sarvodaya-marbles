"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

export type DriftItem = {
  label: string;
  href: string;
  image: string;
  count: number;
};

/**
 * The six kinds of rock as one oversized line. Each name is a link to that part
 * of the library, with a real swatch beside it. The line drifts sideways only
 * as the reader scrolls, never on a timer, and stays still under reduced motion.
 */
export function BigDrift({
  title,
  items,
}: {
  title: string;
  items: DriftItem[];
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrap.current;
    const row = line.current;
    if (!el || !row) return;
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const t = Math.min(
        1,
        Math.max(
          0,
          (window.innerHeight - r.top) / (window.innerHeight + r.height),
        ),
      );
      // Travel the part of the line that does not fit, so the last name arrives as the band leaves.
      const spare = Math.max(0, row.scrollWidth - el.clientWidth);
      row.style.translate = `${(-t * spare).toFixed(1)}px 0`;
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) update();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav aria-label={title} className="joint-t py-12 md:py-20">
      <div className="shell flex items-baseline justify-between gap-6">
        <h2 className="label text-ink-2">{title}</h2>
        <Link
          href="/materials"
          className="inline-flex items-center gap-1.5 text-small font-medium"
        >
          <span className="link">Open the library</span>
          <ArrowUpRight aria-hidden className="icon arrow-up" />
        </Link>
      </div>
      {/* Scrollable by hand as well, so every name is reachable without the drift. */}
      <div
        ref={wrap}
        className="mt-8 overflow-x-auto overflow-y-hidden [scrollbar-width:none] motion-safe:overflow-x-hidden md:mt-12"
      >
        <ul
          ref={line}
          className="flex w-max items-center gap-x-[clamp(2rem,5vw,5rem)] px-[var(--edge)] will-change-[translate]"
        >
          {items.map((it, n) => (
            <li key={it.href}>
              <Link
                href={it.href}
                className="group flex items-center gap-[clamp(0.9rem,1.8vw,1.75rem)]"
              >
                <span className="zoom-frame relative block size-[clamp(3.25rem,8vw,7.5rem)] shrink-0">
                  <Image
                    src={it.image}
                    alt=""
                    fill
                    sizes="120px"
                    unoptimized
                    className="object-cover"
                  />
                </span>
                <span>
                  <span
                    className={`block font-serif text-[clamp(3rem,1rem+8.5vw,9rem)] leading-[0.95] font-medium tracking-[-0.035em] whitespace-nowrap underline decoration-transparent decoration-2 underline-offset-[0.12em] transition-[text-decoration-color] duration-200 [@media(hover:hover)]:group-hover:decoration-current ${n % 2 === 1 ? "italic" : ""}`}
                  >
                    {it.label}
                  </span>
                  <span className="label num mt-2 block text-ink-2">
                    {it.count} in the catalogue
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
