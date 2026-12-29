import type { Metadata } from "next";
import Link from "next/link";
import {
  Arrow,
  CataloguePiece,
  EnquiryBand,
  PageHeader,
  Plate,
} from "@/components/bits";
import { inlayPanels } from "@/content/craft";
import { projectBySlug } from "@/content/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About: a stone company in New Delhi since 1989",
  description:
    "Sarvodaya was founded in New Delhi in 1989. Sarvodaya Marbles trades in natural stone; Sarvodaya Enterprises installs, fabricates, restores and maintains it with its own trained masons.",
  alternates: { canonical: "/about" },
};

const ladder = [
  {
    role: "Apprentice",
    note: "Learns on site, beside a mason, for up to three years.",
  },
  { role: "Mason", note: "Joins a team of ten, working under one supervisor." },
  { role: "Supervisor", note: "Answers for the work of his ten." },
  { role: "Foreman", note: "Runs three or four teams across a site." },
];

export default function About() {
  const rajvilas = projectBySlug.get("oberoi-rajvilas-jaipur")!;
  return (
    <>
      <PageHeader
        overline={`About · Since ${site.founded}`}
        title={<>We do not only supply stone. We answer for the floor.</>}
      >
        <p>
          Sarvodaya began in New Delhi in {site.founded}. It is run by its
          partners, {site.partners.join(" and ")}, who supervise the work
          themselves.
        </p>
      </PageHeader>

      <section aria-labelledby="story" className="joint-t">
        <div className="shell grid-12 items-start gap-y-12 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-6">
            <h2 id="story" className="font-serif text-heading">
              Old hands, new drawings.
            </h2>
            <div className="mt-6 max-w-[60ch] space-y-5 text-ink-2">
              <p>
                India has worked stone for as long as it has built. The skill
                has always lived in the hands of individual craftsmen, passed
                from one to the next, and for most of that time nobody organised
                it.
              </p>
              <p>
                Sarvodaya was set up to do that. We pair stonecutters who
                learned the trade the traditional way with engineers who draw
                every floor in CAD before a single piece is cut. Old patterns
                and new ones go through the same process, and both come out as
                floors that fit the room they were made for.
              </p>
              <p>
                We look after a project from the first idea to the last polish,
                and the partners stay close to it throughout. That is a large
                part of why the same clients have come back to us for years.
              </p>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-8 lg:col-span-5 lg:col-start-8">
            <Plate photo={rajvilas.photos[0]} number="Rajvilas, Jaipur" />
          </div>
        </div>
      </section>

      <section aria-labelledby="arms" className="theme-kota">
        <div className="shell grid-12 gap-y-10 py-20 md:py-28">
          <h2
            id="arms"
            className="col-span-12 font-serif text-title lg:col-span-4"
          >
            Two arms of one company.
          </h2>
          <div className="col-span-12 grid gap-px bg-joint sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            <article className="bg-paper py-6 sm:pe-8">
              <p className="label text-accent">Trading</p>
              <h3 className="mt-3 font-serif text-subheading">
                Sarvodaya Marbles
              </h3>
              <p className="mt-4 text-ink-2">
                Sources marble, granite and other natural stone from within
                India and abroad. Exports Indian granite, sandstone, slate,
                quartzite and marble. Holds a large and varied stock at the
                warehouse in Okhla.
              </p>
              <Link
                href="/materials"
                className="mt-4 inline-flex items-baseline gap-2 py-1 text-small font-medium"
              >
                <span className="link">Stone library</span> <Arrow />
              </Link>
            </article>
            <article className="bg-paper py-6 sm:ps-8">
              <p className="label text-accent">Service</p>
              <h3 className="mt-3 font-serif text-subheading">
                Sarvodaya Enterprises
              </h3>
              <p className="mt-4 text-ink-2">
                A project company and a complete service provider: installation,
                fabrication, restoration and maintenance, with design, sampling
                and site supervision in house.
              </p>
              <Link
                href="/craft"
                className="mt-4 inline-flex items-baseline gap-2 py-1 text-small font-medium"
              >
                <span className="link">Craft and method</span> <Arrow />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="people">
        <div className="shell grid-12 gap-y-12 py-20 md:py-28">
          <div className="col-span-12 lg:col-span-5">
            <p className="label text-ink-2">People</p>
            <h2 id="people" className="mt-4 font-serif text-title">
              A mason is trained, not hired.
            </h2>
            <div className="mt-6 max-w-[52ch] space-y-5 text-ink-2">
              <p>
                Most of our masons come from villages, with good hands and no
                experience of modern construction standards. We train them on
                site ourselves.
              </p>
              <p>
                The workforce is our own: architects, designers, CAD engineers,
                foremen, supervisors, masons and polishers. Keeping one
                supervisor to every ten workers is what lets us watch the detail
                on a large site.
              </p>
            </div>
          </div>
          <ol className="col-span-12 lg:col-span-6 lg:col-start-7">
            {ladder.map((step, n) => (
              <li
                key={step.role}
                className="joint-t grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-5 last:border-b last:border-joint sm:grid-cols-[2.5rem_11rem_minmax(0,1fr)]"
              >
                <span className="num pt-1.5 text-caption text-ink-3">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-subheading">{step.role}</span>
                <span className="col-start-2 text-small text-ink-2 sm:col-start-3 sm:pt-1">
                  {step.note}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="values" className="joint-t">
        <div className="shell grid-12 items-center gap-y-10 py-20 md:py-28">
          <ul
            className="col-span-12 grid grid-cols-3 gap-6 sm:col-span-8 lg:col-span-5"
            aria-label="Inlaid wall panels from the catalogue"
          >
            {inlayPanels.slice(0, 3).map((p) => (
              <li key={p.code}>
                <CataloguePiece piece={p} />
              </li>
            ))}
          </ul>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 id="values" className="font-serif text-heading">
              What we ask of ourselves.
            </h2>
            <p className="mt-5 max-w-[54ch] text-ink-2">
              Plain dealing with clients, and a clear account of what a job will
              cost and why. Hard work. A finished floor we are content to put
              our name to. Years of working for demanding architects and
              interior designers have set the standard, and everyone here is
              held to it.
            </p>
          </div>
        </div>
      </section>

      <EnquiryBand
        title="Come and see the stone."
        body="The warehouse and showroom are in Okhla, New Delhi. Call before you visit and one of us will walk you through the stock."
      />
    </>
  );
}
