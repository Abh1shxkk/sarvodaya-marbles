"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  applications,
  families,
  familyBySlug,
  stoneById,
  stones,
  type Application,
  type FamilySlug,
  type Stone,
} from "@/content/stones";

type Props = {
  /** Limit the explorer to one family (family pages). */
  family?: FamilySlug;
};

const finishLabel = { natural: "Natural", polished: "Polished" } as const;

/**
 * The stone library. Filter by rock, by where the stone will go, or by name;
 * pick a stone to see it larger, switch its finish and start an enquiry about it.
 */
export function SpecimenExplorer({ family }: Props) {
  const params = useSearchParams();
  const initial = stoneById.get(params.get("stone") ?? "");
  const [selectedId, setSelectedId] = useState<string | null>(
    initial && (!family || initial.family === family) ? initial.id : null,
  );
  const [rock, setRock] = useState<FamilySlug | "all">(family ?? "all");
  const [use, setUse] = useState<Application | "any">("any");
  const [query, setQuery] = useState("");

  const pool = useMemo(
    () => (family ? stones.filter((s) => s.family === family) : stones),
    [family],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pool.filter((s) => {
      if (rock !== "all" && s.family !== rock) return false;
      if (use !== "any" && !familyBySlug.get(s.family)!.uses.includes(use))
        return false;
      if (
        q &&
        !`${s.name} ${s.family} ${s.finish ?? ""}`.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
  }, [pool, rock, use, query]);

  const selected = selectedId ? stoneById.get(selectedId) : undefined;
  const filtered =
    rock !== (family ?? "all") || use !== "any" || query.trim() !== "";
  const clear = () => {
    setRock(family ?? "all");
    setUse("any");
    setQuery("");
  };

  return (
    <div className="grid-12 items-start gap-y-10">
      <div className="col-span-12 lg:col-span-8">
        {/* Filters */}
        <div className="flex flex-col gap-5 pb-6">
          {!family && (
            <div
              role="group"
              aria-label="Kind of rock"
              className="-mx-1 flex flex-wrap"
            >
              {[{ slug: "all" as const, name: "All stone" }, ...families].map(
                (f) => (
                  <button
                    key={f.slug}
                    type="button"
                    aria-pressed={rock === f.slug}
                    onClick={() => setRock(f.slug)}
                    className="mx-1 min-h-11 border-b border-transparent px-2 text-small text-ink-2 transition-colors duration-150 aria-pressed:border-ink aria-pressed:text-ink [@media(hover:hover)]:hover:text-ink"
                  >
                    {f.name}
                  </button>
                ),
              )}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {!family && (
              <label className="block">
                <span className="label text-ink-2">Where will it go?</span>
                <select
                  className="field mt-2"
                  value={use}
                  onChange={(e) =>
                    setUse(e.target.value as Application | "any")
                  }
                >
                  <option value="any">Anywhere</option>
                  {applications.map((a) => (
                    <option key={a.value} value={a.value}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="block">
              <span className="label text-ink-2">Find a stone by name</span>
              <input
                type="search"
                className="field mt-2"
                placeholder="Kota Blue"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
            </label>
          </div>
          <p className="num text-caption text-ink-2" aria-live="polite">
            {results.length} of {pool.length} shown
            {filtered && (
              <>
                {" · "}
                <button type="button" className="link text-ink" onClick={clear}>
                  Clear filters
                </button>
              </>
            )}
          </p>
        </div>

        {/* Specimens */}
        {results.length > 0 ? (
          <ul className="grid grid-cols-3 gap-x-px gap-y-5 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6">
            {results.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={selectedId === s.id}
                  onClick={() => setSelectedId(s.id)}
                  className="group block w-full text-start"
                >
                  <span className="relative block aspect-square overflow-hidden bg-chip">
                    <Image
                      src={s.image}
                      alt=""
                      width={200}
                      height={200}
                      unoptimized
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {/* selection is a frame inside the stone, plus the pressed state */}
                    <span
                      aria-hidden
                      className="absolute inset-0 border-[3px] border-ink opacity-0 transition-opacity duration-150 group-aria-pressed:opacity-100"
                    />
                  </span>
                  <span className="mt-2 block pe-2 text-caption leading-snug text-ink group-aria-pressed:font-semibold">
                    {s.name}
                  </span>
                  {s.finish && (
                    <span className="block text-caption text-ink-3">
                      {finishLabel[s.finish]}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="joint-t joint-b py-14">
            <p className="font-serif text-subheading">
              {query.trim()
                ? `No stone matches “${query.trim()}”`
                : "No stone matches these filters"}
            </p>
            <p className="mt-2 max-w-[48ch] text-ink-2">
              The library shows what is in our printed catalogue. We source a
              good deal more than that, so it is worth asking.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn btn-line" onClick={clear}>
                Clear filters
              </button>
              <Link
                href={`/contact?topic=sourcing${query.trim() ? `&stone=${encodeURIComponent(query.trim())}` : ""}`}
                className="btn btn-solid"
              >
                Ask us to source it
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Detail */}
      <aside
        aria-label="Selected stone"
        className="col-span-12 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-4 lg:col-start-9 max-lg:sticky max-lg:bottom-0 max-lg:z-20 max-lg:-mx-[var(--margin)] max-lg:border-t max-lg:border-joint-strong max-lg:bg-paper max-lg:px-[var(--margin)] max-lg:py-3"
      >
        {selected ? (
          <Detail stone={selected} onSelect={setSelectedId} />
        ) : (
          <p className="joint-t text-small text-ink-2 max-lg:border-0 lg:py-6">
            Choose a stone to see it larger and ask about it.
          </p>
        )}
      </aside>
    </div>
  );
}

function Detail({
  stone,
  onSelect,
}: {
  stone: Stone;
  onSelect: (id: string) => void;
}) {
  const fam = familyBySlug.get(stone.family)!;
  const other = stone.pair ? stoneById.get(stone.pair) : undefined;
  const natural = stone.finish === "polished" ? other : stone;
  const polished = stone.finish === "polished" ? stone : other;
  const enquire = `/contact?topic=selection&stone=${encodeURIComponent(
    `${stone.name}${stone.finish ? ` (${stone.finish})` : ""}`,
  )}`;

  return (
    <div className="flex items-center gap-3 lg:block">
      <div className="w-14 shrink-0 lg:w-auto">
        <Image
          key={stone.id}
          src={stone.image}
          alt={`${stone.name}, ${fam.name.toLowerCase()}${stone.finish ? `, ${stone.finish}` : ""}`}
          width={200}
          height={200}
          unoptimized
          className="aspect-square w-full max-w-[200px] object-cover outline outline-1 -outline-offset-1 outline-black/10"
        />
      </div>
      <div className="min-w-0 flex-1 max-lg:flex max-lg:items-center max-lg:gap-3 lg:mt-5">
        <div className="min-w-0 flex-1">
          <p className="label text-ink-2 max-lg:hidden">
            <Link href={`/materials/${fam.slug}`} className="link">
              {fam.name}
            </Link>
            {" · "}
            {fam.rock}
          </p>
          <h2 className="font-serif text-[1.125rem] leading-tight max-lg:truncate lg:mt-2 lg:text-heading">
            {stone.name}
          </h2>

          {natural && polished && (
            <div
              role="group"
              aria-label="Finish"
              className="mt-1.5 flex w-fit border border-joint-strong lg:mt-3"
            >
              {[natural, polished].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={s.id === stone.id}
                  onClick={() => onSelect(s.id)}
                  className="min-h-9 px-3 text-caption transition-colors duration-150 aria-pressed:bg-ink aria-pressed:text-paper lg:min-h-11 lg:px-4"
                >
                  {finishLabel[s.finish!]}
                </button>
              ))}
            </div>
          )}

          <dl className="mt-5 text-small max-lg:hidden">
            <div className="joint-t flex gap-4 py-2.5">
              <dt className="w-24 shrink-0 text-ink-2">Suits</dt>
              <dd>
                {fam.uses
                  .map((u) =>
                    applications
                      .find((a) => a.value === u)!
                      .label.toLowerCase(),
                  )
                  .join(", ")}
              </dd>
            </div>
            <div className="joint-t joint-b flex gap-4 py-2.5">
              <dt className="w-24 shrink-0 text-ink-2">Care</dt>
              <dd>{fam.care}</dd>
            </div>
          </dl>
          <p className="mt-4 text-caption text-ink-3 max-lg:hidden">
            From our printed catalogue. Stone varies from block to block, so ask
            for a current sample before you specify.
          </p>
        </div>
        <Link
          href={enquire}
          className="btn btn-solid shrink-0 max-lg:min-h-11 max-lg:px-4 lg:mt-6"
        >
          <span className="lg:hidden">
            Ask<span className="sr-only"> about this stone</span>
          </span>
          <span className="max-lg:hidden">Ask about this stone</span>
        </Link>
      </div>
    </div>
  );
}
