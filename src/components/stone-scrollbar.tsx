"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { scrollToY } from "@/lib/scroll";

/**
 * The page scrollbar, drawn as stonework: a channel of pale marble down the
 * right edge, a slab of dark veined stone that slides in it, and a hairline
 * joint across the channel wherever a section of the page begins.
 *
 * It replaces the browser's scrollbar only where there is a mouse to drag it.
 * Wheel, keyboard and touch scrolling are the browser's own and are unaffected.
 */
export function StoneScrollbar() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const joints = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const t = track.current;
    const th = thumb.current;
    const j = joints.current;
    if (!t || !th || !j) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    const root = document.documentElement;
    root.classList.add("stone-scroll");
    let frame = 0;
    let thumbH = 0;

    const metrics = () => ({
      view: window.innerHeight,
      doc: root.scrollHeight,
    });

    const layout = () => {
      const { view, doc } = metrics();
      t.hidden = doc <= view + 1;
      thumbH = Math.max(56, (view / doc) * view);
      th.style.height = `${thumbH}px`;
      // A joint at the top of each section of the page.
      const marks = [
        ...document.querySelectorAll(
          "main > section, main > nav, main > article, footer",
        ),
      ]
        .map((el) => (el.getBoundingClientRect().top + window.scrollY) / doc)
        .filter((p) => p > 0.01 && p < 0.99);
      j.replaceChildren(
        ...marks.map((p) => {
          const line = document.createElement("span");
          line.style.top = `${(p * 100).toFixed(2)}%`;
          return line;
        }),
      );
      place();
    };

    const place = () => {
      frame = 0;
      const { view, doc } = metrics();
      const max = doc - view;
      const p = max > 0 ? window.scrollY / max : 0;
      th.style.translate = `0 ${(p * (view - thumbH)).toFixed(1)}px`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };

    // Drag the slab, or press the channel to bring the slab under the pointer.
    let grab = -1;
    const toScroll = (clientY: number) => {
      const { view, doc } = metrics();
      const p = (clientY - grab) / (view - thumbH);
      scrollToY(Math.max(0, Math.min(1, p)) * (doc - view));
    };
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      const r = th.getBoundingClientRect();
      grab = e.target === th ? e.clientY - r.top : thumbH / 2;
      t.setPointerCapture(e.pointerId);
      t.dataset.dragging = "true";
      toScroll(e.clientY);
    };
    const onMove = (e: PointerEvent) => {
      if (grab >= 0) toScroll(e.clientY);
    };
    const onUp = (e: PointerEvent) => {
      grab = -1;
      delete t.dataset.dragging;
      if (t.hasPointerCapture(e.pointerId))
        t.releasePointerCapture(e.pointerId);
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    t.addEventListener("pointerdown", onDown);
    t.addEventListener("pointermove", onMove);
    t.addEventListener("pointerup", onUp);
    t.addEventListener("pointercancel", onUp);
    return () => {
      root.classList.remove("stone-scroll");
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      t.removeEventListener("pointerdown", onDown);
      t.removeEventListener("pointermove", onMove);
      t.removeEventListener("pointerup", onUp);
      t.removeEventListener("pointercancel", onUp);
    };
  }, [pathname]);

  return (
    <div ref={track} aria-hidden hidden className="stone-track marble">
      <div ref={joints} className="stone-joints" />
      <div ref={thumb} className="stone-thumb marble-dark" />
    </div>
  );
}
