---
name: Bloom & Rise Foundation
description: The Alcove, in bloom. Plaster cream and wine rooms, round playful cards, a dusty-blue and dusty-pink palette, torn-paper edges and a living garden of petals.
colors:
  logo-cream: "#FCF1DA"
  wine: "#570F1D"
  garnet: "#94404F"
  old-rose: "#C65C6A"
  dusty-pink: "#B45A69"
  blush: "#F9DAD8"
  ice-blue: "#CFE3F3"
  dusty-blue: "#8DA9C4"
  dusty-blue-ink: "#485C70"
  beige-flower-shade: "#B08664"
  lamp-night: "#060102"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.8rem, 9vw, 6.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  hero:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.1rem, 3.8vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  statement:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2rem, 4.6vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1.18
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.2vw, 2.8rem)"
    fontWeight: 800
    lineHeight: 1.04
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  lead:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 2.2vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: ".74rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.16em"
rounded:
  hair: "2px"
  menu: "22px"
  tile: "32px"
  card: "44px"
  stack: "48px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "24px"
  lg: "48px"
  section: "clamp(4rem, 9vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.dusty-blue}"
    textColor: "{colors.wine}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-primary-hover:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.logo-cream}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.wine}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-ghost-hover:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.logo-cream}"
  header:
    backgroundColor: "{colors.logo-cream}"
    textColor: "{colors.wine}"
    rounded: "{rounded.pill}"
    height: "68px"
  card-poster-pink:
    backgroundColor: "{colors.dusty-pink}"
    textColor: "{colors.wine}"
    rounded: "{rounded.card}"
  card-poster-ice:
    backgroundColor: "{colors.ice-blue}"
    textColor: "{colors.wine}"
    rounded: "{rounded.card}"
  card-poster-wine:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.logo-cream}"
    rounded: "{rounded.card}"
  card-poster-dusty-blue:
    backgroundColor: "{colors.dusty-blue}"
    textColor: "{colors.wine}"
    rounded: "{rounded.card}"
  card-stack:
    backgroundColor: "{colors.dusty-pink}"
    textColor: "{colors.wine}"
    rounded: "{rounded.stack}"
  tile:
    backgroundColor: "{colors.ice-blue}"
    textColor: "{colors.wine}"
    rounded: "{rounded.tile}"
  input-field:
    backgroundColor: "{colors.logo-cream}"
    textColor: "{colors.wine}"
---

# Design System: Bloom & Rise Foundation

## Overview

**Creative North Star: "The Alcove, in Bloom"**

The site began as a tokonoma: one thing placed with patience in charged emptiness. It has since been planted. The plaster-cream ground with its fine grain, the wine rooms and the wide-tracked caps for controls remain; around them the foundation's own playfulness has grown back in: round poster and stack cards, pill buttons, a floating glass header, tilted ribbons, blob portraits, torn-paper edges between rooms, and flowers that wake on hover. Space still does a lot of the speaking, but now there is a garden in it.

The mood is warm, candid and unhurried, playful in a poster-like way, never corporate. Everything lives on one palette of cream, wine, rose and two quiet blues. Dusty Pink and Ice Blue colour the rooms; Dusty Blue carries the primary actions; Wine is the ink and the dark rooms. The large beige favicon flower is the recurring bloom: it rides the numbered-list rail, sits behind cards and page openers, and turns as you scroll.

Anti-reference: the corporate-charity template (stock hero, equal-weight tile wall, donate-first urgency). Where it and the Alcove disagree, plain honest text and empty space win.

**Key Characteristics:**
- Plaster cream ground with a fixed fine grain; hairline frames inside the cards (1px inset outline).
- Round, friendly forms: cards at 44 to 48px, tiles at 32px, pill buttons and a pill header; portraits as soft blobs with an outline ring.
- Rooms are separated by torn, deckled, perforated and stacked-paper edges, never the same shape twice on a page.
- The hero opens beige and the wine floods in; the lamp room starts in pitch dark and the light comes on as you scroll.
- Petals fall slowly down every page; the flowers are the favicon flower in beige or the drawn bloom.
- Heavy Playfair for voice, small wide-tracked Montserrat caps for controls.
- Shadows are ambient and wine-tinted; most depth comes from colour and edges.

## Colors

A small, binding palette. Token names in the code (CSS custom properties) are noted in brackets.

### Primary
- **Wine** (#570F1D, [--rum]): Text ink, the footer and dark rooms, ghost-button outline and hover fill, the hero once the red has flooded in. On Dusty Blue and Dusty Pink fills, wine is the text colour.
- **Dusty Blue** (#8DA9C4, [--denim], [--glacier]): Primary buttons, the blue card and tile variants, the blue ribbon and pattern tiles. Light enough that text on it is always wine, never cream.
- **Dusty Blue Ink** (#485C70, [--denim-ink]): A darker tone derived from Dusty Blue (45% Dusty Blue over deep navy) used only for blue text and strokes that must read on cream or pink: the current nav link, italic accents on pink, the rotating hero phrase, the focus ring.

### Secondary
- **Dusty Pink** (#B45A69, [--pink], [--leaf]): The pink rooms, pink poster and stack cards, the pink ribbon, script accents on dark rooms, petals, the selection highlight. Mid-dark, so wine text on it is about 3:1: use it for large type and short text, and prefer cream where text is small.
- **Mulberry** retired (2026-12-13): every former Mulberry surface (dark rooms, the dark card, [--beet]) is now Wine; text on it is Logo Cream.
- **Old Rose** (#C65C6A, [--rose]): Italic script accents inside headings, the stage marker, the cursor's petals on light ground, the stem line.

### Tertiary
- **Garnet** (#94404F, [--garnet]): Deep accent for illustration detail and the stem gradient.
- **Blush** (#F9DAD8, [--blush]): The palest pink, for tile faces and soft highlights.

### Neutral
- **Logo Cream** (#FCF1DA, [--lemon], [--bg]): The page ground, header band, and text on dark rooms.
- **Ice Blue** (#CFE3F3, [--blue]): The light blue rooms, cards and tiles.
- **Beige flower shade** (#B08664): The shadow tone of the beige favicon flower (the flower runs from this to Logo Cream).
- **Lamp night** (#060102): The pitch-dark room before the light comes on.
- **Hairline** (wine at 24% over transparent; cream at 26% on dark rooms): Every rule and inset frame.

### Named Rules
**The Two Blues Rule.** The site has exactly two blues: Ice Blue for light rooms and Dusty Blue for fills and actions. Any blue text uses Dusty Blue Ink, which is Dusty Blue darkened, not a third blue.

**The Wine On Blue Rule.** Text on Dusty Blue, Dusty Pink or Ice Blue is Wine. Cream text is reserved for Wine, Mulberry and the dark rooms.

**The Plaster Rule.** The ground stays warm: nothing greys the cream.

## Typography

**Display Font:** Playfair Display (with Georgia, serif)
**Body Font:** Montserrat (with system-ui, sans-serif)
**Label Font:** Montserrat, caps

**Character:** Playfair Display is the poster voice: heavy (800) for headlines and card titles, with its lighter italic as the accent word inside headings and the oversized card numbers at 900 (solid, lining numerals; list numbers start outlined and fill as you scroll, with dividers in the same ink). Montserrat does the plain talking, and as small wide-tracked caps it labels the controls.

### Hierarchy
- **Display** (800, clamp(2.8rem, 9vw, 6.5rem), 1.05): page h1.
- **Hero** (800, clamp(2.1rem, 3.8vw, 3.9rem), 1.04): the home headline, kept in the left 62% of the hero so it never meets the flower.
- **Headline** (800, clamp(2rem, 5vw, 3.5rem), 1.05): section h2.
- **Statement** (800, clamp(2rem, 4.6vw, 3.9rem), 1.18): the word-lit mission paragraph.
- **Title** (800, clamp(1.9rem, 3.2vw, 2.8rem), 1.04): card titles; every card reserves two lines so titles and text line up across a row.
- **Body** (400, 1rem, 1.7): Montserrat running text; lead capped at 56ch.
- **Label** (600, .74rem, 0.16em, uppercase): buttons, nav, footer column heads, toggles.
- **Script** (Playfair italic): the accent word in headings.

### Named Rules
**The Caps Are Controls Rule.** Tracked uppercase Montserrat is only for things you act on or navigate by.

**The Poster Weight Rule.** Playfair headlines are heavy (800) and set tight; the italic accent word is where the type softens.

## Layout

A floating glass header pill over one centred wrap (70rem, safe-area aware gutters). Home opens asymmetric: headline, lead and actions in the left 62%, the realistic bloom to the right and partly off the edge, pushed further right on wide screens. Sections breathe with clamp(4rem, 9vw, 7rem). Poster rows and the pinned "core values" row use equal-width cards; stack cards pin and overlap. Footer links sit in equal-width columns: four above 900px, two below, one at the narrowest. Every page opens at the very top.

Phones are first-class: the header measures itself and always fits, hero actions stack, the lamp room sizes to the screen, and the closing flowers move under the buttons. Large screens scale the type up (112.5% at 1920px, 137.5% at 2560px, 175% at 3440px).

## Elevation & Depth

Mostly flat and tonal. Depth is colour, edges and a few ambient wine-tinted shadows.

### Shadow Vocabulary
- **Header glass** (`0 8px 32px rgba(87,15,29,.12)` plus an inner top highlight): the floating bar.
- **Menu panel** (`0 16px 40px rgba(87,15,29,.2)`): dropdown nav.
- **Stack lift** (`0 -18px 44px -14px rgba(87,15,29,.3)`): pinned stack cards read as overlapping sheets.
- **Button hover** (`0 12px 26px -8px rgba(87,15,29,.45)`): fine-pointer hover only.

### Named Rules
**The Ambient Wine Rule.** Every shadow is soft, wine-tinted and negatively spread. No black, no hard offsets.

## Shapes

Round and playful. Cards 44px (posters) and 48px (stack cards), softening to 34px on phones; tiles 32px; the header and every button are pills; the nav dropdown is 22px. Cards carry a 1px inset outline at 30% of the current colour, drawn 12px inside the edge, so they read as mounted prints. Team portraits are organic blobs with a 2px mulberry ring offset 7px.

Section edges are torn-paper shapes (torn, soft tear, deckle, perforated, pinking-shears, cloud, ripple), each a repeating mask in the room's colour; a page never uses the same shape twice. The footer's edge is always the stacked-pages one (a lighter sheet peeking behind a torn one).

## Components

### Buttons
- **Primary:** Dusty Blue pill, Wine caps label (600, .74rem, 0.16em), a drawn arrow after the text. Hover (fine pointer): fills Wine with cream text, soft shadow, arrow slides 6px.
- **Ghost:** transparent, Wine text and 1px Wine border; hover fills Wine.
- **Hero buttons** change colour with the red flood: Dusty Blue and cream at the start, then the hero variants.
- **Focus:** 3px Dusty Blue Ink outline, 3px offset.

### Header
A floating Logo Cream glass pill, no blur (a static fill), tightening on scroll. The logo and the menu button measure the bar and always fit. Links are wine caps; the current page is Dusty Blue Ink with a Rose underline. The hamburger opens a full-screen Wine menu whose links draw an underline on hover or press.

### Cards (Posters, Stack Cards, Tiles)
- **Posters:** 44px, in Dusty Pink, Ice Blue, Mulberry and Dusty Blue in that order across the focus row; oversized solid lining numbers, a large beige favicon flower behind the text at low opacity that turns as you scroll. Titles and text align across cards.
- **Stack cards:** 48px, same four tones, a beige flower in the corner.
- **Tiles:** 32px on pink or blue tints with a 10px inset hairline.

### Rails and lists
Numbered lists run beside a rail. The flower rides it as a sticky marker at mid-screen, turning as you scroll, and the filled line ends at the flower.

### Flowers
The decorative flower is the favicon artwork in two colourings, both keeping its accents (darker rim, light streaks on each petal, golden centre): white/beige (`flower-white.webp`, rim #B08664 to cream) on coloured rooms, heroes and cards, and red (`flower-red.webp`, wine rim to rose petals) on the cream ground. The choice is automatic: every decorative flower is an `.fl` element painted from `--fl` / `--fl-rail`, which coloured containers switch to white. A replaced image gets a new filename, since these files are cached for 30 days.

### Lamp room
A copper pendant lamp on a rope sways continuously. The room starts pitch dark; on scroll the light flickers on, a soft beam and a pool of light appear, the headline lights, and cream words appear only where the light reaches (placed to avoid overlapping each other, the text or the lamp).

### Closing section
Two illustrated flowers cut from the supplied artwork stand either side of the call to action, resting on the footer's stacked-pages edge.

### Cursor
A petal cursor for fine pointers: rose petals on light ground, cream petals on dark ground. The style is judged from the real background colour under the pointer (remembered per element), rechecked on scroll, and hidden for touch.

### Inputs
Logo Cream fill, 1px Wine border, shared focus outline.

### Footer
Wine, with a pattern strip of bold geometric tiles (flowers, the symbols for women and men, petals, dots) above equal-width link columns and a giant wordmark.

## Do's and Don'ts

### Do:
- **Do** use Wine text on Dusty Blue, Dusty Pink and Ice Blue; cream text only on Wine (Mulberry is retired).
- **Do** keep to the two blues (Ice Blue, Dusty Blue) and use Dusty Blue Ink for blue text.
- **Do** keep cards round and framed with the 1px inset hairline.
- **Do** use a different torn edge for every room boundary on a page, and the stacked-pages edge for the footer only.
- **Do** keep everything compositor-only in motion (transform, opacity) and graceful under reduced motion.
- **Do** keep every page working at any width, in landscape, on touch and on weak devices.

### Don't:
- **Don't** introduce colours outside this palette, or a third blue.
- **Don't** set cream text on Dusty Blue or Ice Blue.
- **Don't** use petal or rose as a link colour.
- **Don't** repeat an edge shape on one page, or use the spiral-binding edge (retired).
- **Don't** add claims the status list in the site config does not support, or publish minors' photos or bios without consent.
- **Don't** slide into the corporate-charity template.
