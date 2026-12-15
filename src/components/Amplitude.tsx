"use client";
import { useEffect } from "react";

/** Starts Amplitude in the browser once per visit (analytics with autocapture, Session Replay on 1 in 10 sessions).
 *  The SDK is loaded as its own chunk so it stays off the critical path; events go straight from the browser to Amplitude,
 *  never through Vercel. The key is the public, ingestion-only project key (NEXT_PUBLIC_AMPLITUDE_API_KEY). */
export default function Amplitude() {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
    if (!key) {
      console.error("[amplitude] NEXT_PUBLIC_AMPLITUDE_API_KEY is not set — no events will be sent");
      return;
    }
    let started = false;
    const events = ["pointerdown", "keydown"] as const;
    const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    let idle = 0;
    let timer = 0;
    const off = () => {
      window.removeEventListener("load", onLoad);
      events.forEach((e) => window.removeEventListener(e, start));
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
    const onLoad = () => {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(start, { timeout: 3000 });
      else timer = window.setTimeout(start, 1500);
    };
    const start = () => {
      if (started) return;
      started = true;
      off();
      load(key);
    };
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return off;
  }, []);
  return null;
}

function load(key: string) {
  {
    import("@amplitude/unified").then(({ initAll }) => {
      initAll(key, {
        serverZone: "US",
        // autocapture includes fileDownloads: every click on a link to a file (pdf, doc(x), xls(x), ppt(x), txt, csv, zip, audio, video)
        // is recorded as "[Amplitude] File Downloaded" with its file name and type, so new uploads need no code
        analytics: { autocapture: { attribution: true, pageViews: true, sessions: true, formInteractions: true, fileDownloads: true, elementInteractions: true, frustrationInteractions: true, webVitals: true } },
        sessionReplay: { sampleRate: 0.1 },
      });
    });
  }
}

