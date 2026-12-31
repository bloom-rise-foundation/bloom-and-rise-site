"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import GalleryViewer, { type Wheel } from "./GalleryViewer";
import Placeholder from "./Placeholder";
import { SplitWords, vars } from "./ui";
import type { PastEvent } from "@/data/events";

// cards kept on each side of the front one (mouse layout / touch layout)
const K_WIDE = 6, K_TOUCH = 3;
// these two must match the gates on the ring rules in alcove.css
const RING = "(prefers-reduced-motion: no-preference) and (min-height: 480px), (prefers-reduced-motion: no-preference) and (min-height: 360px) and (min-width: 821px) and (hover: hover) and (pointer: fine)";
const WIDE = "(min-width: 821px) and (hover: hover) and (pointer: fine)";
const mod = (a: number, n: number) => ((a % n) + n) % n;
const two = (i: number) => String(i + 1).padStart(2, "0");

/** `children` is the torn edge, drawn on the server. */
export default function Ring({ event, children }: { event: PastEvent; children?: ReactNode }) {
  const { media, name } = event;
  const n = media.length;
  const total = n * Math.ceil((2 * K_WIDE + 1) / n); // a short gallery repeats until the rim is full
  const ref = useRef<HTMLElement>(null);
  const api = useRef<Wheel | null>(null);
  const [first, ...rest] = name.split(" ");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const sec = ref.current!;
    const wheel = sec.querySelector<HTMLElement>(".gr-wheel")!;
    const stage = sec.querySelector<HTMLElement>(".gr-stage")!;
    const items = Array.from(wheel.children) as HTMLElement[];
    const index = Array.from(sec.querySelectorAll<HTMLElement>(".gr-index button"));
    const cards = items.map((li) => li.firstElementChild as HTMLElement);
    const [num, gone] = Array.from(sec.querySelectorAll<HTMLElement>(".gr-roll b"));
    const label = sec.querySelector<HTMLElement>(".gr-now-label")!;
    const bloom = sec.querySelector<HTMLElement>(".gr-bloom .fl")!;
    const hint = sec.querySelector<HTMLElement>(".gr-hint")!;
    const root = document.documentElement;
    const ringQ = window.matchMedia(RING), wideQ = window.matchMedia(WIDE);
    let ring = false, wide = false, seen = true;
    let step = 0, pos = 0, goal = 0, tau = 90, raf = 0, last = 0, front = -1;
    let drag: { id: number; x: number; y: number; pos: number; on: boolean; px: number; t: number; v: number } | null = null;
    let dragged = false;
    let was = 0, from = 0, sway = 0, swayV = 0; // the prints swing on one shared, underdamped spring

    const place = (moving = false) => {
      const k = wide ? K_WIDE : K_TOUCH, peak = wide ? 1.16 : 1.06;
      items.forEach((li, i) => {
        const d = mod(i - pos + total / 2, total) - total / 2, a = Math.abs(d);
        const on = a <= k;
        const gone = on ? "" : "0";
        const will = moving && a <= 2.5 ? "transform" : "";
        const card = cards[i];
        // far cards are see-through, not hidden, so screen readers still reach every photo
        if (li.style.visibility !== "visible") li.style.visibility = "visible";
        if (li.style.opacity !== gone) {
          li.style.opacity = gone;
          li.style.pointerEvents = on ? "" : "none";
        }
        if (li.style.willChange !== will) li.style.willChange = card.style.willChange = will;
        li.style.transform = `rotate(${(-d * step).toFixed(3)}deg)`;
        if (!on) return;
        card.style.transform = `rotate(${(sway * (0.8 + 0.1 * (i % 5))).toFixed(3)}deg) scale(${(1 + (peak - 1) * Math.max(0, 1 - a)).toFixed(4)})`;
        card.style.opacity = (1 - 0.38 * Math.min(1, a / 3)).toFixed(3);
      });
      if (!root.classList.contains("lite")) bloom.style.transform = `rotate(${(-pos * step * 0.35).toFixed(3)}deg)`;
      if (Math.abs(pos - from) >= 2) hint.classList.add("used");
      const f = mod(Math.round(pos), n);
      if (f === front) return;
      index[front]?.removeAttribute("aria-current");
      index[f].setAttribute("aria-current", "true");
      items.forEach((li, i) => li.classList.toggle("is-front", i % n === f));
      // the caption's number rolls: the old one leaves upwards as the new one comes in
      if (front >= 0 && !wide) {
        gone.textContent = two(front);
        const roll = { duration: 260, easing: "cubic-bezier(.23,1,.32,1)" };
        num.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], roll);
        gone.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }], roll);
      }
      num.textContent = two(f);
      label.textContent = media[f].label;
      front = f;
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; sway = swayV = 0; };
    const frame = (t: number) => {
      const dt = Math.max(1, Math.min(50, t - last)) / 1000;
      last = t;
      if (!drag) {
        pos += (goal - pos) * (1 - Math.exp((-dt * 1000) / tau));
        if (Math.abs(goal - pos) < 0.002) pos = goal;
      }
      // the faster the wheel turns, the further the prints trail behind (degrees), integrated in small steps to stay stable
      const lean = Math.max(-13, Math.min(13, (-(pos - was) / dt) * 2.6));
      was = pos;
      for (let h = dt; h > 0; h -= 1 / 120) {
        const s = Math.min(h, 1 / 120);
        swayV += ((lean - sway) * 70 - swayV * 7) * s;
        sway += swayV * s;
      }
      const settled = pos === goal && !lean && Math.abs(sway) < 0.15 && Math.abs(swayV) < 1;
      if (settled) sway = swayV = 0;
      raf = settled ? 0 : requestAnimationFrame(frame);
      place(!settled);
    };
    const wake = () => {
      if (raf || !ring || !seen) return;
      last = performance.now() - 16;
      raf = requestAnimationFrame(frame);
    };
    const spin = (to: number, ease = 90) => {
      goal = to;
      tau = ease;
      if (goal !== pos) wake();
    };
    const range = () => sec.offsetHeight - stage.offsetHeight;
    const scrolled = () => Math.max(0, Math.min(1, -sec.getBoundingClientRect().top / (range() || 1))) * (n - 1);
    const onScroll = () => { if (ring && wide && seen) spin(scrolled()); };
    /** bring item i to the front: by scrolling where the page drives the wheel, else by spinning the short way */
    const show = (i: number) => {
      if (!wide) return spin(goal + mod(i - goal + n / 2, n) - n / 2, 160);
      window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY + (i / Math.max(1, n - 1)) * range(), behavior: "instant" });
      onScroll();
    };
    // what the viewer needs: turn to a picture, and find the card it lifts from and lands on
    const handle: Wheel = {
      quiet: false,
      turn: (i) => { if (ring) show(i); },
      card: (i, rest) => {
        if (!ring) return cards[i];
        if (rest) {
          stop();
          pos = was = goal = wide ? scrolled() : goal;
          place();
        }
        const away = (j: number) => Math.abs(mod(j - goal + total / 2, total) - total / 2);
        let best = i;
        for (let j = i + n; j < total; j += n) if (away(j) < away(best)) best = j;
        return cards[best];
      },
    };
    api.current = handle;

    const setup = () => {
      stop();
      drag = null;
      ring = ringQ.matches && !root.classList.contains("rv-fallback");
      wide = wideQ.matches;
      if (!ring) {
        for (const el of [...items, ...cards]) el.style.transform = el.style.visibility = el.style.willChange = el.style.opacity = el.style.pointerEvents = "";
        bloom.style.transform = "";
        index[front]?.removeAttribute("aria-current");
        front = -1;
        return;
      }
      step = parseFloat(getComputedStyle(wheel).getPropertyValue("--step"));
      pos = was = goal = wide ? scrolled() : Math.round(pos);
      from = pos;
      place();
    };

    const down = (e: PointerEvent) => {
      dragged = false;
      if (!ring || wide || !e.isPrimary || e.button !== 0) return;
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
      wake();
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
      if (ring && !handle.quiet && b.matches(":focus-visible")) show(Number(b.dataset.i));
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
      else { stop(); pos = was = goal; if (ring) place(); }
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
    return () => { off.abort(); io.disconnect(); stop(); };
  }, [media, n, total]);

  return (
    <section ref={ref} className="gr" style={vars({ "--n": n })}>
      {children}
      <div className="gr-stage">
        <i className="vig" aria-hidden />
        <i className="grain" aria-hidden />
        <header className="gr-head">
          <Link className="gr-back" href="/programmes"><i aria-hidden>←</i><span>Back to programmes</span></Link>
          <h1 className="display">
            <SplitWords text={first} />
            {rest.length > 0 && <span className="script"><SplitWords text={rest.join(" ")} delay={1 / 16} /></span>}
          </h1>
          <p className="small">{event.place} · <span className="nb">{event.dateLabel}</span></p>
          <p className="gr-text">{event.text}</p>
        </header>
        <ol className="gr-index" role="list" aria-label="Jump to a photo">
          {media.map((m, i) => (
            <li key={m.label} style={vars({ "--i": i })}><button type="button" data-i={i}><b aria-hidden>{two(i)}</b> <span>{m.label}</span></button></li>
          ))}
        </ol>
        <h2 className="sr-only">Photos and videos</h2>
        <div className="gr-rim">
          <div className="gr-bloom" aria-hidden><i className="fl" /></div>
          <i className="gr-cord" aria-hidden />
          <i className="gr-pool" aria-hidden />
          <ul className="gr-wheel" role="list" aria-label="Photos and videos" onContextMenu={(e) => e.preventDefault()}>
            {Array.from({ length: total }, (_, j) => {
              const i = j % n, m = media[i], copy = j >= n;
              const art = m.card ?? (m.kind === "video" ? m.poster : m.src);
              return (
                <li key={j} className={`${copy ? "gr-copy" : ""}${j > K_WIDE ? " gr-far" : ""}${j ? "" : " is-front"}`} style={vars({ "--i": j })} aria-hidden={copy || undefined}>
                  <button type="button" className="gr-card" data-i={i} tabIndex={copy ? -1 : undefined} aria-label={`Open ${m.label.toLowerCase()}${m.alt ? `: ${m.alt}` : ""}`} onClick={() => setOpen(i)}>
                    <span className="gr-print">
                      <span className="gr-shot">
                        {art ? <Image src={art} alt={m.alt ?? ""} fill unoptimized loading={j ? "lazy" : "eager"} fetchPriority={j ? undefined : "high"} draggable={false} /> : <Placeholder i={i} />}
                        {m.kind === "video" && <i className="gr-play" aria-hidden />}
                      </span>
                      <span className="gr-cap" aria-hidden><b>{two(i)}</b></span>
                    </span>
                    <i className="fl gr-peg" aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="gr-now" aria-hidden>
          <span className="gr-roll"><b>01</b><b /></span> / {String(n).padStart(2, "0")} <span className="gr-now-label">{media[0].label}</span>
        </p>
        <p className="gr-hint small" aria-hidden>
          <span className="gr-hint-grid">Tap a photo to open it</span>
          <span className="gr-hint-wide"><i className="gr-mouse" aria-hidden />Scroll to spin · click a photo to open it</span>
          <span className="gr-hint-touch"><i className="gr-swipe" aria-hidden />Swipe to spin · tap a photo to open it</span>
        </p>
      </div>
      <p className="gr-note" aria-hidden>{event.text}</p>
      <GalleryViewer media={media} at={open} setAt={setOpen} wheel={api} />
    </section>
  );
}
