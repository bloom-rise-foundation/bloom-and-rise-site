#!/usr/bin/env node
// Project rules checker (mirrors .claude/hooks/check.py for CI).
// Usage: node scripts/check-rules.mjs --all | --diff <base-ref> [--json]
// Allowlist: put `rules-allow:` in a comment on the offending line or the line above it.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const RETIRED = /#(?:6F2B34|CFE3F3)(?![0-9a-f])/i;
const HEX = /(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/;
const TOKEN_DEF = /--[\w-]+\s*:\s*[^;}]*/g;
const RAIL_CSS = /\.rail(?![\w-])/;
const RAIL_TSX = /className\s*=\s*[{"'`][^"'`]*(?<![\w-])rail(?![\w-])/;
const FLOWER = /flower-(?:red|white)/;
const DONATION = /\b(?:donate|donates|donated|donating|donation|donations|bank account|account number|momo|mobile money|paypal|iban)\b/i;
const MOTION = /@keyframes|(?<![\w-])animation(?:-name)?\s*:|(?<![\w-])transition\s*:/;
const FORBIDDEN_TRACKED = [/^CLAUDE\.md$/, /^\.env/, /^plans\//, /^\.impeccable\/config\.local\.json$/, /^tsconfig\.tsbuildinfo$/];

/** Check one line. Returns [{level, msg}]. `diff` enables the hex rule. */
export function checkLine(path, text, { diff = false } = {}) {
  const hits = [];
  const css = path.endsWith(".css");
  const tsx = path.endsWith(".tsx");
  const inSrc = path.startsWith("src/");
  const r = text.match(RETIRED);
  if (r) hits.push({ level: "FAIL", msg: `retired colour ${r[0].toUpperCase()}` });
  if (css) {
    if (diff) {
      const m = text.replace(TOKEN_DEF, "").match(HEX);
      if (m && !RETIRED.test(m[0])) hits.push({ level: "FAIL", msg: `hex ${m[0]} outside a --token definition` });
    }
    if (RAIL_CSS.test(text)) hits.push({ level: "FAIL", msg: "selector .rail (collides with the steps line)" });
    if (text.includes(":hover") && !text.includes("hover:hover")) hits.push({ level: "WARN", msg: ":hover not inside (hover:hover) on this line" });
  }
  if (tsx) {
    if (FLOWER.test(text)) hits.push({ level: "FAIL", msg: "hard-coded flower-red/flower-white (use --fl)" });
    if (RAIL_TSX.test(text)) hits.push({ level: "FAIL", msg: 'className "rail" (collides with the steps line)' });
  }
  if (inSrc && DONATION.test(text)) hits.push({ level: "FAIL", msg: `donation/payment wording "${text.match(DONATION)[0]}"` });
  return hits;
}

// Known, reviewed pre-existing hits (src is off-limits to the CI setup change). New occurrences elsewhere still fail.
// Prefer a `rules-allow:` comment in new code; trim this list as the source is tidied.
// Each entry suppresses only the named rule (`rule` is matched against the hit message) on lines containing `has`;
// any other hit on the same line (e.g. a retired colour) still fails.
const BASELINE = [
  { path: "src/components/Sections.tsx", has: 'className="rail"', rule: /className "rail"/ }, // the steps line itself
  { path: "src/styles/alcove.css", has: ".rail{", rule: /selector \.rail/ },
  { path: "src/styles/alcove.css", has: ".rail::before", rule: /selector \.rail/ },
  { path: "src/config/site.ts", has: "money-related ones (fundraising, donations)", rule: /donation\/payment/ }, // comment explaining what is NOT shown
  { path: "src/config/site.ts", has: "Donations and funds are being collected.", rule: /donation\/payment/ }, // REVIEW: wording flagged to the owner
];
const baselined = (path, text, msg) => BASELINE.some((b) => b.path === path && text.includes(b.has) && b.rule.test(msg));

/** Check a whole file's lines [{n, text}] (n = line number). Handles allowlist and the per-file motion rule. */
export function checkLines(path, lines, opts = {}) {
  const out = [];
  let motionAt = null, hasRM = false;
  const all = opts.context ?? lines;
  const prevText = new Map(all.map((l, i) => [l.n, all[i - 1]?.text ?? ""]));
  for (const { n, text } of lines) {
    if (text.includes("rules-allow:") || (prevText.get(n) ?? "").includes("rules-allow:")) continue;
    for (const h of checkLine(path, text, opts)) if (!baselined(path, text, h.msg)) out.push({ ...h, path, line: n });
    if (path.endsWith(".css")) {
      if (MOTION.test(text) && motionAt === null) motionAt = n;
      if (text.includes("prefers-reduced-motion")) hasRM = true;
    }
  }
  if (motionAt !== null && !hasRM) out.push({ level: "WARN", msg: "animation/transition without prefers-reduced-motion in this file", path, line: motionAt });
  return out;
}

const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
const SRC_EXT = /\.(css|tsx|ts)$/;

function trackedHits() {
  return git("ls-files").split("\n").filter(Boolean)
    .filter((f) => FORBIDDEN_TRACKED.some((re) => re.test(f)))
    .map((f) => ({ level: "FAIL", msg: "file must never be tracked", path: f, line: 1 }));
}

function allHits() {
  const out = [];
  for (const f of git("ls-files", "src").split("\n").filter((f) => SRC_EXT.test(f))) {
    const lines = readFileSync(f, "utf8").split("\n").map((text, i) => ({ n: i + 1, text }));
    out.push(...checkLines(f, lines));
  }
  return out;
}

export function parseDiff(diffText) {
  const files = {};
  let path = null, n = 0, header = false;
  for (const line of diffText.split("\n")) {
    if (line.startsWith("diff --git ")) { header = true; path = null; }
    else if (header && line.startsWith("+++ ")) path = line.startsWith("+++ b/") ? line.slice(6) : null;
    else if (line.startsWith("@@")) { header = false; n = Number(/\+(\d+)/.exec(line)?.[1] ?? 0); }
    else if (line.startsWith("+") && path) (files[path] ??= []).push({ n: n++, text: line.slice(1) });
  }
  return files;
}

function diffHits(base) {
  const files = parseDiff(git("diff", "-U0", "--no-color", `${base}...HEAD`));
  const out = [];
  for (const [f, lines] of Object.entries(files)) {
    if (!f.startsWith("src/") || !SRC_EXT.test(f)) continue;
    out.push(...checkLines(f, lines, { diff: true }));
  }
  return out;
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  let hits;
  if (args.includes("--diff")) {
    const base = args[args.indexOf("--diff") + 1];
    if (!base) { console.error("--diff needs a base ref"); process.exit(2); }
    hits = [...trackedHits(), ...diffHits(base)];
  } else if (args.includes("--all")) hits = [...trackedHits(), ...allHits()];
  else { console.error("usage: check-rules.mjs --all | --diff <base> [--json]"); process.exit(2); }

  const fails = hits.filter((h) => h.level === "FAIL");
  if (json) console.log(JSON.stringify({ ok: fails.length === 0, hits }, null, 2));
  else {
    const gh = !!process.env.GITHUB_ACTIONS;
    for (const h of hits) {
      if (gh) console.log(`::${h.level === "FAIL" ? "error" : "warning"} file=${h.path},line=${h.line}::${h.msg}`);
      else console.log(`${h.level} ${h.path}:${h.line} ${h.msg}`);
    }
    console.log(`${fails.length} fail, ${hits.length - fails.length} warn`);
  }
  process.exit(fails.length ? 1 : 0);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) main();
