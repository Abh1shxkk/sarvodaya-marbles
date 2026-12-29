import HalftoneWordmarkFooter, {
  type FooterColumn,
} from "@/components/ui/halftone-wordmark-footer";
import { families } from "@/content/stones";
import { hanken } from "@/lib/fonts";
import { nav, site } from "@/lib/site";

const columns: FooterColumn[] = [
  {
    title: "Stone",
    links: families.map((f) => ({
      label: f.name,
      href: `/materials/${f.slug}`,
    })),
  },
  {
    title: "Company",
    links: [
      ...nav.map((item) => ({
        label: item.href === "/materials" ? "Stone library" : item.label,
        href: item.href,
      })),
      { label: "Enquire", href: "/contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      {
        label: site.address.lines.slice(0, 2).join(", "),
        href: site.address.mapUrl,
        external: true,
      },
      { label: site.phone.display, href: site.phone.href },
      { label: "WhatsApp", href: site.whatsapp.href, external: true },
      ...site.emails.map((e) => ({
        label: e.address,
        href: `mailto:${e.address}`,
      })),
    ],
  },
];

/**
 * The site footer: the name printed as a field of halftone dots that part
 * around the pointer. The wordmark is set in the heavy sans, because a didone's
 * hairlines would not survive being broken into dots.
 */
export function Footer() {
  return (
    <HalftoneWordmarkFooter
      wordmark="sarvodaya"
      label="Sarvodaya · The Stone Company"
      meta={`© ${site.founded}–2026 · New Delhi. Photographs from the Sarvodaya archive unless credited.`}
      columns={columns}
      palette={{ background: "#12161c", ink: "#f5f1e8", warm: "#e0aa3e" }}
      fontFamily={hanken.style.fontFamily}
      monoFamily={hanken.style.fontFamily}
      fontWeight={800}
      dotGap={6}
      // The word sits on the bottom edge, so the tail of the y is hidden. At the very
      // end of the page the y rises and the tail comes into view.
      span={0.992}
      crop={0}
      liftIndex={7}
      grain={0.4}
      // The footer is as tall as its links, plus room underneath for the dotted name.
      height="auto"
      className="pb-[calc(27vw+3rem)]"
    />
  );
}
