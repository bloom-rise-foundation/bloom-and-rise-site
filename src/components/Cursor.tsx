"use client";
import { useEffect, useRef } from "react";

const HOT = "a,button,[role=button],summary,label,select,.btn,.burger";
const TEXT = "input:not([type=checkbox]):not([type=radio]):not([type=submit]),textarea";

// Parts of the page that are always dark (or always over pictures), whatever their CSS says: the cursor uses its light style there.
const FORCE_DARK = ".spot,.footer,.menu,.hero.settled,video,.gr-view,.gr-card img,.gr-media img,img[alt]:not([alt=\"\"])"; // the last ones: real photos and videos, which can be any colour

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
// Forgotten after a click or when a viewer opens or closes, since either can change what is on screen.
let memo = new WeakMap<Element, boolean>();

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

const LAG = 9; // ms: the flower sits almost exactly on the pointer
const RING_LAG = 62; // ms: the ring glides in behind it (both the same at any refresh rate)

/** The word the ring opens into over things that open. */
function wordFor(t: Element): string {
  const card = t.closest(".gr-card");
  if (card) return card.querySelector(".gr-play") ? "Play" : "View";
  return t.closest(".past-card") ? "Open" : "";
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const flower = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const stretch = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const node = ref.current!;
    const root = document.documentElement;
    let x = 0, y = 0, rx = 0, ry = 0, tx = 0, ty = 0, raf = 0, then = 0, started = false, scrollTimer = 0, settleTimer = 0;
    let last: Element | null = null;
    const born = performance.now();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const loop = (now: number) => {
      const dt = Math.min(50, now - then);
      const k = still.matches ? 1 : 1 - Math.exp(-dt / LAG);
      const kr = still.matches ? 1 : 1 - Math.exp(-dt / RING_LAG);
      then = now;
      x += (tx - x) * k;
      y += (ty - y) * k;
      rx += (tx - rx) * kr;
      ry += (ty - ry) * kr;
      const gap = Math.hypot(tx - rx, ty - ry);
      const s = Math.min(0.22, gap / 420); // the further behind, the more it stretches towards the pointer
      const a = Math.atan2(ty - ry, tx - rx);
      flower.current!.style.transform = `translate3d(${x}px,${y}px,0)`;
      ring.current!.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      stretch.current!.style.transform = gap > 0.3 ? `rotate(${a}rad) scale(${1 + s},${1 - s})` : "none";
      // stop the loop once the cursor has caught up with the pointer (nothing runs while the mouse is still)
      raf = gap > 0.3 || Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => { if (!raf) { then = performance.now() - 16; raf = requestAnimationFrame(loop); } };

    // the hero's red has flooded in after its opening; before that its background is still the beige it started as
    const settle = () => root.querySelector(".hero")?.classList.toggle("settled", performance.now() - born > 2900);

    const style = (t: Element | null) => {
      if (!t || t === last) return;
      last = t;
      settle();
      node.classList.toggle("hot", !!t.closest(HOT));
      node.classList.toggle("text", !!t.closest(TEXT));
      node.classList.toggle("on-dark", onDark(t));
      const w = wordFor(t);
      node.classList.toggle("says", !!w);
      if (w) word.current!.textContent = w; // the old word stays while the disc closes
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") { node.classList.add("out"); return; } // a finger is not a mouse (hybrid screens)
      tx = e.clientX; ty = e.clientY;
      // first move, or back after leaving the window: appear at the pointer instead of flying over from the old spot
      if (!started || node.classList.contains("out")) { x = rx = tx; y = ry = ty; }
      if (!started) { started = true; root.classList.add("cursor-on"); }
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
    // things can still glide for a moment after a scroll or a click (the gallery wheel, a card opening): look once more when they rest
    const recheckSoon = () => { clearTimeout(settleTimer); settleTimer = window.setTimeout(recheck, 450); };
    const scrolled = () => { if (!scrollTimer) scrollTimer = window.setTimeout(recheck, 80); recheckSoon(); };
    const forget = () => { memo = new WeakMap(); recheckSoon(); };

    // An open <dialog> or a full-screen video sits in the browser's top layer, above every z-index. The cursor joins it there as a
    // popover (the last one in is on top) and steps back out when it closes.
    const lift = () => {
      node.removeAttribute("popover");
      if (typeof node.showPopover === "function" && (document.fullscreenElement || document.querySelector("dialog[open]"))) {
        node.setAttribute("popover", "manual");
        node.showPopover();
      }
      forget();
      recheck();
    };
    const dialogs = new MutationObserver((m) => { if (m.some((c) => c.target instanceof HTMLDialogElement)) lift(); });
    dialogs.observe(document.body, { subtree: true, attributeFilter: ["open"] });

    const leave = () => node.classList.add("out");
    const down = () => node.classList.add("down");
    const up = () => { node.classList.remove("down"); forget(); };
    const out = (e: MouseEvent) => { if (!e.relatedTarget) leave(); };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("scroll", scrolled, { passive: true });
    window.addEventListener("blur", leave);
    document.addEventListener("fullscreenchange", lift);
    document.addEventListener("mouseout", out);
    root.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(scrollTimer);
      clearTimeout(settleTimer);
      dialogs.disconnect();
      document.removeEventListener("fullscreenchange", lift);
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
      <div ref={ring} className="cur-at">
        <div ref={stretch}><i className="cur-ring" /></div>
        <span ref={word} className="cur-word" />
      </div>
      <div ref={flower} className="cur-at"><div className="cursor-in">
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
      </div></div>
    </div>
  );
}