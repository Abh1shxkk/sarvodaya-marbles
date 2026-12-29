"use client";

import { asset } from "@/lib/asset";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * A maker's seal for the hero: a real mosaic medallion from the catalogue
 * (MM 071) inside a ring of lettering. The ring turns only as the page is
 * scrolled, and it links to the decorative work.
 */
export function HeroSeal({ className = "" }: { className?: string }) {
  const ring = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (ring.current)
        ring.current.style.rotate = `${(window.scrollY * 0.12).toFixed(1)}deg`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Link
      href="/craft#mosaic"
      aria-label="Mosaic medallion MM 071 from our catalogue. See the decorative work."
      className={`group grid place-items-center rounded-full bg-paper shadow-[0_1px_2px_oklch(0_0_0/0.12),0_10px_30px_oklch(0_0_0/0.18)] ${className}`}
    >
      <svg
        ref={ring}
        aria-hidden
        viewBox="0 0 200 200"
        className="col-start-1 row-start-1 size-full will-change-[rotate]"
      >
        <defs>
          <path
            id="seal-ring"
            d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"
          />
        </defs>
        <text className="fill-ink font-sans text-[11.5px] font-medium tracking-[0.3em] uppercase">
          <textPath href="#seal-ring" textLength="508" lengthAdjust="spacing">
            Sarvodaya · The Stone Company · Since 1989 ·
          </textPath>
        </text>
      </svg>
      <span className="relative col-start-1 row-start-1 size-[66%] transition-[scale] duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.06]">
        <Image
          src={asset("/craft/mosaic/7.webp")}
          alt=""
          fill
          sizes="180px"
          unoptimized
          className="object-contain"
        />
      </span>
    </Link>
  );
}
