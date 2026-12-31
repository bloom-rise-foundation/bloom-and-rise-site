# SPEC: Bloom & Rise Foundation site architecture

How the site is built. Each section stands alone, so read only the one a task needs. Find the right one with `grep -n "^## " SPEC.md`.

Visual rules (palette, type, flowers, motion) are in `DESIGN.md`. Product and audience are in `PRODUCT.md`. This file covers code.

## 1. Stack and hosting
- **Framework:** Next.js 16 App Router, React 19, TypeScript 5.9. There are no CSS frameworks and no UI libraries. AGENTS.md warns that this Next version breaks older conventions; check `node_modules/next/dist/docs/` before using an API from memory.
- **Hosting:** Vercel, building from the `alpha` branch. Vercel Analytics and Speed Insights are mounted in the layout.
- **Analytics:** Amplitude (`@amplitude/unified`) runs client-only, US region, with autocapture (including file downloads) and Session Replay at 10%. Events go straight from the browser to Amplitude.
- **Fonts:** `next/font/google`, Playfair Display (display and script) and Montserrat (body and controls).
- **`next.config.mjs`:**
  - Inlines CSS (`experimental.inlineCss`).
  - Serves AVIF and WebP images with a 30-day image cache.
  - Sends 30-day cache headers for top-level images, icons and portraits.
  - Sends `X-Robots-Tag: noimageindex, noarchive` on `/team/*` image files only.
- **`src/proxy.ts`:** on any host starting with `verify`, `/` is rewritten to `/verify`.

## 2. Environment variables
| Var | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_AMPLITUDE_API_KEY` | `components/Amplitude.tsx` | Public, ingestion-only key. Locally it's in `.env.local` (never commit). |
| `AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID` | `lib/credentials.ts` | Server-only credential lookup. When unset, a demo record is used. |
| `NEXT_PUBLIC_SITE_URL` | `lib/routes.ts` | Canonical base. Falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then localhost. |
| `VERCEL_ENV` | `app/robots.ts` | `preview` deployments disallow all crawlers. |

## 3. Directory map
```
src/app/            routes (one page.tsx each) + layout.tsx, template.tsx, robots.ts, sitemap.ts, not-found.tsx
src/components/     server components by default; "use client" only where noted in §5
src/config/         site.ts (all copy + nav + event), closing.ts (per-page closing CTA)
src/data/team.ts    executives + heads (names, roles, bios, photo paths, departments)
src/data/events.ts  past programmes and their gallery media
src/lib/            credentials.ts (Airtable), days.ts (Ghana-time day maths), perf.ts (lite mode), routes.ts (sitemap/robots)
src/styles/         base → chrome → sections → dividers → alcove (import order in layout.tsx; later wins)
public/             top-level decorative images, kente-strip.svg, icons/, team/ (portraits)
```

## 4. Routes
| Route | File | Built from |
|---|---|---|
| `/` | `app/page.tsx` | Hero, LitLines, Spotlight (lamp), FocusPin, Stack, Steps, Band (ribbons) |
| `/about` (nav: Blueprint) | `app/about/page.tsx` | PageHero, TileGrid `arch` (Our purpose), Steps (How we'll begin) |
| `/programmes` | `app/programmes/page.tsx` | PageHero, Countdown to `site.event`, past-programme cards from `data/events.ts`; `revalidate = 3600` |
| `/programmes/[slug]` | `app/programmes/[slug]/page.tsx` | Ring (gallery wheel; title column beside the garland on short or very wide windows); static from `events`, noindex while placeholders only; not in the sitemap (dynamic routes are skipped) |
| `/team` (Executive) | `app/team/page.tsx` | PageHero, TeamRows |
| `/team/heads` | `app/team/heads/page.tsx` | PageHero, department bands (wine/pink with BandFlower), per-department TeamGrid rooms cycling tones `pink, "", blue, ""` |
| `/get-involved` | `app/get-involved/page.tsx` | PageHero, Steps; Partner section `tone="pink" close` |
| `/contact` | `app/contact/page.tsx` | PageHero, CopyEmail, SocialLinks |
| `/transparency` | `app/transparency/page.tsx` | PageHero, Stages, TileGrid |
| `/verify`, `/credential/[id]` | | VerifyForm, then Airtable lookup → certificate (Badge, Seal, CredActions) |
| `/sitemap` | `app/sitemap/page.tsx` | Tiles generated from `lib/routes.ts` |

`lib/routes.ts` discovers pages from the filesystem. Its `EXCLUDE` list feeds both the sitemaps and robots.

## 5. Layout shell (`app/layout.tsx`)
The render order is:
1. `FlowerDefs` (shared SVG `<symbol>`s), then `Petals` (petal rain).
2. `Header`, then the page content.
3. `Closing`, then `Footer` (which contains `PatternStrip`, the kente strip).
4. Client islands: `ScrollTop`, `RevealRoot`, `Extras` (lazy), `Amplitude`, `Analytics`, `SpeedInsights`.

An **inline boot script** runs before first paint. It:
- adds `.js`;
- turns on lite mode (`br-lite` in sessionStorage) for low memory, few cores, Save-Data, or 2g/3g connections;
- turns off browser scroll restoration.

Client components, and what each one does:
- **Header:** dropdown nav. Cultivators lists Executive, then Heads.
- **Closing:** reads `config/closing.ts` by pathname.
- **RevealRoot:** one IntersectionObserver for `[data-reveal]`. It also adds `.paused` to offscreen rooms; rootMargin is 300px.
- **ScrollTop:** every navigation opens at the top unless the URL has a `#anchor`.
- **Lazy `Extras`:** waits for the window to load and the browser to go idle, then starts PerfWatch, Delights (petal burst), and, for mouse users only, ScrollGovernor, Cursor and Pointer. Cursor is a flower on the pointer that becomes a word disc (View/Play over `.gr-card`, Open over `.past-card`). While a `<dialog>` or full-screen video is open, Cursor joins the top layer as a popover so it stays visible.
- **PerfWatch:** switches to lite mode at runtime when frames drop (SLOW_MS 40, LIMIT 0.35).
- **HeroWatch:** adds `hero-off` once the home hero leaves view.
- **Lit:** splits a paragraph into words and sets each word's `--t` for the line-sweep effect.
- **SpotFit:** places the lamp-room words.
- **Countdown:** recomputes the day count on load and again at Ghana midnight. With no upcoming event (date passed) it shows "? ?" and the "see you there" section on `/programmes` hides.
- **Others:** CopyEmail, Credential.

## 6. Content sources (edit copy here, not in pages)
- `config/site.ts`:
  - `emails` and the `partnerHref` mailto;
  - `site.nav`, `site.footer`, `site.socials`, `site.phrases`;
  - `site.focus` (home "Our core values"), `site.values`, `site.purpose` (About arches), `site.begin` (six steps);
  - `site.status` (Stages), `site.limits`, `site.safeguards`;
  - `site.event` (place, ISO date, label).
- `config/closing.ts`: `closingDefaults` plus `closingByPage[route]`. Its options are:
  - `oneLine`, for a single-line headline between flank flowers;
  - `*word*` marks the words set in script;
  - optional tertiary button.
- `data/team.ts`:
  - **Executives:** in display order.
  - **Heads:** grouped by department in this fixed order: Secretary, Fundraising, Partnerships, Treasurer, Education, STEM, Outreach, Research & Impact, Logistics, Volunteers.
  - **Photos:** paths point to `public/team/`.
- `data/events.ts`: past programmes (name, place, date, text, thumbnail, photos and videos); files go in `public/events/<slug>/`: `<name>.webp` (viewer or video poster), `<name>-sm.webp` (560x700 card), `<name>.mp4` (no audio). They are resized beforehand and shown with `unoptimized`, so the CDN serves them directly; `next.config.mjs` caches them for 30 days and keeps them out of image search. Strip location data first.
- **The user hand-edits `site.ts` and `team.ts`.** Re-read the relevant lines before editing, and stage only the files you changed.

## 7. Styling system
- **Tokens** (`styles/base.css :root`):
  - `--pink #B45A69`, `--beet`/`--rum #570F1D` (wine), `--blue #5E83AE` (denim);
  - `--denim #8DA9C4` (light denim), `--lemon #FCF1DA` (cream), `--rose #C65C6A`, `--blush #F9DAD8`, plus `--ink`, `--leaf`, `--garnet`.
  - Mulberry and Ice Blue are retired; don't reintroduce them.
- **Rooms:** `Section tone=` picks one of `pink | blue | dark | beet | rum | ""` (cream). Each room sets `--c` for its edge colour.
- **Edges** (`components/Dividers.tsx` + `styles/dividers.css`): `claimEdge()` hands each edge shape out once per page render. A room's top edge is hidden when the previous room already hangs one down.
- **Which file to edit:**
  - **`alcove.css`:** the newest overrides, so later rules win. Append new feature blocks at the end under a `/* ---------- name ---------- */` header.
  - **`sections.css`:** base section components.
  - **`chrome.css`:** header and footer.
  - **`base.css`:** tokens, reveal, touch.
  - **CSS layout:** rules are written one per line, so grep for the selector.
- **Flowers:**
  - Decorative flowers are `<i class="fl …">` painted from `--fl` and `--fl-rail`.
  - They default to the red art (`flower-red.webp`, `rail-flower-red-v2.webp`). Coloured rooms, cards, hero, poster and footer switch them to the white art.
  - The class is `fl-rail`, not `rail` (`.rail` draws the steps line).
- **Lamp room** (`Spotlight`): a scroll-scrubbed set on `--spot`. `.spot-cam` pulls back from the lamp; the wall is static and only the beam, bulb glow and floor pool move with the pendulum (the beam overshoots the stage, so no edge shows); vignette and grain sit over it. Base styles are the finished lit room with only the idle loops running; reduced motion is fully still.
- **Gallery ring** (`Ring`, `.gr-*`; viewer in `GalleryViewer`, `.gv-*`): cream prints pegged with flowers to a cord under one giant bloom, turned by page scroll (mouse) or swipe (touch). The prints swing on a spring in the same rAF loop, which stops when settled; the entrance is pure CSS; opening lifts the print off the wheel with WAAPI. Transform and opacity only. Reduced motion, no JS and windows under 480px tall get a plain, still grid; wide mouse windows (821px up) keep the wheel down to 360px tall. Sizing: short or very wide windows (from 821px wide: up to 700px tall at 8:5 or wider, or any height at 23:10 or wider; touch 480–700px at 8:5) put the title, description and a one-row number index (hidden under 1100px) in a left column, with the garland masked into the space to its right. The JS and CSS gates must stay identical. Off-screen cards are transparent rather than hidden, so screen readers reach every photo, and the description is read once.
- **Animation:**
  - Prefer CSS scroll timelines (`animation-timeline: view()`) and compositor-only properties.
  - **Springs** (`base.css`): `--spring` for things that travel, `--pop` for small ornaments only; opacity always uses `--ease`. Both fall back to the older curves where `linear()` is unsupported.
  - **Entrances:** `RevealRoot` gives `.in` to `[data-reveal]` (which also has the default fade and rise) and to `[data-live]` (no default styling; it starts a component's own one-shot motion: stack flowers, countdown, stages line). Hidden pre-states are written `html.js:not(.rv-fallback) … :not(.in)`, inside `prefers-reduced-motion:no-preference`, so the finished state is the base.
  - **Desktop-only scroll extras:** the backdrop drift, the marquee surge and the step-row easing are gated to `(hover:hover) and (pointer:fine) and (min-width:821px)`; on phones and touch the backdrop is still and the marquees only loop.
  - **Lite mode:** `.lite` on `<html>` steps costly effects back.
  - **`.paused`:** freezes animations in offscreen rooms.
  - Respect `prefers-reduced-motion`.

## 8. Assets
- **Never overwrite an image in place.** Image files are cached for 30 days, so a replaced image gets a new filename (`-v2`, `-v3`, …). Update the reference and `git rm` the old file.
- **Portraits:**
  - Square crops of about 520–720px in `public/team/`, shown through a blob mask (`.photo`, border-radius 58/42/55/45 and its hover variant).
  - Keep any filled or reflected areas outside that mask.
  - Original sources are in the user's Downloads (for example `member-photos-sarah-iman-emmarine.docx`).
- **`kente-strip.svg`:** a 400×160 tile, repeated and slid by `.pat::before` in `sections.css`.
- **Image work:** Python with PIL and numpy (no OpenCV). Scripts go in the session scratchpad, never in the repo.

## 9. Privacy and content rules
- **Team members are minors.** Portraits carry `noimageindex`; robots.txt blocks image crawlers from `/team` photos and `/_next/image`; the team pages set `robots.noimageindex`.
- **Screen readers and reading mode:** a skip link jumps to `main#main`; the open full-screen menu makes the rest of the page `inert`; text split for animation has one `.sr-only` copy ending in a space so words never run together; content lists carry `role="list"` (Safari); gallery cards are named with their photo description, and far cards are see-through rather than hidden.
- **Image drag guard:** `.photo img` has `pointer-events:none` and `user-select:none`. Event photos do the same (`.gr-shot`, `.gv-print`, `.past-shot`), the gallery wheel and opened photo also cancel the right-click menu, and videos use `controlsList="nodownload"`. Opened videos play by themselves (muted), except under reduced motion. This deters saving; it cannot stop screenshots or direct file links.
- **Honest copy.** The org is registered, has safeguards in place and has collected funds, and its first programme is done (23 Dec 2026, Teshie Children's Home). Make no impact, partnership or outcome claims, and give no donation details.

## 10. Verification
- **Dev server:** `npx next dev -p 3111`. Stop it by port only, never by killing all node processes.
- **Screenshots:** `~/.claude/skills/impeccable/scripts/impeccable shot <url> --viewport WxH --out <scratch> [--full]`, or Claude-in-Chrome. Full-page shots don't render `content-visibility` areas such as the footer, so scroll the page in Chrome for those.
- **Checks:** `npx tsc --noEmit -p .` for types; `npx next build` before anything risky.
