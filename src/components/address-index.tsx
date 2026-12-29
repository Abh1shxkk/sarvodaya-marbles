"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { clientList, projectBySlug } from "@/content/projects";

/**
 * The client list as an index. On a pointer device, resting on a project that
 * has photographs brings its plate up beside the list. On touch screens there
 * is no hover, so the page shows fixed plates instead (see the home page).
 */
export function AddressIndex() {
  const withPhotos = clientList.filter((c) => c.slug);
  const [activeSlug, setActiveSlug] = useState(withPhotos[1].slug!);

  return (
    <div className="grid-12 items-start gap-y-10">
      <ol className="col-span-12 lg:col-span-6">
        {clientList.map((c, n) => {
          const on = c.slug === activeSlug;
          const row = (
            <>
              <span className="num w-7 shrink-0 text-caption text-ink-3">
                {String(n + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-serif text-[1.3125rem] leading-tight">
                {c.name}
              </span>
              <span className="text-small text-ink-2">{c.place}</span>
              <span
                aria-hidden
                className={`arrow w-[1em] ${c.slug ? "" : "invisible"}`}
              >
                →
              </span>
            </>
          );
          return (
            <li key={`${c.name}-${c.place}`} className="joint-t last:joint-b">
              {c.slug ? (
                <Link
                  href={`/projects/${c.slug}`}
                  onMouseEnter={() => setActiveSlug(c.slug!)}
                  onFocus={() => setActiveSlug(c.slug!)}
                  className={`flex items-baseline gap-4 py-3.5 transition-[padding] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none ${on ? "lg:ps-3" : ""}`}
                >
                  {row}
                </Link>
              ) : (
                <div className="flex items-baseline gap-4 py-3.5 text-ink-2">
                  {row}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Pointer devices: one mount, the plates stacked inside it, cross-faded. */}
      <div
        aria-hidden
        className="relative col-span-5 col-start-8 hidden lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:block"
      >
        <div className="relative aspect-[4/3]">
          {withPhotos.map((c) => {
            const p = projectBySlug.get(c.slug!)!;
            const ph = p.photos[0];
            const on = c.slug === activeSlug;
            return (
              <figure
                key={c.slug}
                className={`plate absolute inset-0 flex flex-col justify-end transition-opacity duration-300 ease-out ${on ? "opacity-100" : "opacity-0"}`}
              >
                <div style={{ maxWidth: ph.w }}>
                  <Image
                    src={ph.src}
                    alt=""
                    width={ph.w}
                    height={ph.h}
                    unoptimized
                    className="max-h-[26rem] w-auto"
                  />
                </div>
                <figcaption className="mt-3 flex gap-4 text-caption text-ink-2">
                  <span className="shrink-0 text-ink-3">
                    {p.name}, {p.place}
                  </span>
                  <span>{ph.caption}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </div>
  );
}
