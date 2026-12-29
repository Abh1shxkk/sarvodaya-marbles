import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import CurvedMenu from "@/components/ui/curved-menu";
import { nav, site } from "@/lib/site";
import { LogoMark } from "./logo-mark";
import { NavLink } from "./nav-link";
import { ScrollProgress } from "./scroll-progress";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-11 w-auto shrink-0" />
      <span className="flex flex-col gap-1">
        <span className="font-serif text-[1.625rem] leading-none tracking-[-0.02em]">
          Sarvodaya
        </span>
        <span className="label hidden leading-none text-ink-3 sm:block">
          The Stone Company
        </span>
      </span>
    </span>
  );
}

const menuItems = [
  { heading: "Home", href: "/", subheading: "The company in one page" },
  {
    heading: "Stone",
    href: "/materials",
    subheading: "The library: 92 faces of six rocks",
  },
  {
    heading: "Craft",
    href: "/craft",
    subheading: "Method, inlay, mosaic, tumbled stone",
  },
  {
    heading: "Projects",
    href: "/projects",
    subheading: "Hotels and institutions we have floored",
  },
  { heading: "About", href: "/about", subheading: "New Delhi, since 1989" },
  {
    heading: "Enquire",
    href: "/contact",
    subheading: "Tell us what you are building",
  },
];

/** Contact details along the bottom of the menu panel. */
function MenuContact() {
  const row = "flex items-center gap-3 py-1.5";
  return (
    <address className="grid gap-x-8 text-small not-italic sm:grid-cols-2">
      <a className={row} href={site.phone.href}>
        <Phone aria-hidden className="icon text-ink-2" />
        <span className="link num">{site.phone.display}</span>
      </a>
      <a
        className={row}
        href={site.whatsapp.href}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle aria-hidden className="icon text-ink-2" />
        <span className="link">WhatsApp (new tab)</span>
      </a>
      <a className={row} href={`mailto:${site.emails[0].address}`}>
        <Mail aria-hidden className="icon text-ink-2" />
        <span className="link break-all">{site.emails[0].address}</span>
      </a>
      <a
        className={row}
        href={site.address.mapUrl}
        target="_blank"
        rel="noreferrer"
      >
        <MapPin aria-hidden className="icon text-ink-2" />
        <span className="link">Okhla, New Delhi (map, new tab)</span>
      </a>
    </address>
  );
}

export function Header() {
  return (
    <header className="joint-b sticky top-0 z-40 bg-paper">
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Sarvodaya, The Stone Company: home"
          className="-my-2 py-2"
        >
          <Wordmark />
        </Link>
        <div className="flex items-center gap-7">
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-small">
              {nav.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/contact"
            className="btn btn-solid hidden min-h-11 gap-2 px-4 py-2 sm:inline-flex"
          >
            Enquire
            <ArrowUpRight aria-hidden className="icon arrow-up" />
          </Link>
          <CurvedMenu
            navItems={menuItems}
            footer={<MenuContact />}
            brand={<LogoMark className="h-7 w-auto text-ink" />}
          />
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
