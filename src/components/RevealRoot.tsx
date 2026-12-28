"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** One IntersectionObserver for every [data-reveal] and [data-live] on the page (re-armed on each route change).
 *  Both get `.in`; [data-live] has no default styling, it only tells a component's own motion to begin. */
export default function RevealRoot() {
  const path = usePathname();
  const first = useRef(true);

  useEffect(() => {
    // hydration arrived: the "un-hide everything" safety net from the boot script is no longer needed
    clearTimeout((window as Window & { __rv?: number }).__rv);
    // from the second route onwards, pages ease in (see .navd in base.css)
    if (!first.current) document.documentElement.classList.add("navd");
    first.current = false;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in),[data-live]:not(.in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((e) => io.observe(e));
    // rooms well out of view pause their looping animations (swaying cards, marquees, glows); they resume before they scroll back in
    const rooms = Array.from(document.querySelectorAll<HTMLElement>("main section, .closing, .footer-shell"));
    const pause = new IntersectionObserver(
      (entries) => { for (const e of entries) e.target.classList.toggle("paused", !e.isIntersecting); },
      { rootMargin: "300px 0px" },
    );
    rooms.forEach((r) => pause.observe(r));
    return () => { io.disconnect(); pause.disconnect(); };
  }, [path]);

  return null;
}
