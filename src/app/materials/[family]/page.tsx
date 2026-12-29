import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EnquiryBand, PageHeader } from "@/components/bits";
import { SpecimenExplorer } from "@/components/specimen-explorer";
import {
  applications,
  families,
  familyBySlug,
  stonesIn,
  type FamilySlug,
} from "@/content/stones";

export function generateStaticParams() {
  return families.map((f) => ({ family: f.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/materials/[family]">): Promise<Metadata> {
  const { family } = await params;
  const f = familyBySlug.get(family as FamilySlug);
  if (!f) return {};
  const names = stonesIn(f.slug)
    .filter((s) => s.finish !== "polished")
    .slice(0, 5)
    .map((s) => s.name)
    .join(", ");
  return {
    title: `${f.name}: ${names} and more`,
    description: `${f.name} from the Sarvodaya catalogue. ${f.oneLine} Where it works, how to care for it, and the stones we supply.`,
    alternates: { canonical: `/materials/${f.slug}` },
  };
}

export default async function FamilyPage({
  params,
}: PageProps<"/materials/[family]">) {
  const { family } = await params;
  const f = familyBySlug.get(family as FamilySlug);
  if (!f) notFound();
  const list = stonesIn(f.slug);
  const others = families.filter((x) => x.slug !== f.slug);

  return (
    <>
      <PageHeader
        overline={
          <>
            <Link href="/materials" className="link">
              Stone library
            </Link>{" "}
            / {f.rock} rock
          </>
        }
        title={f.name}
      >
        <p>{f.oneLine}</p>
      </PageHeader>

      <section aria-label={`About ${f.name.toLowerCase()}`} className="joint-t">
        <div className="shell grid-12 gap-y-12 py-14 md:py-20">
          <div className="col-span-12 max-w-[62ch] space-y-5 lg:col-span-6">
            {f.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="col-span-12 text-small lg:col-span-5 lg:col-start-8">
            {f.facts.map((fact) => (
              <div key={fact.label} className="joint-t flex gap-6 py-3">
                <dt className="w-32 shrink-0 text-ink-2">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            <div className="joint-t flex gap-6 py-3">
              <dt className="w-32 shrink-0 text-ink-2">Works well for</dt>
              <dd>
                {f.uses
                  .map((u) => applications.find((a) => a.value === u)!.label)
                  .join(", ")}
              </dd>
            </div>
            <div className="joint-t joint-b flex gap-6 py-3">
              <dt className="w-32 shrink-0 text-ink-2">Care</dt>
              <dd>{f.care}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="in-catalogue" className="joint-t">
        <div className="shell py-14 md:py-20">
          <h2 id="in-catalogue" className="font-serif text-heading">
            <span className="num">{list.length}</span> in the catalogue
          </h2>
          <div className="mt-8">
            <Suspense
              fallback={
                <p className="py-20 text-ink-2">Loading the catalogue…</p>
              }
            >
              <SpecimenExplorer family={f.slug} />
            </Suspense>
          </div>
        </div>
      </section>

      <nav aria-label="Other kinds of rock" className="theme-kota">
        <div className="shell flex flex-wrap items-baseline gap-x-10 gap-y-3 py-10">
          <span className="label text-ink-2">Other rock</span>
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/materials/${o.slug}`}
              className="link font-serif text-subheading"
            >
              {o.name}
            </Link>
          ))}
        </div>
      </nav>

      <EnquiryBand
        title={`Specifying ${f.name.toLowerCase()}?`}
        body="Send us the drawing and the quantity. We will tell you what is available now, what it costs and how long it takes to reach site."
      />
    </>
  );
}
