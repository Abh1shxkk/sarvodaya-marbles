import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Image from "next/image";
import { Gem, Hammer, PencilRuler, Ruler } from "lucide-react";
import type { CSSProperties } from "react";
import { CataloguePiece, EnquiryBand, PageHeader } from "@/components/bits";
import { Joint } from "@/components/joint";
import { Reveal } from "@/components/reveal";
import {
  floorTypes,
  inlayBorders,
  inlayPanels,
  inlayTableTops,
  method,
  mosaicBorders,
  mosaicMedallions,
  tumbled,
} from "@/content/craft";

export const metadata: Metadata = {
  title: "Craft: pietra dura inlay, mosaic and hand-laid stone floors",
  description:
    "How Sarvodaya makes a stone floor: drawn in CAD, mocked up at full size, cut by hand on site and polished in place. Pietra dura inlay, mosaic medallions, borders and tumbled stone.",
  alternates: { canonical: "/craft" },
};

// Drawing, mock-up, cutting, polishing.
const stepIcons = [PencilRuler, Ruler, Hammer, Gem];

export default function Craft() {
  return (
    <>
      <PageHeader
        overline="Craft"
        title={<>Stone is cut once. We measure for a long time first.</>}
      >
        <p>
          Sarvodaya Enterprises installs, fabricates, restores and maintains
          stone. This is how a floor is made, and the decorative work we are
          asked for most.
        </p>
      </PageHeader>

      {/* Method */}
      <section
        id="method"
        aria-labelledby="method-title"
        className="on-slate scroll-mt-0 bg-slate text-on-slate"
      >
        <div className="shell py-20 md:py-28">
          <div className="grid-12 gap-y-6">
            <p className="label col-span-12 text-on-slate-2">Method</p>
            <h2
              id="method-title"
              className="col-span-12 font-serif text-title lg:col-span-7"
            >
              Four steps, in this order, every time.
            </h2>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((step, n) => {
              const Icon = stepIcons[n];
              return (
                <li
                  key={step.title}
                  className="border-t border-joint-on-slate pt-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="label num text-accent-on-slate">
                      Step {n + 1}
                    </span>
                    <Icon
                      aria-hidden
                      className="size-6 text-on-slate-2"
                      strokeWidth={1.25}
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-subheading">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-small text-on-slate-2">{step.body}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-20 md:mt-28">
            <h3 className="mb-10 max-w-[24ch] font-serif text-heading">
              What the last two steps buy you
            </h3>
            <Joint />
          </div>
        </div>
      </section>

      {/* Inlay */}
      <section id="inlay" aria-labelledby="inlay-title">
        <div className="shell py-20 md:py-28">
          <div className="grid-12 gap-y-8">
            <p className="label col-span-12 text-ink-2">Pietra dura</p>
            <h2
              id="inlay-title"
              className="col-span-12 font-serif text-title lg:col-span-6"
            >
              Flowers that do not fade.
            </h2>
            <div className="col-span-12 max-w-[58ch] space-y-5 text-ink-2 lg:col-span-5 lg:col-start-8">
              <p>
                The Mughals loved gardens, and they brought them indoors. The
                flowers they planted outside were cut from coloured stone and
                set into marble walls, where they have outlasted every garden.
              </p>
              <p>
                Inlay is still made the same way. Each piece of stone is chosen
                for its colour, shaped by hand, fitted into a recess cut to
                match it and polished flush. Our craftsmen work in coloured and
                semi-precious stone, for floors, walls and table tops.
              </p>
            </div>
          </div>

          <Reveal as="figure" className="mt-14 md:mt-20">
            <Image
              src={asset("/heritage/khas-mahal-2400.webp")}
              unoptimized
              alt="A marble wall in the Khas Mahal at Agra Fort, carved and inlaid with flowering plants set in cusped niches"
              width={2400}
              height={1554}
              sizes="(min-width: 1600px) 1472px, 92vw"
              className="h-auto w-full outline outline-1 -outline-offset-1 outline-black/10"
            />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-x-8 gap-y-1 text-caption text-ink-2">
              <span>
                For reference: seventeenth-century stonework in the Khas Mahal,
                Agra Fort. This is the tradition our inlay comes from, not our
                work.
              </span>
              <span className="text-ink-3">
                Photograph:{" "}
                <a
                  className="link"
                  href="https://commons.wikimedia.org/wiki/File:Agra_-_Agra_Fort_05.jpg"
                >
                  P. Hughes, CC BY 4.0
                </a>
              </span>
            </figcaption>
          </Reveal>

          <h3 className="label mt-20 text-ink-2">Table tops</h3>
          <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {inlayTableTops.map((p) => (
              <li key={p.code}>
                <CataloguePiece piece={p} />
              </li>
            ))}
          </ul>

          <h3 className="label mt-16 text-ink-2">
            Wall panels and inlaid tiles
          </h3>
          <ul className="mt-6 grid grid-cols-3 gap-x-6 gap-y-8 lg:grid-cols-6">
            {inlayPanels.map((p) => (
              <li key={p.code}>
                <CataloguePiece piece={p} />
              </li>
            ))}
          </ul>

          <h3 className="label mt-16 text-ink-2">Borders</h3>
          <ul className="mt-6 grid grid-cols-3 gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
            {inlayBorders.map((p) => (
              <li key={p.code}>
                <CataloguePiece piece={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mosaic */}
      <section
        id="mosaic"
        aria-labelledby="mosaic-title"
        className="theme-jaisalmer"
      >
        <div className="shell py-20 md:py-28">
          <div className="grid-12 gap-y-8">
            <p className="label col-span-12 text-ink-2">Mosaic</p>
            <h2
              id="mosaic-title"
              className="col-span-12 font-serif text-title lg:col-span-6"
            >
              A centre for the room.
            </h2>
            <p className="col-span-12 max-w-[52ch] text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">
              A medallion gives a lobby or a hall somewhere to begin. Ours are
              assembled from small pieces of cut stone. The catalogue patterns
              below are a starting point: we also work from your drawing.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
            {mosaicMedallions.map((p, n) => (
              <Reveal as="li" key={p.code} index={n % 7}>
                <CataloguePiece piece={p} />
              </Reveal>
            ))}
          </ul>
          <h3 className="label mt-16 text-ink-2">Mosaic borders</h3>
          <ul className="mt-6 grid grid-cols-3 gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-7">
            {mosaicBorders.map((p) => (
              <li key={p.code}>
                <CataloguePiece piece={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tumbled */}
      <section id="tumbled" aria-labelledby="tumbled-title">
        <div className="shell py-20 md:py-28">
          <div className="grid-12 gap-y-8">
            <p className="label col-span-12 text-ink-2">Tumbled stone</p>
            <h2
              id="tumbled-title"
              className="col-span-12 font-serif text-title lg:col-span-6"
            >
              Edges worn soft on purpose.
            </h2>
            <p className="col-span-12 max-w-[52ch] text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">
              Small pieces of slate, sandstone and marble are tumbled until the
              corners round off, then mounted in sheets. The result looks
              settled from the day it is laid, and it grips well underfoot in
              bathrooms and around pools.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
            {tumbled.map((p) => (
              <li key={p.code}>
                <CataloguePiece piece={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we make */}
      <section aria-labelledby="floors-title" className="joint-t">
        <div className="shell grid-12 gap-y-10 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-5">
            <p className="label text-ink-2">Floors we make</p>
            <h2 id="floors-title" className="mt-4 font-serif text-heading">
              In any natural stone, to our pattern or yours.
            </h2>
            <p className="mt-5 max-w-[44ch] text-ink-2">
              Catalogue codes are shown under each piece. Quote the code when
              you write to us, or send a drawing.
            </p>
          </div>
          <ul className="col-span-12 lg:col-span-6 lg:col-start-7">
            {floorTypes.map((t, n) => (
              <li
                key={t}
                className="joint-t flex items-baseline gap-5 py-3.5 last:border-b last:border-joint"
                style={{ "--i": n } as CSSProperties}
              >
                <span className="font-serif text-subheading">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryBand
        title="Have a pattern in mind?"
        body="Send a sketch, a photograph or a catalogue code. We will draw it up, make a sample and price it."
      />
    </>
  );
}
