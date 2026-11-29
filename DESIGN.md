---
name: Bloom & Rise Foundation
description: The Alcove, in bloom. Plaster cream and wine rooms, round playful cards, a dusty-blue and dusty-pink palette, torn-paper edges and a living garden of petals.
colors:
  logo-cream: "#FCF1DA"
  wine: "#570F1D"
  mulberry: "#6F2B34"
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
  card-poster-mulberry:
    backgroundColor: "{colors.mulberry}"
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

<!-- impeccable:design-map -->
Name: Bloom & Rise Foundation
Colors: primary: wine #570F1D; secondary: mulberry #6F2B34; tertiary: garnet #94404F; neutral: logo-cream #FCF1DA; primary: dusty-blue #8DA9C4; primary: dusty-blue-ink #485C70 (+6 more in the sidecar)
Fonts: Playfair Display (display, hero, headline, statement, title); Montserrat (body, lead, label)
Spacing: xs 8px, sm 14px, md 24px, lg 48px, section clamp(4rem, 9vw, 7rem)
Radius: hair 2px, menu 22px, tile 32px, card 44px, stack 48px, pill 999px
North Star: "The Alcove, in Bloom"
Rules:
- The Two Blues Rule. The site has exactly two blues: Ice Blue for light rooms and Dusty Blue for fills and actions.
- The Wine On Blue Rule. Text on Dusty Blue, Dusty Pink or Ice Blue is Wine.
- The Plaster Rule. The ground stays warm: nothing greys the cream.
- The Caps Are Controls Rule. Tracked uppercase Montserrat is only for things you act on or navigate by.
- The Poster Weight Rule. Playfair headlines are heavy (800) and set tight; the italic accent word is where the type softens.
- The Ambient Wine Rule. Every shadow is soft, wine-tinted and negatively spread.
Elevation:
- Header glass: 0 8px 32px rgba(87,15,29,.12)
- Menu panel: 0 16px 40px rgba(87,15,29,.2)
- Stack lift: 0 -18px 44px -14px rgba(87,15,29,.3)
- Button hover: 0 12px 26px -8px rgba(87,15,29,.45)
Don't:
- Don't introduce colours outside this palette, or a third blue.
- Don't set cream text on Dusty Blue or Ice Blue.
- Don't use petal or rose as a link colour.
- Don't repeat an edge shape on one page, or use the spiral-binding edge (retired).
- Don't add claims the status list in the site config does not support, or publish minors' photos or bios without consent.
- Don't slide into the corporate-charity template.
Do:
- Do use Wine text on Dusty Blue, Dusty Pink and Ice Blue; cream text only on Wine and Mulberry.
- Do keep to the two blues (Ice Blue, Dusty Blue) and use Dusty Blue Ink for blue text.
- Do keep cards round and framed with the 1px inset hairline.
- Do use a different torn edge for every room boundary on a page, and the stacked-pages edge for the footer only.
- Do keep everything compositor-only in motion (transform, opacity) and graceful under reduced motion.
- Do keep every page working at any width, in landscape, on touch and on weak devices.
Full: .impeccable/design-full.md (read a section when you need its detail)
