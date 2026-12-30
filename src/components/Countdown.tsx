"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { daysUntil, msToMidnight } from "@/lib/days";

/**
 * Hanging flip cards that count the days to an event.
 * The server renders today's number (the page revalidates hourly); the browser recomputes on load
 * and again at each midnight, so a cached page never shows a stale count. After the day, until a new date is set, the cards show "? ?".
 * When the cards first scroll in they show yesterday's number, then the page turns to today's (split flap).
 */
const pad = (n: number) => String(n).padStart(2, "0");
const RING = 1650; // ms from `.in` until the cards have dropped and rung down
const TURN = 750; // ms for the fold and unfold

export default function Countdown({ date, dateLabel, initial }: { date: string; dateLabel: string; initial: number }) {
  const [days, setDays] = useState(initial);
  // idle: today's number (server, no JS, reduced motion, lite) -> armed: yesterday's, while still hidden -> turn
  const [flip, setFlip] = useState<"idle" | "armed" | "turn">("idle");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      setDays(daysUntil(date));
      t = setTimeout(tick, msToMidnight());
    };
    tick();
    return () => clearTimeout(t);
  }, [date]);

  useEffect(() => {
    const el = box.current;
    const root = document.documentElement.classList;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.contains("lite") || root.contains("rv-fallback")) return;
    let turn: ReturnType<typeof setTimeout> | undefined;
    let end: ReturnType<typeof setTimeout> | undefined;
    // already showing (the observer beat us to it): leave today's number alone
    if (el.classList.contains("in")) { setFlip("idle"); return; }
    setFlip("armed");
    const seen = new MutationObserver(() => {
      if (!el.classList.contains("in")) return;
      seen.disconnect();
      if (root.contains("lite")) { setFlip("idle"); return; }
      turn = setTimeout(() => {
        setFlip(root.contains("lite") ? "idle" : "turn");
        end = setTimeout(() => setFlip("idle"), TURN);
      }, RING);
    });
    seen.observe(el, { attributeFilter: ["class"] });
    return () => { seen.disconnect(); clearTimeout(turn); clearTimeout(end); };
  }, []);

  const none = !(days >= 0); // the date has passed, or none is set
  const today = days === 0;
  const digits = none ? ["?", "?"] : pad(days).split("");
  // a count that changes length (100 -> 99) does not flip
  const before = !none && pad(days + 1).length === digits.length ? pad(days + 1).split("") : digits;
  const label = none ? "The date of the next event is to be announced" : today ? "Today is the day of the event" : `${days} ${days === 1 ? "day" : "days"} until the event, ${dateLabel}`;

  return (
    <div ref={box} data-live className="countdown" role="timer" aria-live="off" aria-label={label}>
      {!today && (
        <div className="cd-cards" aria-hidden>
          {digits.map((n, i) => {
            const turning = flip === "turn" && before[i] !== n;
            return (
              <span className={turning ? "cd-card flip" : "cd-card"} key={i} style={{ "--i": i } as CSSProperties}>
                <span className="cd-num">{flip === "armed" ? before[i] : n}</span>
                {turning && (
                  <>
                    <Half at="top" n={n} />
                    <Half at="bot" n={before[i]} />
                    <Half at="top flap" n={before[i]} />
                    <Half at="bot flap" n={n} />
                  </>
                )}
              </span>
            );
          })}
        </div>
      )}
      <p className="cd-caption" aria-hidden>
        <span className="cd-days">{today ? "Today is" : days === 1 ? "Day until" : "Days until"}</span>
        <span className="cd-event">{none ? "the next Event" : "the Event"}</span>
        <span className="cd-date">· {none ? "Date to be announced" : dateLabel} ·</span>
      </p>
    </div>
  );
}

/** One half of a split-flap card: a clipped copy of the digit in exactly the place the whole one sits. */
function Half({ at, n }: { at: string; n: string }) {
  return (
    <span className={`cd-half ${at}`} aria-hidden>
      <span><span className="cd-num">{n}</span></span>
    </span>
  );
}
