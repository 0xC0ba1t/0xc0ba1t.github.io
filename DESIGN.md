---
name: c0ba1t
description: Flat full-bleed colour fields, a screen-wide wordmark, a pixel crow and square-pixel paint.
colors:
  windsor-blue: "#1c1f33"
  abbey-white: "#f3ebd3"
  night: "#101223"
  slate: "#2a2f49"
  sea: "#2e4a8c"
  powder: "#a9b9d6"
  lamp: "#f2b544"
  blush: "#edae8f"
typography:
  display:
    fontFamily: "Archivo Black, Arial Black, sans-serif"
    fontSize: "clamp(2.7rem, 11.6vw, 12.5rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.6vw, 5.2rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  accent:
    fontFamily: "Bodoni Moda, Didot, Georgia, serif"
    fontSize: "clamp(1.8rem, 4vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 2.1rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.6vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
  numeral:
    fontFamily: "Doto, ui-monospace, monospace"
    fontSize: "1.4rem"
    fontWeight: 900
rounded:
  block: "0.8rem"
  card: "1.2rem"
  panel: "2rem"
  pill: "99px"
spacing:
  gutter: "clamp(1rem, 3.8vw, 3.5rem)"
  section: "clamp(4rem, 9vw, 8rem)"
  stack: "1.6rem"
  column-gap: "4rem"
components:
  button-pill:
    backgroundColor: "{colors.abbey-white}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.4rem 0.35rem 1.6rem"
    height: "3.4rem"
  button-pill-on-light:
    backgroundColor: "{colors.night}"
    textColor: "{colors.abbey-white}"
    rounded: "{rounded.pill}"
  button-pill-ghost:
    textColor: "{colors.abbey-white}"
    rounded: "{rounded.pill}"
  chip:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 1.1rem"
  log-entry:
    rounded: "{rounded.card}"
    padding: "1rem 1.1rem"
  log-entry-broken:
    backgroundColor: "{colors.night}"
    textColor: "{colors.blush}"
  project-panel:
    rounded: "{rounded.panel}"
    padding: "clamp(1.6rem, 4vw, 3.5rem) {spacing.gutter}"
  back-to-top:
    backgroundColor: "{colors.sea}"
    size: "4rem"
---

# Design System: c0ba1t

## Overview

**Creative North Star: "The Crow Over the Wordmark"**

The site is a stack of flat colour fields that run edge to edge. Each one is a single solid colour with its own text colour, and moving from one field to the next is how the page is divided. Type does the large work: an Archivo Black giant as wide as the screen, a Hanken Grotesk sans line, and a Bodoni Moda italic that answers it.

The play comes from square pixels. The flat pixel crow (`public/images/crow.png`, original art, never redrawn) flies over the hero and leaves lamp-coloured pixel paint, perches on headings, the footer wordmark and the back-to-top button, and the drawings inside project pages are built from the same hard-edged squares. Against that, controls are fully round.

Work is shown with its insides visible: layer stacks, flows, bars drawn to scale, a log you can break, a Game of Life you can draw on. Effects adapt to the device and drop out when it cannot run them; the page still reads complete.

**Key Characteristics:**
- Full-bleed solid fields, no gradients for decoration
- Screen-wide uppercase wordmarks and names
- Sans line plus italic serif answer
- Dot-matrix numerals for counts, dates and hashes
- Round pills with a round arrow, square pixels everywhere playful

## Colors

A deep navy and warm off-white pair, broken up by saturated whole-section accents.

### Primary
- **Windsor Blue** (`windsor-blue`): the default page field, the hero, and the text colour on Abbey White.
- **Abbey White** (`abbey-white`): text on every dark field, the light field, and the default pill.

### Secondary
- **Lamp** (`lamp`): a whole field, the pixel paint, live cells, the focus ring on dark fields, selection, form accent and the marquee separators.
- **Sea** (`sea`): a whole field, the back-to-top button, scrollbar thumb.
- **Blush** (`blush`): a whole field, and the text of a broken log entry on Night.

### Neutral
- **Night** (`night`): the darkest field (marquee, footer, open menu), and the text colour on Lamp and Blush.
- **Slate** (`slate`): backing of the small noise frames in the image-model drawing.
- **Powder** (`powder`): the scroll-speed readout and dot grid inside pixel drawings. A quiet accent, never a field.

Hairlines and row washes are not separate colours: they are `currentColor` mixed with transparent (22 to 40% for rules, 8% for row hover), so they work on every field.

### Named Rules
**The Field Pair Rule.** A field sets background and text together: Blue, Night and Sea take Abbey White; Abbey White takes Windsor Blue; Lamp and Blush take Night. Components inside inherit `currentColor` and do not pick their own text colour.

**The Invert Rule.** On light fields (Abbey White, Lamp, Blush) the pill turns Night with an Abbey White arrow disc.

## Typography

**Display Font:** Archivo Black (with Arial Black)
**Serif Accent:** Bodoni Moda italic (with Didot, Georgia)
**Body Font:** Hanken Grotesk Variable (with system-ui)
**Numeral Font:** Doto 900 (with ui-monospace)

**Character:** A heavy grotesque shouts, a high-contrast italic answers, a plain sans carries the reading, and a dot-matrix face counts.

### Hierarchy
- **Display** (400, up to 12.5rem, 0.88): page titles, project names and the wordmark, always uppercase. Project names are sized to fit their own length on one line, and long ones break at a chosen point below 40rem.
- **Headline** (600, clamp 2.4 to 5.2rem, 1): section headings. An italic second line, set as a block at 1.14em in Bodoni, may follow.
- **Accent** (400 italic, 1.02): the one-sentence line under a giant title or project name, capped near 18 to 22ch.
- **Title** (600, clamp 1.4 to 2.1rem, 1.15): row headings.
- **Lede** (400, clamp 1.1 to 1.45rem, 1.4): opening paragraph of a section.
- **Body** (400, 1.0625rem, 1.55): running text, capped at 54ch.
- **Label** (600, 0.9 to 1rem): pills, nav, chips, footer rule lines. Sentence case.
- **Numeral** (Doto 900): dates, hashes, parameter counts, the speed readout.

### Named Rules
**The Sans Then Italic Rule.** The italic serif only answers a sans or display line. It never sets body copy, labels or controls.

**The Dots Count Rule.** Doto is for values that are counted or computed, plus the DOOM label. Never for prose.

## Layout

Every section is full width. Inner spacing is the fluid `gutter` on the sides and `section` padding above and below; there is no centred max-width container. Text is held to a measure instead.

Two-column sections (`split`) are one column until 62rem, then 1fr and 1.15fr with a 4rem gap. The hero foot goes two-column at 60rem, with the headline bottom left and the lede and pills bottom right. Navigation links replace the Menu button at 56rem, and list rows gain their two columns there too. Below a 3:4 aspect ratio the hero wordmark stacks into two lines. The hero fills the small viewport height less the header.

Large projects are sticky stacked panels that overlap by 1.5rem. Panels stop sticking below 60rem width or 40rem height. Touch targets are at least 2.75rem, and safe-area insets are respected at the screen edges.

## Elevation & Depth

Flat. Depth comes from field colour and from one field sliding over another. Only two things cast a soft shadow, because they physically sit above the page.

### Shadow Vocabulary
- **Panel lip** (`box-shadow: 0 -1.5rem 3rem -2rem #0009`): top edge of a stacked project panel. Removed on light-tier devices.
- **Floating control** (`box-shadow: 0 0.8rem 1.6rem -0.6rem #000a`): the back-to-top button.

### Named Rules
**The Flat Field Rule.** Sections, rows, chips and diagrams carry no shadow. Separate them with colour or a `currentColor` line.

### Motion
One easing, `cubic-bezier(0.16, 1, 0.3, 1)`: arrow turns 45 degrees on hover (250ms), row names slide 1rem (300ms), pills press to 0.97. Hover effects apply only to fine pointers. The marquee runs on a 38s linear loop and speeds up with scrolling on full-tier devices. A tier set before first paint (0 still, 1 light, 2 full) decides which effects run, and reduced motion turns off all animation and transitions.

## Shapes

Controls are fully round: pills, chips, the arrow disc, the menu button, the back-to-top circle. Containers are softly rounded: diagram blocks 0.7 to 0.8rem, log entries and boards 1.2rem, panel tops 2rem. Outlines are 2px `currentColor`; hairlines are 1px. Pictures and paint are hard square pixels with `image-rendering: pixelated`. Fields themselves have square edges, except the stacked panels.

## Components

### Buttons
Round, confident pills with the arrow in its own disc.
- **Shape:** fully rounded, 3.4rem tall (2.9rem in the header).
- **Primary:** Abbey White with Night text and a Night disc; inverted on light fields.
- **Ghost:** transparent with a 2px inset `currentColor` ring and an Abbey White disc; used beside a primary on dark fields.
- **Hover / Focus:** the arrow rotates 45 degrees; press scales to 0.97; focus is a 3px Lamp outline offset 3px (Night on Lamp and Blush).
- **Text link:** 600, underlined, 2.75rem tall; underline thickens to 3px on hover.

### Chips
2px `currentColor` outline, fully round, 600. A huge variant sets them in uppercase Archivo Black for skill lists. They are not selectable.

### Cards / Containers
- **Log entry:** 2px outline, 1.2rem radius, joined to the next by a 2px vertical link. When broken it turns Night with Blush text and the link becomes dashed.
- **Project panel:** a whole field with a 2rem rounded top: fitted giant name, italic line, stack list and pill on one side, a diagram on the other.
- **Diagram:** inline figure in `currentColor`: outlined layer stack (top layer filled), round-node flow, scaled bars, or a pixel drawing, with a small caption that says what is a drawing and what is real.

### Inputs / Fields
Borderless, transparent, a single 1px underline, 600 at 1.15rem, inheriting the field colour. Focus uses the global outline.

### Navigation
Brand in uppercase Archivo Black at left, 600 links in the middle, a "Say hello" pill at right, over a 1px translucent rule. The current page gets a small square marker. Below 56rem a round outlined Menu button opens a Night sheet of large uppercase Archivo links, current one in Lamp. The footer is a Night field with underlined links above the screen-wide wordmark and the perched crow.

### Rows
Full-width lines split by 2px translucent rules: an uppercase Archivo name (or a sans title) with its description. In the work index each row is its own colour field, and on hover the name slides right.

### The Crow Stage
The hero of the home, contact and 404 pages: a screen-wide word, the crow on the cap line of its last letter, following the pointer and painting Lamp squares that break up after about two seconds. A short hint line says so. On the still tier the crow simply sits.

## Do's and Don'ts

### Do:
- **Do** build a new section as one full-bleed field with its paired text colour.
- **Do** let rules, outlines and diagrams use `currentColor` so they survive any field.
- **Do** use the original crow art, pixelated, and draw new illustrations from square pixels.
- **Do** check every effect on the still and light tiers; content must read complete without it.
- **Do** write in plain first person.

### Don't:
- **Don't** redraw, smooth or recolour the crow.
- **Don't** replace the full-bleed fields with a centred intro and a card grid.
- **Don't** add shadows to flat fields, rows or chips.
- **Don't** set prose or controls in Doto or Bodoni italic.
- **Don't** invent testimonials, clients, usage numbers or any fact outside the CV and repositories.
