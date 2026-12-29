import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow, CataloguePiece, EnquiryBand, Plate } from "@/components/bits";
import { Joint } from "@/components/joint";
import { Reveal } from "@/components/reveal";
import { AddressIndex } from "@/components/address-index";
import { BigDrift } from "@/components/big-drift";
import { HeroInlay } from "@/components/hero-inlay";
import { mosaicMedallions } from "@/content/craft";
import { projectBySlug } from "@/content/projects";
import { families, imported, stoneById, stonesIn } from "@/content/stones";
import { site } from "@/lib/site";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

// Stones whose catalogue name is a place name.
const atlas = [
  "limestone-kota-blue",
  "limestone-jaisalmer-yellow",
  "marble-udaipur-green",
  "sandstone-dholpur-beige",
  "granite-jhansi-red",
  "slate-deoli-green",
  "sandstone-red-agra",
  "granite-vizag-blue",
  "marble-bidasar-brown",
  "quartzite-himachal-black",
  "granite-raniwara-yellow",
  "sandstone-chocolate-mandana",
  "granite-kashmere-white",
  "limestone-kota-brown",
  "granite-shivakasi",
  "sandstone-dholpur-pink",
].map((id) => stoneById.get(id)!);

export default function Home() {
  const amarvilas = projectBySlug.get("oberoi-amarvilas-agra")!;
  const udaivilas = projectBySlug.get("oberoi-udaivilas-udaipur")!;
  const imperial = projectBySlug.get("the-imperial-new-delhi")!;

  return (
    <>
      {/* 1. Opening: the company's own sentence, set into a floor of its own stone. */}
      <section aria-labelledby="opening">
        <HeroInlay>
          <div className="flex h-full flex-col justify-between gap-12 py-12 ps-[var(--edge)] pe-[var(--margin)] md:py-14 md:pe-12 lg:py-16 lg:pe-16">
            <p className="label enter text-ink-2 max-md:max-w-[11.5rem] max-md:pe-2">
              Natural stone · New Delhi · Since {site.founded}
            </p>
            <div>
              <h1
                id="opening"
                className="enter font-serif text-display"
                style={i(1)}
              >
                The art of working with a highly <em>inconsistent</em> material.
              </h1>
              <div
                className="enter mt-8 grid gap-8 lg:mt-10 xl:grid-cols-[minmax(0,34rem)_auto] xl:items-end xl:justify-between"
                style={i(2)}
              >
                <p className="max-w-[34rem] text-lede text-ink-2">
                  No two slabs of stone are alike, and no quarry repeats itself.
                  Sarvodaya has spent more than three decades learning how to
                  choose stone, and how to lay it so that the joints all but
                  disappear.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/materials" className="btn btn-solid">
                    Explore the stone
                  </Link>
                  <Link href="/projects" className="btn btn-line">
                    See the work
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </HeroInlay>
      </section>

      {/* 2. Two trades under one name. */}
      <section aria-labelledby="two-trades" className="joint-t">
        <div className="shell grid-12 gap-y-12 py-20 md:py-32">
          <div className="col-span-12 lg:col-span-4">
            <p className="label text-ink-2">The company</p>
            <h2 id="two-trades" className="mt-4 font-serif text-heading">
              One name,
              <br />
              two trades.
            </h2>
          </div>
          <div className="col-span-12 grid gap-px bg-joint sm:grid-cols-2 lg:col-span-8">
            {[
              {
                name: "Sarvodaya Marbles",
                role: "The trading arm",
                body: `We export granite, sandstone, limestone, slate, quartzite and marble from Indian quarries, and import stone from ${imported.origins.slice(0, -1).join(", ")} and ${imported.origins.at(-1)}. Every imported slab is inspected in person before it carries our name.`,
                href: "/materials",
                cta: "The stone library",
              },
              {
                name: "Sarvodaya Enterprises",
                role: "The service arm",
                body: "We install, fabricate, restore and maintain stone, from the first drawing to the final polish. Our own masons do the work, trained by us and supervised on site.",
                href: "/craft",
                cta: "How we work",
              },
            ].map((arm) => (
              <article
                key={arm.name}
                className="flex flex-col bg-paper py-8 sm:px-8 sm:first:ps-0 lg:py-2"
              >
                <p className="label text-accent">{arm.role}</p>
                <h3 className="mt-3 font-serif text-subheading">{arm.name}</h3>
                <p className="mt-4 flex-1 text-ink-2">{arm.body}</p>
                <Link
                  href={arm.href}
                  className="mt-5 inline-flex w-fit items-baseline gap-2 py-1 text-small font-medium"
                >
                  <span className="link">{arm.cta}</span> <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The joint: the one idea the company is built on. */}
      <section
        aria-labelledby="paper-thin"
        className="on-slate bg-slate text-on-slate"
      >
        <div className="shell py-20 md:py-32">
          <div className="grid-12 gap-y-8">
            <p className="label col-span-12 text-on-slate-2">The method</p>
            <h2 id="paper-thin" className="col-span-12 font-serif text-mega">
              Paper-thin.
            </h2>
            <p className="col-span-12 max-w-[44ch] text-lede text-on-slate-2 lg:col-span-5 lg:col-start-8">
              That is the joint we work to. You cannot get there with stone that
              arrives cut to size. You get there by cutting it in the room.
            </p>
          </div>
          <div className="mt-14 md:mt-20">
            <Joint />
          </div>
          <figure className="grid-12 mt-20 border-t border-joint-on-slate pt-10 md:mt-28">
            <blockquote className="col-span-12 font-serif text-heading lg:col-span-8">
              “Had the lowest bidder built the Taj Mahal, it would not be the
              building it is.”
            </blockquote>
            <figcaption className="col-span-12 mt-6 text-small text-on-slate-2 lg:col-span-3 lg:col-start-10 lg:mt-2">
              From our own notes on method. The slower way costs more, and we
              would rather say so at the start.
              <Link
                href="/craft#method"
                className="mt-4 flex w-fit items-baseline gap-2 font-medium text-on-slate"
              >
                <span className="link">The four steps</span> <Arrow />
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Addresses: the client list as an index, with three plates from the archive. */}
      <section aria-labelledby="addresses">
        <div className="shell py-20 md:py-32">
          <div className="grid-12 gap-y-6">
            <p className="label col-span-12 text-ink-2">Where it is laid</p>
            <h2
              id="addresses"
              className="col-span-12 font-serif text-title lg:col-span-8"
            >
              Our clients are better known than we are.
            </h2>
            <p className="col-span-12 max-w-[46ch] text-ink-2 lg:col-span-4 lg:self-end">
              Most of our work is underfoot in hotels. Guests walk across it
              without a second thought, which is the point.
            </p>
          </div>

          <div className="mt-14 md:mt-20">
            <AddressIndex />
          </div>

          {/* Touch screens have no hover, so they get three fixed plates instead. */}
          <div className="mt-12 grid grid-cols-2 items-start gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:hidden">
            <Plate
              photo={amarvilas.photos[0]}
              number="Amarvilas, Agra"
              crop="4/3"
              className="col-span-2 sm:col-span-1"
            />
            <Plate
              photo={udaivilas.photos[0]}
              number="Udaivilas, Udaipur"
              crop="4/3"
            />
            <Plate
              photo={imperial.photos[0]}
              number="The Imperial, New Delhi"
              crop="4/3"
            />
          </div>

          <p className="mt-10 max-w-[70ch] text-caption text-ink-3">
            Names as they stood when each project was carried out. Photographs
            are from the Sarvodaya archive and are shown at the size they
            survive in.
          </p>
        </div>
      </section>

      {/* 5. An atlas: the stones that carry a place in their name. */}
      <section aria-labelledby="atlas" className="theme-jaisalmer">
        <div className="shell py-20 md:py-32">
          <div className="grid-12 gap-y-6">
            <p className="label col-span-12 text-ink-2">The stone library</p>
            <h2
              id="atlas"
              className="col-span-12 font-serif text-title lg:col-span-7"
            >
              Much of our stone is named for a place.
            </h2>
            <p className="col-span-12 max-w-[44ch] text-ink-2 lg:col-span-4 lg:col-start-9 lg:self-end">
              Read the catalogue aloud and it sounds like a map of India. These
              are sixteen of the ninety-two faces in the library.
            </p>
          </div>

          <ul className="mt-14 flex flex-wrap items-baseline gap-x-[0.9em] gap-y-[0.35em] font-serif text-[clamp(1.75rem,1.1rem+2.9vw,3.75rem)] leading-[1.15] tracking-[-0.025em] md:mt-20">
            {atlas.map((s, n) => (
              <li key={s.id} className="flex items-baseline">
                <Link
                  href={`/materials/${s.family}?stone=${s.id}`}
                  className="group inline-flex items-baseline gap-[0.3em]"
                >
                  <Image
                    src={s.image}
                    alt=""
                    width={200}
                    height={200}
                    unoptimized
                    className="size-[0.72em] translate-y-[0.04em] object-cover"
                  />
                  <span
                    className={`${n % 3 === 1 ? "italic" : ""} underline decoration-transparent decoration-1 underline-offset-[0.14em] transition-[text-decoration-color] duration-150 [@media(hover:hover)]:group-hover:decoration-current`}
                  >
                    {s.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Pattern: the decorative work. */}
      <section aria-labelledby="pattern">
        <div className="shell py-20 md:py-32">
          <div className="grid-12 gap-y-6">
            <p className="label col-span-12 text-ink-2">
              Inlay, mosaic, pattern
            </p>
            <h2
              id="pattern"
              className="col-span-12 font-serif text-title lg:col-span-8"
            >
              People have decorated the ground beneath their feet for as long as
              they have had floors.
            </h2>
          </div>
          <ul className="mt-14 grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4 md:mt-20 lg:grid-cols-7">
            {mosaicMedallions.slice(0, 7).map((p, n) => (
              <Reveal
                as="li"
                key={p.code}
                index={n % 4}
                className={n >= 6 ? "max-lg:hidden" : ""}
              >
                <CataloguePiece piece={p} />
              </Reveal>
            ))}
          </ul>
          <div className="grid-12 mt-14 gap-y-6">
            <p className="col-span-12 max-w-[56ch] text-ink-2 md:col-span-7">
              Floor medallions from our catalogue, each assembled from hand-cut
              stone. We also make pietra dura inlay in coloured and
              semi-precious stone, borders, tumbled stone and stone parquet, to
              our patterns or to yours.
            </p>
            <div className="col-span-12 md:col-span-4 md:col-start-9 md:justify-self-end">
              <Link href="/craft" className="btn btn-line">
                The decorative work <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* The six kinds of rock as one oversized line of links, drifting with the scroll. */}
      <BigDrift
        title="Six kinds of rock"
        items={families.map((f) => {
          const list = stonesIn(f.slug);
          return {
            label: f.name,
            href: `/materials/${f.slug}`,
            image: list[Math.min(2, list.length - 1)].image,
            count: list.length,
          };
        })}
      />

      <EnquiryBand />
    </>
  );
}
