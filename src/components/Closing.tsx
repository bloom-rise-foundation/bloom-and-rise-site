"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { partnerHref } from "@/config/site";
import { FlankFlowers } from "./FlankFlowers";
import { closingDefaults, closingByPage } from "@/config/closing";

/** The per-page call to action above the footer (copy lives in config/closing.ts). */
export default function Closing() {
  const pathname = usePathname() || "/";
  const o = closingByPage[pathname.replace(/(.)\/$/, "$1")] ?? {};
  const pick = (k: "title" | "script" | "primaryLabel" | "primaryHref" | "secondaryLabel" | "secondaryHref"): string => o[k]?.trim() || closingDefaults[k];
  return (
    <section aria-labelledby="closing-title" className={o.oneLine ? `closing one-line p-${pathname.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home"}` : "closing"}>
      <FlankFlowers>
      <div className="wrap">
        <h2 id="closing-title" className="display">{pick("title").split(/\*(.+?)\*/).map((part, i) => (i % 2 ? <span key={i} className="script inline">{part}</span> : part))} <span className="script">{pick("script")}</span></h2>
        <div className="row">
          <div data-fx="mag"><Link className="btn" href={pick("primaryHref")}>{pick("primaryLabel")}</Link></div>
          <div data-fx="mag"><Link className="btn ghost" href={pick("secondaryHref")}>{pick("secondaryLabel")}</Link></div>
          {o.tertiaryLabel ? (
            <div data-fx="mag"><a className="btn ghost" href={o.tertiaryHref || partnerHref}>{o.tertiaryLabel}</a></div>
          ) : pick("primaryHref") !== partnerHref && pick("secondaryHref") !== partnerHref && (
            <div data-fx="mag"><a className="btn ghost" href={partnerHref}>Partner with us</a></div>
          )}
        </div>
      </div>
      </FlankFlowers>
    </section>
  );
}
