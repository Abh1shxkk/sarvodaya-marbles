"use client";

// Curved Menu — a panel that slides in from the right behind a curved leading
// edge, with numbered links whose letters fan out on hover.
//
// Source: 21st.dev, ishamsu/curved-menu. Changes made for this site: the trigger
// is a real button inside the header rather than a fixed div, the panel is a
// dialog (labelled, closes on Escape and on the backdrop, returns focus, locks
// page scroll), motion is reduced when the reader asks for that, the unused
// audio hooks are gone, and colours and type come from the site's tokens.

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { lockScroll } from "@/lib/scroll";

export interface CurvedNavItem {
  heading: string;
  href: string;
  subheading?: string;
}

interface CurvedMenuProps {
  navItems: CurvedNavItem[];
  /** Shown along the bottom of the panel: contact details, for example. */
  footer?: React.ReactNode;
  /** A small mark shown beside the panel's heading. */
  brand?: React.ReactNode;
  /** Extra classes for the trigger button. */
  className?: string;
}

const EASE = [0.76, 0, 0.24, 1] as const;

function NavLink({
  heading,
  subheading,
  href,
  index,
  current,
  onNavigate,
}: CurvedNavItem & {
  index: number;
  current: boolean;
  onNavigate: () => void;
}) {
  return (
    <motion.div
      initial="initial"
      whileHover="whileHover"
      className="border-b border-joint-strong"
    >
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={current ? "page" : undefined}
        className="group flex items-baseline gap-4 py-5 md:py-6"
      >
        <span className="num w-8 shrink-0 text-small text-ink-3">
          {String(index).padStart(2, "0")}
        </span>
        <span className="flex-1">
          <motion.span
            variants={{ initial: { x: 0 }, whileHover: { x: -10 } }}
            transition={{
              type: "spring",
              duration: 0.5,
              bounce: 0,
              staggerChildren: 0.03,
            }}
            className="block font-serif text-[2.25rem] leading-[1.05] tracking-[-0.02em] md:text-[2.75rem]"
            aria-label={heading}
          >
            {heading.split("").map((letter, i) => (
              <motion.span
                key={i}
                aria-hidden
                variants={{ initial: { x: 0 }, whileHover: { x: 10 } }}
                transition={{ type: "spring", duration: 0.5, bounce: 0 }}
                className="inline-block whitespace-pre"
              >
                {letter}
              </motion.span>
            ))}
          </motion.span>
          {subheading && (
            <span className="mt-1 block text-small text-ink-2">
              {subheading}
            </span>
          )}
        </span>
        {current && (
          <span className="label shrink-0 text-accent">You are here</span>
        )}
      </Link>
    </motion.div>
  );
}

/** The curved leading edge: a quadratic bulge that flattens as the panel arrives. */
function Curve({ height }: { height: number }) {
  const initialPath = `M100 0 L200 0 L200 ${height} L100 ${height} Q-100 ${height / 2} 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${height} L100 ${height} Q100 ${height / 2} 100 0`;
  return (
    <svg
      aria-hidden
      className="absolute top-0 -left-[99px] h-full w-[100px] fill-paper stroke-none"
    >
      <motion.path
        variants={{
          initial: { d: initialPath },
          enter: { d: targetPath, transition: { duration: 1, ease: EASE } },
          exit: { d: initialPath, transition: { duration: 0.8, ease: EASE } },
        }}
        initial="initial"
        animate="enter"
        exit="exit"
      />
    </svg>
  );
}

export default function CurvedMenu({
  navItems,
  footer,
  brand,
  className = "",
}: CurvedMenuProps) {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(900);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // While open: lock the page, keep focus inside, close on Escape, hand focus back after.
  useEffect(() => {
    if (!open) return;
    const button = trigger.current;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    lockScroll(true);
    panel.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      const items =
        panel.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  const show = () => {
    setHeight(window.innerHeight);
    setOpen(true);
  };

  const slide = reduce
    ? {
        initial: { opacity: 0 },
        enter: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        initial: { x: "calc(100% + 100px)" },
        enter: { x: "0", transition: { duration: 0.8, ease: EASE } },
        exit: {
          x: "calc(100% + 100px)",
          transition: { duration: 0.6, ease: EASE },
        },
      };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={show}
        className={`btn btn-line min-h-11 gap-2.5 px-4 py-2 ${className}`}
      >
        <Menu aria-hidden className="icon" />
        Menu
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.4 } }}
              exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.15 } }}
              className="fixed inset-0 z-50 bg-slate/60"
            />
            <motion.div
              key="panel"
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              variants={slide}
              initial="initial"
              animate="enter"
              exit="exit"
              className="marble fixed top-0 right-0 z-50 h-dvh w-screen max-w-[40rem] text-ink"
            >
              <div
                data-lenis-prevent
                className="flex h-full flex-col justify-between overflow-y-auto overscroll-contain pt-5"
              >
                <div className="px-[var(--margin)] md:px-16">
                  <div className="flex items-center justify-between border-b border-joint-strong pb-4">
                    <p className="label flex items-center gap-3 text-ink-2">
                      {brand}
                      Navigation
                    </p>
                    <button
                      type="button"
                      data-close
                      onClick={() => setOpen(false)}
                      className="btn btn-line min-h-11 gap-2 px-4 py-2"
                    >
                      <X aria-hidden className="icon" />
                      Close
                    </button>
                  </div>
                  <nav aria-label="Main">
                    {navItems.map((item, index) => (
                      <NavLink
                        key={item.href}
                        {...item}
                        index={index + 1}
                        current={
                          item.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(item.href)
                        }
                        onNavigate={() => setOpen(false)}
                      />
                    ))}
                  </nav>
                </div>
                {footer && (
                  <div className="px-[var(--margin)] py-8 md:px-16">
                    {footer}
                  </div>
                )}
              </div>
              {!reduce && <Curve height={height} />}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
