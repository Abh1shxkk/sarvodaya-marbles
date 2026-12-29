import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, EnquiryBand, PageHeader, Plate } from "@/components/bits";
import { projectBySlug, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug.get(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.place}: stonework by Sarvodaya`,
    description: `${p.summary} Photographs from the Sarvodaya archive.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      images: [
        {
          url: p.photos[0].src,
          width: p.photos[0].w,
          height: p.photos[0].h,
          alt: p.photos[0].alt,
        },
      ],
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = projectBySlug.get(slug);
  if (!p) notFound();
  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const [lead, ...rest] = p.photos;

  return (
    <>
      <PageHeader
        overline={
          <>
            <Link href="/projects" className="link">
              Projects
            </Link>{" "}
            / {p.type}
          </>
        }
        title={p.name}
      >
        <p>{p.summary}</p>
      </PageHeader>

      <article className="joint-t">
        <div className="shell grid-12 items-start gap-y-12 py-14 md:py-20">
          <dl className="col-span-12 text-small lg:col-span-3">
            {[
              ["Place", p.place],
              ["Client", p.group],
              ["Building", p.type],
              ["By", "Sarvodaya Enterprises"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="joint-t flex gap-6 py-3 last:border-b last:border-joint"
              >
                <dt className="w-20 shrink-0 text-ink-2">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Plate photo={lead} number="01" priority />
            <div className="mt-12 max-w-[62ch] space-y-5">
              {p.about.map((t) => (
                <p key={t} className="text-lede">
                  {t}
                </p>
              ))}
              <h2 className="label pt-6 text-ink-2">The stonework</h2>
              <p>{p.stonework}</p>
            </div>

            {rest.length > 0 && (
              <div className="mt-14 grid grid-cols-1 items-start gap-x-8 gap-y-10 sm:grid-cols-2">
                {rest.map((ph, n) => (
                  <Plate
                    key={ph.src}
                    photo={ph}
                    number={String(n + 2).padStart(2, "0")}
                    className={n % 2 === 1 ? "sm:mt-20" : ""}
                  />
                ))}
              </div>
            )}

            <p className="mt-14 max-w-[62ch] border-t border-joint pt-4 text-caption text-ink-3">
              Photographs from the Sarvodaya archive, shown at the size they
              survive in. For drawings and details of this project, please ask.
            </p>
          </div>
        </div>
      </article>

      <nav aria-label="Next project" className="joint-t">
        <Link
          href={`/projects/${next.slug}`}
          className="shell group flex items-baseline justify-between gap-8 py-10 md:py-14"
        >
          <span>
            <span className="label block text-ink-2">Next project</span>
            <span className="mt-3 block font-serif text-title">
              {next.name}
            </span>
          </span>
          <Arrow />
        </Link>
      </nav>

      <EnquiryBand />
    </>
  );
}
