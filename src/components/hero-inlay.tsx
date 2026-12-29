"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { HeroSeal } from "./hero-seal";
import { families, familyBySlug, stones, type Stone } from "@/content/stones";

/*
  The opening composition: the headline is a slab of paper set into a floor of
  catalogue stone, the way an inlay panel is set into marble. One grid holds both.
  From md up the panel takes the top-left corner and the stone wraps it in an L;
  rows share the panel's height, so the stones become slabs rather than squares.

  Columns and visible stones per breakpoint (always whole courses):
    base  6 cols  panel full width        4 courses below   = 24
    sm    8 cols  panel full width        3 courses below   = 24
    md   12 cols  panel 8 x 5, 4 x 5 beside, 2 courses below = 44
    lg   16 cols  panel 11 x 5, 5 x 5 beside, 2 courses below = 57
    2xl  20 cols  panel 13 x 5, 7 x 5 beside, 2 courses below = 75
*/
const show = (i: number) =>
  i < 24
    ? ""
    : i < 44
      ? "hidden md:block"
      : i < 57
        ? "hidden lg:block"
        : "hidden 2xl:block";

// Deal the catalogue out one family at a time so every course mixes colours.
const floor: Stone[] = (() => {
  const piles = families.map((f) =>
    stones.filter((s) => s.family === f.slug && s.finish !== "polished"),
  );
  const out: Stone[] = [];
  for (let n = 0; out.length < 75; n++) {
    let dealt = false;
    for (const pile of piles) {
      if (pile[n]) {
        out.push(pile[n]);
        dealt = true;
      }
    }
    if (!dealt) break;
  }
  // The catalogue has 74 distinct stones; polished faces make up the last course.
  for (const s of stones) {
    if (out.length >= 75) break;
    if (s.finish === "polished") out.push(s);
  }
  return out;
})();

const describe = (s: Stone) =>
  `${s.name} · ${familyBySlug.get(s.family)!.name}`;

export function HeroInlay({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Stone | null>(null);

  return (
    <div>
      <div
        className="grid grid-cols-6 gap-px bg-paper sm:grid-cols-8 md:auto-rows-fr md:grid-cols-12 lg:grid-cols-16 2xl:grid-cols-20"
        onMouseLeave={() => setActive(null)}
      >
        <div className="marble relative z-10 col-span-full md:col-span-8 md:row-span-5 lg:col-span-11 2xl:col-span-13">
          {children}
          {/* The seal sits on the corner where the paper meets the stone. */}
          <HeroSeal className="absolute end-4 top-4 size-[5.25rem] md:end-0 md:top-auto md:bottom-0 md:size-[clamp(8rem,12vw,11.5rem)] md:translate-x-1/2 md:translate-y-1/2" />
        </div>
        {floor.map((s, i) => (
          <Link
            key={s.id}
            href={`/materials/${s.family}?stone=${s.id}`}
            aria-label={describe(s)}
            onMouseEnter={() => setActive(s)}
            onFocus={() => setActive(s)}
            onBlur={() => setActive(null)}
            className={`enter group relative aspect-square overflow-hidden bg-chip focus-visible:z-10 md:aspect-auto md:min-h-16 ${show(i)}`}
            style={{ "--i": 3 + (i % 9) * 0.4 } as CSSProperties}
          >
            <Image
              src={s.image}
              alt=""
              fill
              sizes="120px"
              unoptimized
              priority={i < 24}
              className="object-cover transition-[scale] duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.08]"
            />
            <span
              aria-hidden

              className="absolute inset-x-0 bottom-0 translate-y-full bg-slate/85 px-1.5 py-1 text-[0.6875rem] leading-tight text-on-slate transition-[translate] duration-200 ease-[var(--ease-out)] max-md:hidden motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-y-0 group-focus-visible:translate-y-0"
            >
              {s.name}
            </span>
          </Link>
        ))}
      </div>
      <div className="shell flex min-h-12 items-center justify-between gap-6 py-3 text-caption text-ink-2">
        <p className="num">
          {active ? (
            <span className="text-ink">{describe(active)}</span>
          ) : (
            <span>
              Stone from the Sarvodaya catalogue, laid as we would lay it:
              tight.
            </span>
          )}
        </p>
        <Link
          href="/materials"
          className="link hidden shrink-0 text-ink sm:inline"
        >
          Open the stone library
        </Link>
      </div>
    </div>
  );
}
