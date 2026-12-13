"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { daysUntil, msToMidnight } from "@/lib/days";

/**
 * Hanging flip cards that count the days to an event.
 * The server renders today's number (the page revalidates hourly); the browser recomputes on load
 * and again at each midnight, so a cached page never shows a stale count. After the day it renders nothing.
 */
export default function Countdown({ date, dateLabel, initial }: { date: string; dateLabel: string; initial: number }) {
  const [days, setDays] = useState(initial);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      setDays(daysUntil(date));
      t = setTimeout(tick, msToMidnight());
    };
    tick();
    return () => clearTimeout(t);
  }, [date]);

  if (days < 0) return null;

  const today = days === 0;
  const digits = String(days).padStart(2, "0").split("");
  const label = today ? "Today is the day of the event" : `${days} ${days === 1 ? "day" : "days"} until the event, ${dateLabel}`;

  return (
    <div className="countdown" role="timer" aria-live="off" aria-label={label}>
      {!today && (
        <div className="cd-cards" aria-hidden>
          {digits.map((n, i) => (
            <span className="cd-card" key={i} style={{ "--i": i } as CSSProperties}>
              <span className="cd-num">{n}</span>
            </span>
          ))}
        </div>
      )}
      <p className="cd-caption" aria-hidden>
        <span className="cd-days">{today ? "Today is" : days === 1 ? "Day until" : "Days until"}</span>
        <span className="cd-event">the Event</span>
        <span className="cd-date">· {dateLabel} ·</span>
      </p>
    </div>
  );
}

