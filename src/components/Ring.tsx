"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Placeholder from "./Placeholder";
import { vars } from "./ui";
import type { PastEvent } from "@/data/events";

// cards kept on each side of the front one (mouse layout / touch layout)
const K_WIDE = 8, K_TOUCH = 3;
// these two must match the gates on the ring rules in alcove.css
const RING = "(prefers-reduced-motion: no-preference) and (min-height: 480px)";
const WIDE = "(min-width: 821px) and (hover: hover) and (pointer: fine)";
const mod = (a: number, n: number) => ((a % n) + n) % n;
const two = (i: number) => String(i + 1).padStart(2, "0");

/** `children` is the torn edge, drawn on the server. */
export default function Ring({ event, children }: { event: PastEvent; children?: ReactNode }) {
  const { media, name } = event;
  const n = media.length;
  const total = n * Math.ceil((2 * K_WIDE + 1) / n); // a short gallery repeats until the rim is full
  const ref = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const sec = ref.current!;
    const wheel = sec.querySelector<HTMLElement>(".gr-wheel")!;
    const stage = sec.querySelector<HTMLElement>(".gr-stage")!;
    const items = Array.from(wheel.children) as HTMLElement[];
    const index = Array.from(sec.querySelectorAll<HTMLElement>(".gr-index button"));
    const now = sec.querySelector<HTMLElement>(".gr-now")!;
    const ringQ = window.matchMedia(RING), wideQ = window.matchMedia(WIDE);
    let ring = false, wide = false, seen = true;
    let step = 0, pos = 0, goal = 0, tau = 90, raf = 0, last = 0, front = -1;
    let drag: { id: number; x: number; y: number; pos: number; on: boolean; px: number; t: number; v: number } | null = null;
    let dragged = false;

    const place = () => {
      const k = wide ? K_WIDE : K_TOUCH;
      items.forEach((li, i) => {
        const d = mod(i - pos + total / 2, total) - total / 2;
        const on = Math.abs(d) <= k;
        const vis = on ? "visible" : "hidden";
        const will = Math.abs(d) <= 2 ? "transform" : "";
        if (li.style.visibility !== vis) li.style.visibility = vis;
        if (li.style.willChange !== will) li.style.willChange = will;
        if (on) li.style.transform = `rotate(${(-d * step).toFixed(3)}deg)`;
      });
      const f = mod(Math.round(pos), n);
      if (f === front) return;
      index[front]?.removeAttribute("aria-current");
      index[f].setAttribute("aria-current", "true");
      now.textContent = `${two(f)} / ${String(n).padStart(2, "0")} · ${media[f].label}`;
      front = f;
    };
    const frame = (t: number) => {
      const dt = Math.min(50, t - last);
      last = t;
      pos += (goal - pos) * (1 - Math.exp(-dt / tau));
      if (Math.abs(goal - pos) < 0.002) pos = goal;
      raf = pos === goal ? 0 : requestAnimationFrame(frame);
      place();
    };
    const spin = (to: number, ease = 90) => {
      goal = to;
      tau = ease;
      if (raf || !ring || !seen) return;
      last = performance.now() - 16;
      raf = requestAnimationFrame(frame);
    };
    const range = () => sec.offsetHeight - stage.offsetHeight;
    const scrolled = () => Math.max(0, Math.min(1, -sec.getBoundingClientRect().top / (range() || 1))) * (n - 1);
    const onScroll = () => { if (ring && wide && seen) spin(scrolled()); };
    /** bring item i to the front: by scrolling where the page drives the wheel, else by spinning the short way */
    const show = (i: number) => {
      if (wide) window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY + (i / Math.max(1, n - 1)) * range(), behavior: "instant" });
      else spin(goal + mod(i - goal + n / 2, n) - n / 2, 160);
    };

    const setup = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      drag = null;
      ring = ringQ.matches && !document.documentElement.classList.contains("rv-fallback");
      wide = wideQ.matches;
      if (!ring) {
        for (const li of items) li.style.transform = li.style.visibility = li.style.willChange = "";
        index[front]?.removeAttribute("aria-current");
        front = -1;
        return;
      }
      step = parseFloat(getComputedStyle(wheel).getPropertyValue("--step"));
      pos = goal = wide ? scrolled() : Math.round(pos);
      place();
    };

    const down = (e: PointerEvent) => {
      dragged = false;
      if (!ring || wide || !e.isPrimary || e.button !== 0) return;
      cancelAnimationFrame(raf);
      raf = 0;
      goal = pos;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, pos, on: false, px: e.clientX, t: e.timeStamp, v: 0 };
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.on) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
        drag.on = dragged = true;
        wheel.setPointerCapture(e.pointerId);
      }
      const cw = items[0].offsetWidth;
      pos = goal = drag.pos - dx / cw;
      if (e.timeStamp > drag.t) drag.v = (drag.px - e.clientX) / cw / (e.timeStamp - drag.t);
      drag.px = e.clientX;
      drag.t = e.timeStamp;
      place();
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      // a finger that rested before lifting has no momentum left
      const v = drag.on && e.timeStamp - drag.t < 80 ? drag.v : 0;
      drag = null;
      spin(Math.round(pos + Math.max(-5, Math.min(5, v * 220))), 220);
    };
    const click = (e: MouseEvent) => {
      // the click that ends a drag must not open a photo (detail 0 is the keyboard)
      if (dragged && e.detail) { e.stopPropagation(); e.preventDefault(); }
    };
    const focus = (e: FocusEvent) => {
      const b = e.target as HTMLElement;
      if (ring && b !== opener.current && b.matches(":focus-visible")) show(Number(b.dataset.i));
    };
    const key = (e: KeyboardEvent) => {
      if (!ring || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault();
      const to = Math.round(goal) + (e.key === "ArrowRight" ? 1 : -1);
      if (wide) show(Math.max(0, Math.min(n - 1, to)));
      else spin(to, 160);
    };
    const pick = (e: Event) => {
      const b = (e.target as HTMLElement).closest("button");
      if (b) show(Number(b.dataset.i));
    };

    const io = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) onScroll();
      else { cancelAnimationFrame(raf); raf = 0; pos = goal; }
    });
    io.observe(sec);
    const off = new AbortController(), o = { signal: off.signal };
    wheel.addEventListener("pointerdown", down, o);
    wheel.addEventListener("pointermove", move, o);
    wheel.addEventListener("pointerup", up, o);
    wheel.addEventListener("pointercancel", up, o);
    wheel.addEventListener("click", click, { capture: true, signal: off.signal });
    wheel.addEventListener("focusin", focus, o);
    wheel.addEventListener("keydown", key, o);
    sec.querySelector(".gr-index")!.addEventListener("click", pick, o);
    window.addEventListener("scroll", onScroll, { passive: true, signal: off.signal });
    window.addEventListener("resize", setup, o);
    ringQ.addEventListener("change", setup, o);
    wideQ.addEventListener("change", setup, o);
    setup();
    return () => { off.abort(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [media, n, total]);

  useEffect(() => {
    if (open === null || dialog.current!.open) return;
    dialog.current!.showModal();
    document.documentElement.style.overflow = "hidden";
  }, [open]);
  useEffect(() => () => { document.documentElement.style.overflow = ""; }, []);
  const closed = () => {
    document.documentElement.style.overflow = "";
    setOpen(null);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  };
  const item = open === null ? null : media[open];

  return (
    <section ref={ref} className="gr" style={vars({ "--n": n })}>
      {children}
      <div className="gr-stage">
        <header className="gr-head">
          <Link className="gr-back" href="/programmes">← Back to programmes</Link>
          <h1 className="display">{name}</h1>
          <p className="small">{event.place} · {event.dateLabel}</p>
          <p className="gr-text">{event.text}</p>
        </header>
        <ol className="gr-index" aria-label="Jump to a photo">
          {media.map((m, i) => (
            <li key={m.label}><button type="button" data-i={i}><b>{two(i)}</b> {m.label}</button></li>
          ))}
        </ol>
        <ul className="gr-wheel" aria-label="Photos and videos">
          {Array.from({ length: total }, (_, j) => {
            const i = j % n, m = media[i], copy = j >= n;
            const art = m.kind === "video" ? m.poster : m.src;
            return (
              <li key={j} className={`${copy ? "gr-copy" : ""}${j > K_WIDE ? " gr-far" : ""}`} style={vars({ "--i": j })} aria-hidden={copy || undefined}>
                <button type="button" className="gr-card" data-i={i} tabIndex={copy ? -1 : undefined} aria-label={`Open ${m.label}`}
                  onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}>
                  {art ? <Image src={art} alt={m.alt ?? ""} fill sizes="(min-width: 821px) 15vw, 54vw" draggable={false} /> : <Placeholder i={i} label={m.label} />}
                  {m.kind === "video" && <i className="gr-play" aria-hidden />}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="gr-now" aria-hidden>01 / {String(n).padStart(2, "0")} · {media[0].label}</p>
        <p className="gr-hint small">
          <span className="gr-hint-grid">Tap a photo to open it</span>
          <span className="gr-hint-wide">Scroll to spin · click a photo to open it</span>
          <span className="gr-hint-touch">Swipe to spin · tap a photo to open it</span>
        </p>
      </div>
      <dialog ref={dialog} className="gr-view" aria-label={item?.label} onClose={closed} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        {item && open !== null && (
          <div className="gr-view-in">
            <button type="button" className="gr-close" autoFocus onClick={() => dialog.current!.close()} aria-label="Close">×</button>
            <div className="gr-media" key={open}>
              {!item.src ? <Placeholder i={open} label={item.label} />
                : item.kind === "video" ? <video src={item.src} poster={item.poster} aria-label={item.alt ?? item.label} controls playsInline preload="none" />
                : <Image src={item.src} alt={item.alt ?? ""} fill sizes="90vw" />}
            </div>
            <p>{item.label}</p>
            <div className="gr-nav">
              <button type="button" onClick={() => setOpen(mod(open - 1, n))}>Previous</button>
              <button type="button" onClick={() => setOpen(mod(open + 1, n))}>Next</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
