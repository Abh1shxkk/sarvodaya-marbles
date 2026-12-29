import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Grid3x3, Mountain, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import type { Photo } from "@/content/projects";
import type { Piece } from "@/content/craft";

export function Arrow() {
  return <ArrowRight aria-hidden className="arrow icon self-center" />;
}

/** Page opening: an overline, a large serif title and an optional standfirst on a shared grid. */
export function PageHeader({
  overline,
  title,
  children,
}: {
  overline: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="shell grid-12 gap-y-8 pb-14 pt-14 md:pb-20 md:pt-24">
      <p className="label enter col-span-12 text-ink-2">{overline}</p>
      <h1
        className="enter col-span-12 font-serif text-title lg:col-span-9"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        {title}
      </h1>
      {children && (
        <div
          className="enter col-span-12 max-w-[60ch] text-lede text-ink-2 md:col-span-8 lg:col-span-6 lg:col-start-7"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          {children}
        </div>
      )}
    </header>
  );
}

/**
 * A photograph from the archive, never drawn larger than the file itself.
 * The originals are small, so the layout gives them a mount and a caption
 * instead of stretching them across the page. `crop` trims a plate to a shared
 * shape so that two can sit side by side on one line.
 */
export function Plate({
  photo,
  number,
  priority,
  crop,
  className = "",
}: {
  photo: Photo;
  number?: string;
  priority?: boolean;
  crop?: "4/3" | "1/1";
  className?: string;
}) {
  return (
    <figure className={`plate ${className}`} style={{ maxWidth: photo.w }}>
      <div
        className="zoom-frame"
        style={crop ? { aspectRatio: crop } : undefined}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          unoptimized
          priority={priority}
          className={crop ? "h-full! object-cover" : ""}
        />
      </div>
      <figcaption className="mt-3 text-caption text-ink-2">
        {number && <span className="block text-ink">{number}</span>}
        <span>{photo.caption}</span>
      </figcaption>
    </figure>
  );
}

/** A catalogue piece, cut out from its white ground so it sits on the paper. */
export function CataloguePiece({
  piece,
  className = "",
}: {
  piece: Piece;
  className?: string;
}) {
  return (
    <figure className={`flex h-full flex-col justify-end ${className}`}>
      <Image
        src={piece.image}
        alt={piece.alt}
        width={piece.w}
        height={piece.h}
        unoptimized
        className="h-auto w-full"
        style={{ maxWidth: piece.w / 2 }}
      />
      <figcaption className="label num mt-3 text-ink-3">
        {piece.code}
      </figcaption>
    </figure>
  );
}

/** The closing band on every page: three ways in, one destination. */
export function EnquiryBand({
  title = "Bring us a drawing.",
  body = "Or a room, or only the name of a stone. Tell us what you are building and we will tell you what it will take.",
}: {
  title?: string;
  body?: string;
}) {
  const paths = [
    {
      href: "/contact?topic=sourcing",
      label: "Source stone",
      note: "Indian and imported, by the slab or the shipment",
      Icon: Mountain,
    },
    {
      href: "/contact?topic=custom",
      label: "Commission a floor",
      note: "Inlay, mosaic, medallions and pattern",
      Icon: Grid3x3,
    },
    {
      href: "/contact?topic=restoration",
      label: "Restore or maintain",
      note: "Stone that is already laid",
      Icon: Sparkles,
    },
  ];
  return (
    <section aria-labelledby="enquiry-band" className="marble joint-t">
      <div className="shell grid-12 gap-y-12 py-20 md:py-32">
        <div className="col-span-12 lg:col-span-6">
          <p className="label text-accent">Enquire</p>
          <h2 id="enquiry-band" className="mt-5 font-serif text-display">
            {title}
          </h2>
          <p className="mt-8 max-w-[46ch] text-lede text-ink-2">{body}</p>
        </div>
        <ul className="col-span-12 self-end lg:col-span-5 lg:col-start-8">
          {paths.map(({ href, label, note, Icon }) => (
            <li key={href} className="joint-t last:joint-b">
              <Link
                href={href}
                className="row-link group flex items-center gap-5 py-6"
              >
                <span className="grid size-14 shrink-0 place-items-center bg-ink text-paper transition-[background-color,color] duration-200 [@media(hover:hover)]:group-hover:bg-accent">
                  <Icon aria-hidden className="size-7" strokeWidth={1.5} />
                </span>
                <span className="flex-1">
                  <span className="block font-serif text-subheading">
                    {label}
                  </span>
                  <span className="mt-1 block text-small text-ink-2">
                    {note}
                  </span>
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
