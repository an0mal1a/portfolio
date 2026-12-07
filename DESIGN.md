---
name: Pablo Diez
description: A product keynote for one independent builder, set in Apple's calm component language on a warm film-black stage.
colors:
  ground: "#0c0b0a"
  raise: "#151311"
  raise-2: "#1e1b18"
  tile: "#1a1816"
  tile-2: "#25221e"
  ink: "#eeeae3"
  ink-2: "#cfc9bf"
  mute: "#8a847b"
  faint: "#57524b"
  line: "rgb(238 234 227 / 0.12)"
  line-strong: "rgb(238 234 227 / 0.24)"
  ink-wash: "rgb(238 234 227 / 0.08)"
  ink-wash-hover: "rgb(238 234 227 / 0.14)"
  tally: "#ff4d2e"
  tally-hover: "#ff6a4f"
  on-tally: "#0c0b0a"
  error: "#f4a08d"
  screen-paper: "#f4f3f0"
typography:
  display:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, min(6.37vw, 10.2svh), 5.5rem)"
    fontWeight: 720
    lineHeight: 0.9
    letterSpacing: "-0.032em"
  page:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.2rem + 5vw, 5.25rem)"
    fontWeight: 760
    lineHeight: 0.98
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.2rem + 4vw, 4.5rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2vw, 3rem)"
    fontWeight: 720
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  tile-title:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.15rem + 0.6vw, 1.75rem)"
    fontWeight: 720
    lineHeight: 1.12
    letterSpacing: "-0.024em"
  item:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  reading:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.7
  secondary:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Gantari, Gantari Fallback, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: "Azeret Mono, Azeret Fallback, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  check: "0.375rem"
  field: "0.75rem"
  icon: "1rem"
  group: "1.125rem"
  panel: "1.25rem"
  tile: "clamp(1.25rem, 0.95rem + 0.9vw, 1.75rem)"
  screen: "clamp(0.625rem, 0.4rem + 0.6vw, 1rem)"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 5vw, 5rem)"
  section: "clamp(6rem, 3.5rem + 9vw, 11.25rem)"
  header: "clamp(4.25rem, 3.6rem + 1.6vw, 5.5rem)"
  container: "90rem"
  tile-pad: "clamp(1.75rem, 3.2vw, 2.75rem)"
  tile-gap: "clamp(0.875rem, 1.6vw, 1.25rem)"
components:
  button-primary:
    backgroundColor: "{colors.tally}"
    textColor: "{colors.on-tally}"
    rounded: "{rounded.pill}"
    height: "3.25rem"
    padding: "0 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.tally-hover}"
    textColor: "{colors.on-tally}"
  button-ghost:
    backgroundColor: "{colors.ink-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "3.25rem"
    padding: "0 1.6rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink-wash-hover}"
  round-button:
    backgroundColor: "{colors.ink-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "2.75rem"
  round-button-hover:
    backgroundColor: "{colors.ink-wash-hover}"
  segmented-control:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.mute}"
    rounded: "{rounded.pill}"
    padding: "0.25rem"
  segment-active:
    backgroundColor: "{colors.tile-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "2.5rem"
    padding: "0 1.125rem"
  chip:
    backgroundColor: "rgb(238 234 227 / 0.06)"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    height: "2.5rem"
    padding: "0 1.1rem"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  input:
    backgroundColor: "rgb(238 234 227 / 0.04)"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.8rem 1rem"
  tile:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "{spacing.tile-pad}"
  tile-hover:
    backgroundColor: "{colors.tile-2}"
  group-list:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.ink}"
    rounded: "{rounded.group}"
    padding: "0.75rem 1.125rem"
  icon-well:
    backgroundColor: "{colors.tile}"
    textColor: "{colors.ink}"
    rounded: "{rounded.icon}"
    size: "3.5rem"
  popover:
    backgroundColor: "{colors.tile-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.group}"
    padding: "1rem 1.125rem 1.125rem"
    width: "min(20rem, calc(100vw - 2rem))"
  panel:
    backgroundColor: "{colors.raise}"
    rounded: "{rounded.panel}"
    padding: "clamp(1.5rem, 3.5vw, 3rem)"
  screen:
    backgroundColor: "{colors.screen-paper}"
    rounded: "{rounded.screen}"
---

# Design System: Pablo Diez

## Overview

**Creative North Star: "The Keynote Stage"**

One independent builder presents his own work on a dark stage. The ground is warm film black, the type a warm off-white, and the only colour in the room is a single red-orange tally light that means "act here" or "this is live". Shipped products walk on as real recordings and stills of the running product, never as illustrations or mockups.

On that stage the furniture is Apple's baseline component language (owner decision, 2026-12-08, replacing the brandboard spec sheet the owner found "muy cuadrado, ancho, sobrecargado"; the dark ground was kept over alternating light sections). Content sits in **graphite tiles** with large continuous corners and no borders, separated by air rather than rules; a product's still rises out of a tile's bottom edge; chapters are a **segmented control**; lists are **inset grouped lists** with hairlines inset from the text; quiet controls are **round ink-wash buttons**; secondary text is simply grey. Headings stand alone, there is no label above any title, and nothing is dressed as machine text. Type still does the heavy lifting: Gantari, heavy and tightly tracked at heading scale, calm at reading scale.

Motion is choreographed and earned: the stage entrance, the Vestta tour walking its chapters while the active segment fills, stills that rise and start playing when a pointer rests on their tile, headings that rise in once, a contribution graph that lights up. Everything renders its final state without JavaScript and under reduced motion. The system refuses the dark-dev-portfolio template (glass, stack-logo walls, gradient text, terminal theatre) and the "Awwwards" spec sheet (register tags, crop marks, mono capitals, ruled cells to the edges).

**Key Characteristics:**
- Warm film-black ground (no pure black, no cool greys); ink, greys and graphite share one warm hue.
- One accent, tally, reserved for the primary action and live data.
- Gantari for all text; Azeret Mono only for literal HTTP header and response lines.
- Graphite tiles with large continuous corners, no borders, depth from a tonal step; separated by air.
- Inset grouped lists, segmented controls, round paddle and play buttons, pill buttons.
- Real material: product recordings and stills, live API data, the owner's own words, real certificates.
- No kickers, labels, tags or badges above or beside titles; secondary information is grey text.

## Colors

A warm monochrome stage with one signal colour, layered in three steps: ground, graphite tile, lighter graphite.

### Primary
- **Tally Red-Orange** (`tally`): the one colour. The primary action pill ("Cuéntame tu proyecto"), the skip link, text selection and the input caret; and live data only: the operational status dot (footer, built-daily line), today's cell in the contribution graph, security headers confirmed as received and the summary dot when all arrived, the "runs this site" dots in About's tools, lab sync progress and live stops in the lab's request path. 5.95:1 against ground. Hover lifts to **Tally Glow** (`tally-hover`). Text on tally is ground (`on-tally`).

### Neutral
- **Film Black** (`ground`): the stage. Page background, solid header, mobile sheet.
- **Graphite Tile** (`tile`): the container of the Apple-baseline sections: service bento tiles, the security tile and its live-check tile, the repair-process tile, About story tiles, grouped lists, certificate cards, the segmented control's track, icon wells. Close enough to the ground that the tile reads as a soft step, not a box.
- **Lighter Graphite** (`tile-2`): a control or a hover on a tile: the active segment, a hovered tile or card, step numbers, icon squares inside a grouped list, the link-preview popover.
- **Raised Black** (`raise`) and **Raised Black Hover** (`raise-2`): the older raised panel, still carrying the contact form, the lab system panel, service-landing panels, the English-content note, the About portrait frame and project-figure fallbacks; `raise-2` for inline code and skeletons.
- **Warm Ink** (`ink`): headings, primary text, active nav, selected chips, focus outline, the brand lockup (16.6:1 on ground).
- **Warm Ink 2** (`ink-2`): body copy, leads, pitches, captions under the Vestta screen (12.3:1).
- **Warm Mute** (`mute`): every secondary line: meta, fact labels, grouped-list group names and notes, the story dek and byline, step bodies, inactive segments. Passes AA as text (5.3:1 on ground).
- **Warm Faint** (`faint`): non-text marks only (idle status dots, separators between practice facts, zone dots). About 2.5:1.
- **Hairline** (`line`) and **Strong Hairline** (`line-strong`): inset dividers inside grouped lists and the live check, field borders, the header underline; `line-strong` for field hover and the checkbox.
- **Ink Wash** (`ink-wash`, hover `ink-wash-hover`): the fill of every quiet round control and the ghost pill.
- **Screen Paper** (`screen-paper`): the light letterbox behind recordings and stills while they load.

### Semantic
- **Warm Error** (`error`): field errors, failed sends, degraded/down status dots, missing security headers (9.6:1).

### Named Rules
**The One Tally Rule.** Tally marks exactly two things: the primary action and live data. Never a heading, an icon, a border, a hover tint, a tag or a decoration. If a screen shows tally on something that is neither, it is wrong.

**The Faint Is Not Text Rule.** `faint` (about 2.5:1) is for marks only. Any readable text uses `mute` or brighter.

**The Grey Is The Label Rule.** What a label used to do, grey text now does: a fact's name is `mute` beside its value in `ink`, a group's name is `mute` above its list. No capitals, no tracking, no colour chips.

## Typography

**Display / Body Font:** Gantari (variable 100-900, self-hosted, metric-matched Arial fallback)
**Mono Font:** Azeret Mono (variable, self-hosted, Courier New fallback), literal machine text only

**Character:** A heavy, tightly tracked geometric grotesk at keynote scale over a calm body in the same family. Weight carries hierarchy (720-760 headings, 600-700 names and links, 400 prose), never colour or case.

### Hierarchy
- **Display** (720, `clamp(2.75rem, min(6.37vw, 10.2svh), 5.5rem)`, 0.9): the home stage headline only, centred, two lines. Stage sizes follow the smaller of width and height.
- **Page** (760, `clamp(2.5rem, 1.2rem + 5vw, 5.25rem)`, 0.98): inner page h1s (`h-page`). The story article's headline is a calmer reading-page variant (740, up to 3.75rem); service landings use 760 up to 4.25rem.
- **Headline** (750, `clamp(2.25rem, 1.2rem + 4vw, 4.5rem)`, 1.02): every home and About section heading (`h-section`). One size for every story beat.
- **Title** (720, `clamp(1.75rem, 1.2rem + 2vw, 3rem)`, 1.04): sub-sections (`h-sub`: "Fuera de la pantalla.", "Cómo trabajo", "Herramientas").
- **Tile Title** (720, `clamp(1.375rem, 1.15rem + 0.6vw, 1.75rem)`, 1.12): the heading inside a tile or open grid item: story tiles, protections, principles, the featured certificate's name before it grows. Service tiles set it a step larger (up to 2.25rem, wide tiles 2.75rem).
- **Item** (700, `clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem)`, 1.25): trades, story-page subtitles (up to 1.4375rem), service-landing rows, certificate cards (1.1875rem).
- **Lead** (400, `clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem)`, 1.5, `ink-2`): the paragraph under a section heading, about 46ch.
- **Body** (400, 1.0625rem, 1.55): prose, 40-60ch.
- **Reading** (400, `clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)`, 1.7, `ink-2`): the story article only.
- **Secondary** (400, 0.9375rem, about 1.45, `mute`): fact lines, meta, notes, counts, the story byline; grouped-list group names at 600.
- **Label** (600, 0.875rem): form labels, legends.
- **Mono** (400-500, 0.8125rem, 1.65): literal HTTP header lines and the response line in the security live check; inline `code` in case-study prose.

All headings get `text-wrap: balance`; paragraphs `text-wrap: pretty`. Numbers in meta, steps and counts use tabular figures.

### Named Rules
**The Literal Mono Rule.** Azeret Mono appears only where the text is literally machine text: an HTTP header line, a response line, inline code. Never as a technical costume for labels, numbers, nav or captions.

**The Title Stands Alone Rule.** No eyebrow, kicker, overline, section number, tag or uppercase tracked label above or beside any heading, at any level. If something must be said about a title, it goes under it in grey.

## Layout

- **Container:** `container-x`, max 90rem, side padding `--gutter` (`clamp(1rem, 5vw, 5rem)`), 16px on a 390px phone. Single media are narrower: the Vestta screen caps at 68rem, the story column at 42rem.
- **Section rhythm:** every section opens with `padding-top: var(--section)`.
- **Section head:** heading and lead stacked left (gap 1.25rem), lead about 46ch; the Vestta showcase centres its head. About's certificates keep a 7fr / 5fr head from 64rem. The space from head to content is `clamp(2.5rem, 5vw, 3.75rem)`.
- **Bento:** one column on phones, two from 48rem, wide tiles across both; from 64rem a wide tile splits 5fr text / 7fr product (`flip` mirrors it). Gap `--tile-gap`.
- **Open grids:** principles and protections run two columns from 48rem with generous air (row gap up to 4rem, column gap up to 5.5rem) and no dividers; trades three columns from 48rem; grouped tool lists 1 / 2 (40rem) / 3 (64rem); certificate cards 1 / 2 (48rem) / 3 (64rem).
- **Carousel:** the About story is a full-bleed row of tiles (`clamp(16.5rem, 78vw, 22.5rem)` wide) that starts at the container edge and runs to the window's, scroll-snapped, paddles bottom right; on phones (35rem and below) the paddles give way to a ghost pill to the whole story.
- **Reading column:** the story article is one 42rem column centred on the stage.
- **Header:** fixed; `--header-h` when solid; anchors scroll with `scroll-padding-top: header + 1rem`.
- **Breakpoints in use:** 35rem, 40rem, 48rem, 56rem, 64rem (`lg`, desktop nav and splits), 72rem; `xs` 24rem and `3xl` 112rem exist.
- Verify at 390px and 1440px. No horizontal page scroll; only the story carousel, the segmented track on phones, the work rail and the contribution graph scroll sideways inside themselves.

## Elevation & Depth

Tiles are flat: depth comes from their tonal step off the ground (`tile` on `ground`, `tile-2` on hover), never a border or shadow. Media and floating things are lit: a long soft shadow pulled far below, and a 1px edge of light.

### Shadow Vocabulary
- **Screen edge** (`box-shadow: 0 0 0 1px rgb(238 234 227 / 0.08), 0 40px 80px -40px rgb(0 0 0 / 0.9)`): the Vestta screen.
- **Rising still** (`box-shadow: 0 0 0 1px rgb(238 234 227 / 0.06), 0 -20px 50px -30px rgb(0 0 0 / 0.8)`): a product still rising from a tile's bottom edge.
- **Popover** (`box-shadow: 0 0 0 1px rgb(238 234 227 / 0.08), 0 28px 56px -16px rgb(0 0 0 / 0.75)`): the story link preview.
- **Lit document / screen** (`box-shadow: 0 1px 0 rgb(238 234 227 / 0.1) inset, 0 36px 70px -24px rgb(0 0 0 / 0.85)`): the featured certificate, case premiere; rail and figures use `0 30px 60px -28px` / `-30px`.
- **Panel** (`box-shadow: 0 1px 0 rgb(238 234 227 / 0.06) inset, 0 40px 80px -40px rgb(0 0 0 / 0.9)`): the raised panel.
- **Floor reflection**: under each work-rail screen, the poster flipped, 20% opacity, blurred, fading out.
- **Key light**: the stage portrait fades to `ground` under the headline; on fine pointers a warm radial light follows the cursor a little. Certificate cards catch a soft radial light from the pointer (ink at 7%).

### Named Rules
**The Light-Not-Lines Rule.** Depth is carried by tone and light. Tiles have no border and no shadow; media carry a 1px edge of light and a long soft shadow. Never a coloured glow, glass or backdrop blur, or a decorative border around a container.

## Shapes

- **Tiles** (`--radius-tile`, 20-28px fluid, large continuous corners): service tiles, the security tiles, the process tile, story tiles, certificate cards and documents, the Vestta screen.
- **Grouped lists and popovers** (`--radius-group`, 18px).
- **Panels** (`--radius-panel`, 20px): the older raised container and the About portrait.
- **Screens** (`--radius-screen`, 10-16px fluid): the work rail, project figures, case premiere, client stages.
- **Icon wells** (1rem on a 3.5rem square; 0.75rem on 2.5rem inside grouped rows).
- **Rising stills:** only the top corners rounded (0.75rem); on wide tiles only the corner facing the text, the other edges run off the tile.
- **Pills (999px)** for every control: buttons, chips, segments and their track, round buttons, step numbers, status dots, progress bars.
- **Fields** (12px), checkbox (6px), contribution cells (10px squares, 2.5px corners).
- **The P mark** is fixed geometry from the brand kit (chamfered top bar, vertical foot, rising middle). The lockup uses `ink` on dark grounds; favicon, app icons and social cards use Signal Orange (`#FF4D2E`).

## Components

### Buttons
Keynote pills: solid, confident, never outlined (`components/ui/UiButton.vue`).
- **Shape:** fully rounded, weight 700, tracking -0.01em, line-height 1.
- **Primary (tally):** `tally` with `on-tally` text. Sizes sm 2.375rem, md 3.25rem, lg fluid up to 4.5rem. One per screen region: the contact action or the form submit.
- **Ghost:** `ink-wash` fill, `ink` text, weight 600 ("Ver el caso", "Leer mi historia").
- **States:** hover changes fill only; a trailing Lucide icon nudges 0.15em right; active scales to 0.98; disabled 50%. Focus is the global 2px `ink` outline at 4px offset.

### Round button
The quiet control (`round-btn`): a 44px ink-wash circle with a 20px Lucide icon in `ink`; hover to `ink-wash-hover`, disabled at 35%. Carousel paddles, Vestta pause/play, the arrow on the story's closing tile (inverts to ink with a ground arrow when its tile is hovered).

### Links
- **Link more:** weight 600, `ink`, no underline, a trailing Lucide chevron that slides 3px right on hover. The default way to lead somewhere, including "Ver el servicio" inside tiles.
- **Link quiet:** inline text link whose 1px underline fades in on hover.
- **Story reference:** `ink`, 1px underline at 32% ink (0.22em offset) that firms to full on hover and focus.

### Segmented control
A pill track in `tile` with 0.25rem padding; segments 2.5rem high (2.75rem on phones), 0.9375rem / 600 in `mute`, the active one on `tile-2` in `ink`. In the Vestta showcase the active segment fills left to right with a 10% ink layer as its stretch of the recording plays, then hands over to the next. On phones the track scrolls inside itself, keeps the chosen segment centred, and fades the edge that has more segments past it.

### Chips
Pill, 2.5rem, 0.9375rem / 600, `ink-2` on a 6% wash; hover 12% and `ink`; selected inverts to `ink` with `ground` text. The contact form's project kind and the projects filter.

### Tiles
- **Corner:** `--radius-tile`. **Background:** `tile`, `tile-2` on hover when the whole tile is a link. **Border / shadow:** none. **Padding:** `--tile-pad`.
- A tile holds one idea. Content inside is separated by air; hairlines appear only where a tile folds a list (the live check).

### Service bento (home)
"Del código al destornillador.": Web (wide), Software and CRM (half), IA (wide, mirrored). Each tile is its service's link (the name's `::after` covers the tile; focus outlines the tile): name, pitch, "Ver el servicio", then the real still (`components/media/WorkShot.vue`) rising from the bottom edge, lifting 6px on hover while its recording fades in over it (fine pointers). Below, "Fuera de la pantalla.": three trades in an open row, each a Lucide icon in a 3.5rem `tile` icon well, a 700 name and one line; then one process tile with four numbered steps (2rem `tile-2` number circles, 700 title, `mute` body) and a link-more to the repair landing.

### Vestta showcase (home)
Centred heading, lead, ghost "Ver el caso" and a link-more to the live site; one large `tile`-cornered screen (16:10, max 68rem) playing the real tour (`ScreenVideo`); under it the segmented control of the tour's four chapters and a round pause/play; under that one caption that crossfades to the playing chapter (its name bolded only on phones, where the segment may be scrolled away). Pressing a segment seeks there. Without JS the first chapter reads as chosen and the poster stays; under reduced motion the recording waits on its poster with native controls and no play button.

### Security (home)
"Lo que no se ve también está hecho.": one tile with the four protections two to a row, each a Lucide icon (stroke 1.5, 2.5rem), a tile title, a body and quiet fact lines (`mute` name, `ink` value). Below, a slim `tile` `<details>`: a status dot, "Compruébalo en esta web" and the count, and "Ver" with a chevron that turns; open, it shows the literal response line and header lines in mono with a plain explanation beside each from 56rem. Dots: `ink-2` configured (server render), `tally` received, `error` missing. Works without JS.

### Inset grouped list
`group-list`: a `tile` group with `--radius-group` corners and clipped overflow; rows at least 3.25rem, padded 0.75rem 1.125rem; rows split by a `line` hairline that starts at the text's left inset and runs to the right edge. A group's name sits above it in 0.9375rem / 600 `mute`, with a small Lucide icon. About tools (name 600, where it is used in `mute`, a tally dot on tools that run this site, explained by a legend), About training (a real `<table>`: icon square, name 700 with detail in `mute`, place in `ink-2`, dates right-aligned in `mute`; folded into a two-line grid on phones).

### Story carousel (About)
"Cómo llegué hasta aquí.": text-only tiles, each a tile title and one or two of the owner's own sentences in `ink-2`; no ages, years or labels above the title. The last tile is a link to the whole story: a round arrow at the top, the title and the reading time in `mute` at the bottom. Round paddles from 35rem; on phones a ghost pill instead.

### Principles (About)
"Cómo trabajo": an open two-column list with no container: Lucide icon (stroke 1.5, 2.5rem), tile title, body, and one quiet practice line in `mute` with `faint` middots.

### Certificates (About)
The featured document (10:7, tile corners, lit, dimmed to 0.86 and full light on hover, a round ink zoom button) beside its name, the meta line under it (issuer, date, hours in `mute`), what it covered, the owner's note at 600 and the verify link. The rest as cards three to a row: `tile` fill, the document flush on top at 16:10, name, meta, note clamped to three lines, verify link; on a fine pointer a card leans up to a few degrees and catches a soft light. Phones show compact rows with a thumbnail. Any document opens whole in a full-screen `<dialog>`.

### Story article (`/mi-historia`)
One 42rem column on the stage: headline (740, up to 3.75rem), dek in `mute`, a byline (round 2.75rem portrait, name 650, role in `mute`, reading time and date pushed right). Chapters under discreet 700 subtitles; prose at Reading size in `ink-2`; no dates or ages highlighted. Every repository, platform, person and project the owner names is a story reference that previews itself. Ends on "Mi vida." at 700 in `ink`. No entrance or scroll motion.

### Link preview (story)
A `tile-2` popover, 20rem wide, `--radius-group`, Popover shadow, placed above or below the link's line box and lifting 6px into place. Order: title (700), source line with a small Lucide icon in `mute` (github.com/…, "Caso de estudio", or the site's host), then one line in `ink-2` clamped to three; repositories add live language, stars and last push in `mute`; projects lead with their case image (16:10, 10px corners). Opens after a short rest on a fine pointer or on keyboard focus; touch goes straight to the link. `aria-hidden`: the link text carries the meaning.

### Inputs / Fields
12px radius, 1px `line` border, 4% wash, 1.0625rem text, `mute` placeholders, tally caret. Focus: border `ink`, wash 6%, a 3px `rgb(238 234 227 / 0.12)` ring. Errors in `error`, live and hidden when empty. Checkbox 20px, 6px radius, checks to `ink`.

### Panel
The older raised container: `raise`, 20px corners, Panel shadow, padding `clamp(1.5rem, 3.5vw, 3rem)`. Carries the contact form on every page, the lab system panel and the service-landing tool and process panels.

### Navigation
- **Stage header (home, over the hero):** transparent, logo left, five links right in `ink`. No CTA.
- **Solid header:** `ground` with a hairline underline, links in `ink-2` (hover and active `ink`), the small tally pill.
- **Mobile (below 64rem):** a round menu button opens a full-height `ground` sheet with large links and a large tally pill.

### Stage (home hero, unchanged)
Full-height (`max(100svh, 40rem)`), the portrait covering the stage, the centred display headline over the chest, lead, the large tally pill and a "Ver proyectos" link-more; issuer marks at 0.6 opacity under the actions. Entrance "Mezcla": headline words rise from 118% (75ms stagger), the headline settles into place while the portrait rises out of black (opacity with brightness from 15%, 1.9s), then lead and actions arrive out of an 8px blur, then the nav. A pre-paint flag holds the start pose only when JS runs and motion is allowed; a CSS failsafe reveals everything at 2.8s.

### Product media
`ScreenVideo` (featured recordings) and `WorkShot` (stills in tiles) serve `public/media/<name>.{jpg,av1.mp4,mp4}`: poster or still always, AV1 first, H.264 fallback, muted, looping, inline. Recordings load only when near view and pause off screen; a still's recording arms on the first pointer rest over its `[data-window-host]` tile and crossfades in over 0.4s. Under reduced motion recordings stay on their poster with native controls.

### Contribution graph and status dot
A year of contributions as 10px cells in five steps of ink wash, today in tally, a readout on hover. Status dots are 7-8px pills: `faint` checking, `tally` operational (breathing at 2.4s in the built-daily line), `error` degraded; always beside text that says the same, inside `aria-live`.

### Motion
- **Eases:** `--ease-out-expo` for movement, `--ease-out-quart` for colour and opacity, `--ease-in-out-expo` for the stage settle.
- **v-reveal:** headings and leads rise 1.75rem out of a 6px blur once, staggered 110ms, only when they start below the fold.
- **Playback:** the Vestta tour walks its chapters (rAF), the active segment fills, the caption crossfades (0.45s) and rises 6px.
- **Pointer:** tiles brighten to `tile-2` (0.3s); a rising still lifts 6px (0.7s) and its recording fades in; certificate cards lean towards a fine pointer; link previews lift in (0.35s).
- **Reduced motion:** every transition and animation collapses to its final state; videos stay on posters; previews appear without movement.

## Do's and Don'ts

### Do:
- **Do** keep tally for the primary action and live data only (status dots, today's graph cell, received security headers, the "runs this site" dots, lab sync progress).
- **Do** hold a section's content in graphite tiles (`tile`, `--radius-tile`) separated by air, or in an open grid with no container at all.
- **Do** build lists as inset grouped lists: rounded `tile` group, hairlines inset from the text, the group's name in grey above.
- **Do** put secondary information under the title in `mute`: meta lines, fact name beside value, notes.
- **Do** set every readable text in `ink`, `ink-2` or `mute`; keep `faint` for non-text marks.
- **Do** use one heading size per level (`h-section`, `h-page`, `h-sub`, tile title) and let each heading stand alone.
- **Do** show real material: product recordings and stills from `public/media`, live API data, the owner's own words, the real portrait and documents.
- **Do** make every control a pill or a round ink-wash button, with Lucide icons (`@lucide/vue`) only, at stroke 1.5 (1.75 at small sizes).
- **Do** render the final state on the server, without JS and under reduced motion.

### Don't:
- **Don't** use tally on headings, icons, borders, hovers or decoration.
- **Don't** put eyebrows, kickers, overlines, section numbers, tags or badges above or beside any title.
- **Don't** set capitals in mono or tracked uppercase anywhere; Azeret Mono is for literal header and response lines only.
- **Don't** bring back the spec sheet: no register lines, colour tags, crop marks, colophons, ruled spec rows or cells ruled to the container's edges.
- **Don't** give a tile a border or a shadow, nest tiles inside tiles, or fill a screen with uniform card grids.
- **Don't** use gradient text, glass or backdrop blur, or coloured glows.
- **Don't** use pure black or cool greys; the neutrals are all warm.
- **Don't** stretch, rotate, outline, shadow or recolour the P mark.
- **Don't** use hacker theatre (green terminals, glitch, matrix), illustrations of products, or stock imagery.

## Hero portrait

- **Plate.** `frontend/public/plates/pablo-hero.jpg` (2400x1500, 16:10, the master) is the photo layer of the owner-approved mock `.impeccable/explore/round2/3-mezcla-foto-keynote.png`. Everything above the headline keeps that mock's pixels unchanged; only the T-shirt, shoulders and arms behind the text were reconstructed. The owner rejected the flatter, more heavily graded version in `.impeccable/photo-brief/salida/` ("looks like a ghost"): keep the arms readable behind the text.
- **Served as static files, not through IPX.** `npm run plates` encodes the master into `public/plates/hero/` (AVIF and WebP at 640-2400px, JPEG 1600 fallback, quality 85). Rerun it after replacing the master and keep its widths in sync with `HomeHero.vue`.
- **Composition to keep when replacing it.** Eye line at y 390 (26%), gap between the eyes on x 1200, chin no lower than y 700 (46.7%), whole head inside x 835-1565, everything black from about 60% down. Give a replacement a new filename: `/plates/**` is cached for 30 days.
- **Never ship** the placeholder of a different person kept as `.impeccable/photo-brief/placeholder-otra-persona.png`.
