import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EnquiryBand, PageHeader } from "@/components/bits";
import { SpecimenExplorer } from "@/components/specimen-explorer";
import { families, imported, stones } from "@/content/stones";

export const metadata: Metadata = {
  title: "Stone library: marble, granite, sandstone, slate and more",
  description:
    "Browse the Sarvodaya catalogue of Indian natural stone: granite, marble, sandstone, limestone, slate and quartzite, in natural and polished finishes. Filter by rock or by where the stone will go.",
  alternates: { canonical: "/materials" },
};

export default function Materials() {
  return (
    <>
      <PageHeader
        overline="The stone library"
        title={<>Start with the rock. Then look at the stone.</>}
      >
        <p>
          {stones.length} swatches from our catalogue of Indian stone, most of
          them named for the place they come from. Choose one to see it larger,
          compare its finishes and ask us about it.
        </p>
      </PageHeader>

      <section aria-label="Catalogue" className="joint-t">
        <div className="shell py-10 md:py-14">
          <Suspense
            fallback={
              <p className="py-20 text-ink-2">Loading the catalogue…</p>
            }
          >
            <SpecimenExplorer />
          </Suspense>
        </div>
      </section>

      <section aria-labelledby="by-rock" className="theme-kota">
        <div className="shell grid-12 gap-y-10 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-4">
            <p className="label text-ink-2">By kind of rock</p>
            <h2 id="by-rock" className="mt-4 font-serif text-heading">
              How it formed decides how it behaves.
            </h2>
            <p className="mt-5 max-w-[40ch] text-ink-2">
              Hardness, porosity and how a stone meets acid all follow from its
              geology. Each page sets out what the rock is good at, and what to
              keep it away from.
            </p>
          </div>
          <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
            {families.map((f) => (
              <li key={f.slug} className="joint-t last:joint-b">
                <Link
                  href={`/materials/${f.slug}`}
                  className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[10rem_minmax(0,1fr)]"
                >
                  <span className="font-serif text-subheading">{f.name}</span>
                  <span className="text-small text-ink-2">
                    <span className="text-ink">{f.rock}.</span> {f.oneLine}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="imported">
        <div className="shell grid-12 gap-y-10 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-5">
            <p className="label text-ink-2">Imported stone</p>
            <h2 id="imported" className="mt-4 font-serif text-title">
              And from further away.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="text-lede text-ink-2">
              We import through long-standing relationships with suppliers in{" "}
              {imported.origins.slice(0, -1).join(", ")} and{" "}
              {imported.origins.at(-1)}, and hold stock at our warehouse in New
              Delhi. Every slab is inspected in person before we buy it.
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
              {imported.stones.map((name) => (
                <li
                  key={name}
                  className="joint-t py-3 font-serif text-[1.25rem] leading-tight"
                >
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-caption text-ink-3">
              Stock changes with each shipment. Ask what is in the warehouse
              now.
            </p>
          </div>
        </div>
      </section>

      <EnquiryBand
        title="Not sure which stone?"
        body="Tell us where it is going, what will be spilled on it and how much light it gets. We will suggest two or three and send samples."
      />
    </>
  );
}
