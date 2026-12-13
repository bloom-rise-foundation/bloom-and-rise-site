---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/about/page.tsx","src/app/programmes/page.tsx","src/app/team/page.tsx","src/app/get-involved/page.tsx","src/app/contact/page.tsx","src/app/transparency/page.tsx","src/app/verify/page.tsx"]
---

# Surface brief: whole site (Persuade; every route)

Refreshed 2026-11-29 to the shipped look on the alpha branch. DESIGN.md is the source of truth for tokens and components; this brief records intent.

## Scope and visitor
Persuade. Visitors: prospective volunteers/partners and community/guardians, equal weight. Actions in equal standing: learn (Blueprint), join (Rise with us), partner (Partner with us). Copy may be lightly edited, never changing a factual claim. Phones are first-class.

## Pinned (user): brand palette, Playfair Display + Montserrat, and four set pieces kept: the particle-bloom hero, the lamp string-pull lighting scroll story, the cards and flowers in the focus posters and stack cards, and the lit mission paragraph (word-by-word lighting).

## Direction contract
THESIS: "The Alcove, in Bloom." The site began as a tokonoma, one thing placed with patience in charged emptiness, and has since been planted: space still speaks, but the foundation's own playfulness has grown back in. Plain honest text and empty space win over the corporate-charity template.
OWN-WORLD: plaster cream ground with a fixed fine grain; wine and mulberry rooms; Dusty Pink and Ice Blue rooms; Dusty Blue for fills and actions; Dusty Blue Ink for blue text. Round forms: poster cards 44px, stack cards 48px, tiles 32px, pill buttons and a floating pill header, blob portraits, hairline frames drawn inside cards. Torn, deckled, perforated and stacked-paper edges between rooms, never the same shape twice on a page, the stacked-pages edge only for the footer. Heavy Playfair (800) headlines with an italic accent word; small wide-tracked Montserrat caps for controls only. Wine text on Dusty Blue, Dusty Pink and Ice Blue; cream text only on Wine and Mulberry. The beige favicon flower is the recurring bloom.
STORY: Visitors see candour first, understand three ways in (learn, join, partner) within the first viewport, and trust the foundation because its status and limits are stated plainly.
FIRST VIEWPORT: Floating Logo Cream pill header with logo and menu. Headline, lead and actions in the left 62%; the realistic bloom to the right and partly off the edge. The hero opens beige and the wine floods in; petals fall slowly.
FORM: Evolved from the Ikebana Alcove (the original challenger win) toward round, poster-like playfulness. The square-cornered, light-weight, iris-denim, wine-shelf-plank treatment is retired; do not restore it.

## Translations and decisions
Palette tokens keep their old names in code (--rum wine, --beet mulberry, --pink Dusty Pink, --blue Ice Blue, --denim Dusty Blue, --lemon Logo Cream). The top bar stays so the pinned scroll stories keep their geometry. Motion is compositor-only and has a lite mode for weak devices.
