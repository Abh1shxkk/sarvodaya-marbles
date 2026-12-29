import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, EnquiryBand, PageHeader } from "@/components/bits";
import { clientList, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects: stone floors for India's leading hotels",
  description:
    "Stonework by Sarvodaya at The Oberoi Amarvilas, Udaivilas and Rajvilas, The Imperial New Delhi, Trident Gurgaon and other hotels and institutions across India.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <>
      <PageHeader
        overline="Projects"
        title={<>Most of our work is in hotels you may have stayed in.</>}
      >
        <p>
          Five-star hotels ask for the highest standard of finish on the
          tightest programme. The Oberoi Group and The Imperial have been
          clients for many years.
        </p>
      </PageHeader>

      <section aria-label="Projects with photographs" className="joint-t">
        <ul className="shell">
          {projects.map((p, n) => {
            const lead = p.photos[0];
            const flip = false;
            return (
              <li key={p.slug} className="joint-b">
                <Link
                  href={`/projects/${p.slug}`}
                  className="group grid-12 items-end gap-y-6 py-12 md:py-16"
                >
                  <div
                    className={`col-span-12 md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}
                  >
                    <p className="label num text-ink-3">
                      {String(n + 1).padStart(2, "0")} · {p.type} · {p.place}
                    </p>
                    <h2 className="mt-4 font-serif text-title">{p.name}</h2>
                    <p className="mt-4 max-w-[40ch] text-ink-2">{p.summary}</p>
                    <span className="mt-6 inline-flex items-baseline gap-2 text-small font-medium">
                      <span className="link">Read the project</span> <Arrow />
                    </span>
                  </div>
                  <div
                    className={`plate col-span-12 md:col-span-6 ${flip ? "md:order-1" : "md:col-start-7"}`}
                  >
                    <div
                      className={`zoom-frame ${flip ? "" : "md:ms-auto"}`}
                      style={{ maxWidth: Math.min(lead.w, 640) }}
                    >
                      <Image
                        src={lead.src}
                        alt={lead.alt}
                        width={lead.w}
                        height={lead.h}
                        unoptimized
                        priority={n === 0}
                      />
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="client-list" className="theme-agra">
        <div className="shell grid-12 gap-y-10 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-4">
            <p className="label text-ink-2">Client list</p>
            <h2 id="client-list" className="mt-4 font-serif text-heading">
              Where we have worked.
            </h2>
            <p className="mt-5 max-w-[40ch] text-small text-ink-2">
              Hotels are listed under the names they carried when we worked on
              them. Several have since been renamed.
            </p>
          </div>
          <ul className="col-span-12 grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {clientList.map((c) => (
              <li key={`${c.name}-${c.place}`} className="joint-t py-3.5">
                <span className="block font-serif text-[1.25rem] leading-tight">
                  {c.name}, {c.place}
                </span>
                {c.group && (
                  <span className="mt-1 block text-caption text-ink-2">
                    {c.group}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryBand
        title="Planning a hotel, or a house?"
        body="We work with architects and interior designers from the drawing stage. The earlier we see the floor plan, the fewer compromises the stone has to make."
      />
    </>
  );
}
