import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Suspense } from "react";
import { PageHeader } from "@/components/bits";
import { EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquire: stone sourcing, installation and custom stonework",
  description:
    "Write to Sarvodaya about sourcing natural stone, a hotel or residential project, inlay and mosaic, or restoration. Warehouse and showroom at Okhla Industrial Area, New Delhi.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHeader
        overline="Enquire"
        title={<>Tell us what you are building.</>}
      >
        <p>
          A drawing helps, and so does a rough area and a date. If you only have
          the name of a stone, start there.
        </p>
      </PageHeader>

      <section aria-label="Enquiry" className="joint-t">
        <div className="shell grid-12 items-start gap-y-16 py-14 md:py-20">
          <div className="col-span-12 lg:col-span-7">
            <Suspense
              fallback={<p className="text-ink-2">Loading the form…</p>}
            >
              <EnquiryForm />
            </Suspense>
          </div>

          <aside
            aria-label="Contact details"
            className="col-span-12 lg:col-span-4 lg:col-start-9"
          >
            <h2 className="label flex items-center gap-2 text-ink-2">
              <MapPin aria-hidden className="icon" />
              {site.address.label}
            </h2>
            <address className="mt-4 font-serif text-subheading not-italic">
              {site.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a
              className="link mt-2 inline-block py-1 text-small"
              href={site.address.mapUrl}
              rel="noreferrer"
              target="_blank"
            >
              Open in Google Maps (new tab)
            </a>

            <dl className="mt-10 text-small">
              <div className="joint-t py-4">
                <dt className="label flex items-center gap-2 text-ink-2">
                  <Phone aria-hidden className="icon" />
                  Telephone
                </dt>
                <dd className="mt-2">
                  <a
                    className="link num font-serif text-subheading"
                    href={site.phone.href}
                  >
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div className="joint-t py-4">
                <dt className="label flex items-center gap-2 text-ink-2">
                  <MessageCircle aria-hidden className="icon" />
                  WhatsApp
                </dt>
                <dd className="mt-2">
                  <a
                    className="link"
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Message {site.whatsapp.display} (new tab)
                  </a>
                </dd>
              </div>
              <div className="joint-t joint-b py-4">
                <dt className="label flex items-center gap-2 text-ink-2">
                  <Mail aria-hidden className="icon" />
                  Partners
                </dt>
                {site.emails.map((e) => (
                  <dd key={e.address} className="mt-3">
                    <span className="block">{e.name}</span>
                    <a
                      className="link break-all text-ink-2"
                      href={`mailto:${e.address}`}
                    >
                      {e.address}
                    </a>
                  </dd>
                ))}
              </div>
            </dl>
            <p className="mt-6 text-caption text-ink-3">
              Call before visiting the warehouse, so that someone is there to
              show you the stock.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
