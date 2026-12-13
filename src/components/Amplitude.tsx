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
    import("@amplitude/unified").then(({ initAll }) => {
      initAll(key, {
        serverZone: "US",
        // autocapture includes fileDownloads: every click on a link to a file (pdf, doc(x), xls(x), ppt(x), txt, csv, zip, audio, video)
        // is recorded as "[Amplitude] File Downloaded" with its file name and type, so new uploads need no code
        analytics: { autocapture: { attribution: true, pageViews: true, sessions: true, formInteractions: true, fileDownloads: true, elementInteractions: true, frustrationInteractions: true, webVitals: true } },
        sessionReplay: { sampleRate: 0.1 },
      });
    });
  }, []);
  return null;
}

