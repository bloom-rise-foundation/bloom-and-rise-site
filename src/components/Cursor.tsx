"use client";
import { useEffect, useRef } from "react";

const HOT = "a,button,[role=button],summary,label,select,.btn,.burger";
const TEXT = "input:not([type=checkbox]):not([type=radio]):not([type=submit]),textarea";

// Parts of the page that are always dark (or always over pictures), whatever their CSS says: the cursor uses its light style there.
const FORCE_DARK = ".spot,.footer,.menu,.hero.settled,img[alt]:not([alt=\"\"])"; // the last one: real photos (the team), which can be any colour

/** Is this colour dark enough that a light cursor reads better on it? Handles rgb(), rgba() and color(srgb ...) (what color-mix() computes to). */
function toLuminance(c: string): { lum: number; alpha: number } | null {
  const nums = c.match(/-?\d*\.?\d+/g)?.map(Number);
  if (!nums || nums.length < 3) return null;
  const srgb = c.startsWith("color(");
  const alpha = nums.length > 3 ? nums[3] : 1;
  const lin = (v: number) => { const x = srgb ? v : v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  return { lum: 0.2126 * lin(nums[0]) + 0.7152 * lin(nums[1]) + 0.0722 * lin(nums[2]), alpha };
}

// One answer per element, remembered: reading getComputedStyle forces a style calculation, so it is done once per element, never per move.
const memo = new WeakMap<Element, boolean>();

/** Is the surface under this element dark? Walks up to the first element with a solid background and judges its real colour. */
function onDark(el: Element | null): boolean {
  const start = el;
  const path: Element[] = [];
  let node: Element | null = el;
  while (node && node !== document.documentElement) {
    const known = memo.get(node);
    if (known !== undefined) {
      path.forEach((p) => memo.set(p, known));
      return known;
    }
    path.push(node);
    if (node.matches(FORCE_DARK)) { path.forEach((p) => memo.set(p, true)); return true; }
    const c = toLuminance(getComputedStyle(node).backgroundColor);
    if (c && c.alpha >= 0.6) {
      const dark = c.lum < 0.26;
      path.forEach((p) => memo.set(p, dark));
      return dark;
    }
    node = node.parentElement;
  }
  if (start) path.forEach((p) => memo.set(p, false));
  return false;
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const node = ref.current!;
    const root = document.documentElement;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, started = false, scrollTimer = 0;
    let last: Element | null = null;
    const born = performance.now();

    const loop = () => {
      x += (tx - x) * 0.4;
      y += (ty - y) * 0.4;
      node.style.transform = `translate3d(${x}px,${y}px,0)`;
      // stop the loop once the cursor has caught up with the pointer (nothing runs while the mouse is still)
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };

    // the hero's red has flooded in after its opening; before that its background is still the beige it started as
    const settle = () => root.querySelector(".hero")?.classList.toggle("settled", performance.now() - born > 2900);

    const style = (t: Element | null) => {
      if (!t || t === last) return;
      last = t;
      settle();
      node.classList.toggle("hot", !!t.closest(HOT));
      node.classList.toggle("text", !!t.closest(TEXT));
      node.classList.toggle("on-dark", onDark(t));
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") { node.classList.add("out"); return; } // a finger is not a mouse (hybrid screens)
      tx = e.clientX; ty = e.clientY;
      if (!started) { x = tx; y = ty; started = true; root.classList.add("cursor-on"); }
      wake();
      node.classList.remove("out");
      style(e.target as Element | null);
    };

    // Scrolling moves new surfaces under a pointer that has not moved: look again at what is under it (at most ~12 times a second).
    const recheck = () => {
      scrollTimer = 0;
      if (!started || node.classList.contains("out")) return;
      last = null;
      style(document.elementFromPoint(tx, ty));
    };
    const scrolled = () => { if (!scrollTimer) scrollTimer = window.setTimeout(recheck, 80); };

    const leave = () => node.classList.add("out");
    const down = () => node.classList.add("down");
    const up = () => node.classList.remove("down");
    const out = (e: MouseEvent) => { if (!e.relatedTarget) leave(); };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("scroll", scrolled, { passive: true });
    window.addEventListener("blur", leave);
    document.addEventListener("mouseout", out);
    root.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(scrollTimer);
      root.classList.remove("cursor-on");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("scroll", scrolled);
      window.removeEventListener("blur", leave);
      document.removeEventListener("mouseout", out);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor out" aria-hidden="true">
      <div className="cursor-in">
        <svg viewBox="0 0 32 32" width="28" height="28">
          <g className="cf-petal" strokeWidth="1" strokeLinejoin="round">
            {[0, 72, 144, 216, 288].map((r) => (
              <path key={r} transform={`rotate(${r} 16 16)`}
                d="M16 16C9 11.5 9 3.5 14 2.7c1-.2 1.6.4 2 1.2.4-.8 1-1.4 2-1.2 5 .8 5 8.8-2 13.3Z" />
            ))}
          </g>
          <circle className="cf-core" cx="16" cy="16" r="3.6" />
          <g className="cf-dot">
            <circle cx="16" cy="14" r=".9" /><circle cx="17.9" cy="15.4" r=".9" />
            <circle cx="17.2" cy="17.6" r=".9" /><circle cx="14.8" cy="17.6" r=".9" />
            <circle cx="14.1" cy="15.4" r=".9" />
          </g>
        </svg>
      </div>
    </div>
  );
}