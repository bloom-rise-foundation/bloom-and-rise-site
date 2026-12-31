"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, type MouseEvent, type PointerEvent, type RefObject } from "react";
import Placeholder from "./Placeholder";
import { vars } from "./ui";
import type { Media } from "@/data/events";

/** What the viewer asks of the gallery wheel behind it. `quiet` stops returning focus from turning the wheel. */
export type Wheel = { quiet: boolean; turn: (i: number) => void; card: (i: number, rest?: boolean) => HTMLElement };

const mod = (a: number, n: number) => ((a % n) + n) % n;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const LIFT = "cubic-bezier(.2,1.1,.3,1)";

export default function GalleryViewer({ media, at, setAt, wheel }: { media: Media[]; at: number | null; setAt: (i: number | null) => void; wheel: RefObject<Wheel | null> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const print = useRef<HTMLElement>(null);
  const hidden = useRef<HTMLElement | null>(null); // the print on the wheel that is "in our hand"
  const next = useRef<number | null>(null); // where a step in progress is heading
  const way = useRef(0);
  const closing = useRef(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const n = media.length;

  const running = () => dialog.current!.getAnimations({ subtree: true }).filter((a) => !("animationName" in a));
  const cancel = () => running().forEach((a) => a.cancel());
  const hide = (i: number | null) => {
    if (hidden.current) hidden.current.style.visibility = "";
    hidden.current = i === null ? null : wheel.current!.card(i).querySelector<HTMLElement>(".gr-print");
    if (hidden.current) hidden.current.style.visibility = "hidden";
  };
  /** the transform that lays the big print exactly over a card's print, or null when that card is off screen */
  const onto = (card: HTMLElement) => {
    const small = card.querySelector<HTMLElement>(".gr-print")!, big = print.current!;
    const a = small.getBoundingClientRect(), b = big.getBoundingClientRect();
    if (a.bottom < 0 || a.top > window.innerHeight || a.right < 0 || a.left > window.innerWidth) return null;
    let turn = 0, size = 1;
    for (const el of [card.parentElement!, card]) {
      const t = getComputedStyle(el).transform;
      if (t === "none") continue;
      const m = new DOMMatrix(t);
      turn += Math.atan2(m.b, m.a);
      size *= Math.hypot(m.a, m.b);
    }
    const x = a.left + a.width / 2 - b.left - b.width / 2, y = a.top + a.height / 2 - b.top - b.height / 2;
    return `translate(${x}px,${y}px) rotate(${turn}rad) scale(${(small.offsetWidth * size) / big.offsetWidth})`;
  };
  const fade = (from: number, to: number, duration: number) =>
    dialog.current!.querySelectorAll("[data-fade]").forEach((el) => el.animate([{ opacity: from }, { opacity: to }], { duration, fill: "forwards" }));

  useLayoutEffect(() => {
    const d = dialog.current!;
    if (at === null) return;
    if (!d.open) {
      wheel.current!.quiet = true;
      d.showModal();
      document.documentElement.style.overflow = "hidden";
      if (!still()) {
        const from = onto(wheel.current!.card(at));
        print.current!.animate([{ transform: from ?? "scale(.96)", opacity: from ? 1 : 0 }, { transform: "none", opacity: 1 }], { duration: 520, easing: LIFT });
        fade(0, 1, 250);
      }
    } else if (way.current) {
      cancel();
      if (!still()) print.current!.animate([{ transform: `translateX(${way.current * 40}px) rotate(${way.current * 3}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: LIFT });
    }
    hide(at);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);
  useLayoutEffect(() => () => { document.documentElement.style.overflow = ""; }, []);

  const step = (by: number) => {
    if (at === null || closing.current) return;
    const to = mod((next.current ?? at) + by, n);
    way.current = by;
    wheel.current!.turn(to);
    if (still()) return setAt(to);
    // pressed again while the old print is still leaving: just change where we are heading
    const busy = next.current !== null;
    next.current = to;
    if (busy) return;
    cancel();
    const out = print.current!.animate([{ transform: "none", opacity: 1 }, { transform: `translateX(${-by * 40}px) rotate(${-by * 3}deg)`, opacity: 0 }], { duration: 180, fill: "forwards" });
    out.onfinish = () => {
      const goal = next.current!;
      next.current = null;
      if (goal === at) out.cancel();
      else setAt(goal);
    };
  };
  const close = () => {
    const d = dialog.current!;
    if (at === null || closing.current) return;
    if (still()) return d.close();
    closing.current = true;
    next.current = null;
    cancel();
    document.documentElement.style.overflow = "";
    const card = wheel.current!.card(at, true);
    hide(at);
    const to = onto(card);
    fade(1, 0, 320);
    print.current!.animate([{ transform: "none", opacity: 1 }, { transform: to ?? "scale(.96)", opacity: to ? 1 : 0 }], { duration: 320, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }).onfinish = () => d.close();
  };
  const closed = () => {
    cancel();
    hide(null);
    closing.current = false;
    next.current = null;
    way.current = 0;
    document.documentElement.style.overflow = "";
    if (at !== null) wheel.current!.card(at).focus({ preventScroll: true });
    wheel.current!.quiet = false;
    setAt(null);
  };

  const down = (e: PointerEvent) => {
    swiped.current = false;
    swipe.current = e.pointerType !== "mouse" && !(e.target instanceof HTMLVideoElement) ? { x: e.clientX, y: e.clientY } : null;
  };
  const up = (e: PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(e.clientY - s.y)) return;
    swiped.current = true;
    step(dx < 0 ? 1 : -1);
  };
  const click = (e: MouseEvent) => { if (!swiped.current && (e.target as HTMLElement).dataset.shut !== undefined) close(); };

  const item = at === null ? null : media[at];
  return (
    <dialog ref={dialog} className="gr-view" aria-label={item?.label} onClose={closed} onClick={click} onPointerDown={down} onPointerUp={up}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
        e.preventDefault();
        step(e.key === "ArrowRight" ? 1 : -1);
      }}>
      {item && at !== null && (
        <>
          <div className="gv-bg" data-shut data-fade><i className="grain" aria-hidden /></div>
          <button type="button" className="gv-btn gv-close" onClick={close} aria-label="Close" data-fade>×</button>
          <div className="gv-in" data-shut>
            <figure ref={print} className="gv-print" onContextMenu={(e) => e.preventDefault()} style={vars({ "--ar": item.w && item.h ? item.w / item.h : item.kind === "video" ? 16 / 9 : 0.8 })}>
              <div className="gr-media" key={at}>
                {!item.src ? <Placeholder i={at} />
                  : item.kind === "video" ? <video src={item.src} poster={item.poster} aria-label={item.alt ?? item.label} controls controlsList="nodownload" autoPlay={!still()} muted playsInline preload="none" />
                  : <Image src={item.src} alt={item.alt ?? ""} fill unoptimized loading="eager" draggable={false} />}
              </div>
            </figure>
            <button type="button" className="gv-btn gv-prev" onClick={() => step(-1)} aria-label="Previous" data-fade>‹</button>
            <button type="button" className="gv-btn gv-next" onClick={() => step(1)} aria-label="Next" data-fade>›</button>
            <p className="gv-cap" aria-live="polite" data-fade><b>{String(at + 1).padStart(2, "0")}</b> {item.label} <small>of {n}</small>{item.alt && <span className="sr-only">. {item.alt}</span>}</p>
          </div>
        </>
      )}
    </dialog>
  );
}
