"use client";

import { asset } from "@/lib/asset";
import Image from "next/image";
import { Hammer, LayoutGrid } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Mode = "tile" | "site";

const copy: Record<
  Mode,
  { title: string; body: string; joint: string; level: string }
> = {
  tile: {
    title: "Laid like tile",
    body: "Pieces are cut and polished at a factory, then fixed to the slab with adhesive. It is fast. The joints stay visible, and one edge often sits a little proud of the next.",
    joint: "Visible",
    level: "Uneven",
  },
  site: {
    title: "Cut on site, polished in place",
    body: "Each piece is cut to its neighbour by hand, laid, and then the whole floor is ground and polished as one surface. The joint closes to a hairline and the levels run true.",
    joint: "Hairline",
    level: "True",
  },
};

// A chequer of two catalogue stones, both in their polished finish.
const STONES = [
  asset("/stone/limestone/4.webp"),
  asset("/stone/sandstone/4.webp"),
];
const COLS = 12;
const ROWS = 3;
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  // Small, fixed irregularities: how far each piece sits out of true when laid like tile.
  const turn = ((i * 37) % 7) - 3; // -3..3, tenths of a degree
  const lift = ((i * 53) % 5) - 2; // -2..2 px in the section
  return { col, row, src: STONES[(col + row) % 2], turn, lift };
});
const section = tiles.slice(0, COLS);

const move =
  "transition-[scale,rotate,translate] duration-[900ms] ease-[var(--ease-in-out)] motion-reduce:transition-none";

/**
 * The idea the company is built on, shown rather than described: one floor,
 * laid two ways. It opens laid like tile and closes every joint once, in a wave,
 * the first time it is seen. After that it only moves when asked.
 */
export function Joint() {
  const [mode, setMode] = useState<Mode>("tile");
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          if (!touched.current) setMode("site");
        }, 900);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const choose = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };

  const tile = mode === "tile";

  return (
    <div ref={ref}>
      <div
        role="img"
        aria-label={
          tile
            ? "Drawing of a chequered stone floor with a visible gap around every piece and edges at uneven heights"
            : "Drawing of a chequered stone floor with hairline joints and every piece level"
        }
        className="grid gap-x-8 gap-y-8 lg:grid-cols-[minmax(0,1fr)_13rem]"
      >
        <div>
          {/* Plan: the floor from above */}
          <div className="flex items-baseline justify-between">
            <span aria-hidden className="label text-on-slate-2">
              Plan
            </span>
            <span aria-hidden className="label num text-on-slate-2">
              Joint · <span className="text-on-slate">{copy[mode].joint}</span>
            </span>
          </div>
          <div className="mt-3 grid grid-cols-6 gap-px bg-slate sm:grid-cols-12">
            {tiles.map((t, i) => (
              <div
                key={i}
                className={`relative aspect-square overflow-hidden ${move} ${t.row === 2 ? "max-sm:hidden" : ""} ${t.col >= 6 ? "max-sm:hidden" : ""}`}
                style={
                  {
                    scale: tile ? 0.9 : 1,
                    rotate: tile ? `${t.turn / 10}deg` : "0deg",
                    transitionDelay: `${(t.col + t.row) * 28}ms`,
                  } as CSSProperties
                }
              >
                <Image
                  src={t.src}
                  alt=""
                  fill
                  sizes="120px"
                  unoptimized
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Section: the same floor cut through */}
          <div className="mt-8 flex items-baseline justify-between">
            <span aria-hidden className="label text-on-slate-2">
              Section
            </span>
            <span aria-hidden className="label num text-on-slate-2">
              Level · <span className="text-on-slate">{copy[mode].level}</span>
            </span>
          </div>
          <div aria-hidden className="mt-3">
            {/* a straightedge laid across the floor */}
            <div className="h-px bg-accent-on-slate" />
            <div className="flex h-9 items-end gap-px">
              {section.map((t, i) => (
                <div
                  key={i}
                  className={`h-6 flex-1 bg-[var(--dholpur-100)] ${move} ${t.col >= 6 ? "max-sm:hidden" : ""}`}
                  style={
                    {
                      scale: tile ? "0.9 1" : "1 1",
                      translate: tile ? `0 ${-3 - t.lift}px` : "0 0",
                      transitionDelay: `${t.col * 28}ms`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <div className="h-4 border-t border-joint-on-slate bg-[repeating-linear-gradient(135deg,transparent_0_7px,var(--c-joint-inverse)_7px_8px)]" />
          </div>
        </div>

        {/* Loupe: one joint, enlarged */}
        <div
          aria-hidden
          className="flex items-center gap-5 lg:flex-col lg:items-start lg:justify-center lg:gap-4"
        >
          <div className="relative size-28 shrink-0 overflow-hidden rounded-full border border-joint-on-slate lg:size-52">
            <div className="absolute inset-0 flex">
              <div
                className={`relative h-full flex-1 overflow-hidden ${move}`}
                style={{ translate: tile ? "-9% 0" : "0 0" }}
              >
                <Image
                  src={STONES[0]}
                  alt=""
                  fill
                  sizes="200px"
                  unoptimized
                  className="scale-[2.2] object-cover"
                />
              </div>
              <div
                className={`relative ms-px h-full flex-1 overflow-hidden ${move}`}
                style={{ translate: tile ? "9% 0" : "0 0" }}
              >
                <Image
                  src={STONES[1]}
                  alt=""
                  fill
                  sizes="200px"
                  unoptimized
                  className="scale-[2.2] object-cover"
                />
              </div>
            </div>
          </div>
          <p className="label text-on-slate-2">
            One joint,
            <br />
            enlarged
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
        <div
          role="group"
          aria-label="Laying method"
          className="flex h-fit w-fit border border-joint-on-slate"
        >
          {(["tile", "site"] as const).map((m) => {
            const Icon = m === "tile" ? LayoutGrid : Hammer;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => choose(m)}
                className="flex min-h-12 items-center gap-2.5 px-5 text-small transition-colors duration-150 aria-pressed:bg-on-slate aria-pressed:text-ink [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:aria-pressed:hover:bg-on-slate"
              >
                <Icon aria-hidden className="icon" />
                {m === "tile" ? "Laid like tile" : "Cut on site"}
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="max-w-[52ch]">
          <h3 className="font-serif text-subheading">{copy[mode].title}</h3>
          <p className="mt-2 text-on-slate-2">{copy[mode].body}</p>
        </div>
      </div>
    </div>
  );
}
