---
name: Pablo Diez
description: A product keynote for one independent builder, on a warm film-black stage.
colors:
  ground: "#0c0b0a"
  raise: "#151311"
  raise-2: "#1e1b18"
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
  ultra: "#5263e8"
  oxide: "#b8644d"
  paper: "#f1eee6"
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
  register:
    fontFamily: "Azeret Mono, Azeret Fallback, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.18em"
rounded:
  check: "0.375rem"
  field: "0.75rem"
  screen: "clamp(0.625rem, 0.4rem + 0.6vw, 1rem)"
  panel: "1.25rem"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 5vw, 5rem)"
  section: "clamp(6rem, 3.5rem + 9vw, 11.25rem)"
  header: "clamp(4.25rem, 3.6rem + 1.6vw, 5.5rem)"
  container: "90rem"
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
  icon-button:
    backgroundColor: "{colors.ink-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "2.75rem"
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
  panel:
    backgroundColor: "{colors.raise}"
    rounded: "{rounded.panel}"
    padding: "clamp(1.5rem, 3.5vw, 3rem)"
  screen:
    backgroundColor: "{colors.screen-paper}"
    rounded: "{rounded.screen}"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ground}"
    rounded: "0"
    padding: "0.4375rem 0.375rem 0.375rem 0.5625rem"
---

# Design System: Pablo Diez

## Overview

**Creative North Star: "The Keynote Stage"**

One independent builder presents his own work on a dark stage. The ground is warm film black, the type is a warm off-white, and the only colour in the room is a single red-orange tally light that means "act here" or "this is live". Shipped products walk on as real recordings playing on screens, never as illustrations or mockups. Depth comes from light: a warm key light on the portrait, screens glowing on black with a soft floor reflection, raised panels that catch a hairline of light along their top edge.

The stage's paperwork is the owner's own brandboard (approved system change, 2026-12-07, after the owner found the minimal ruled rows "too Awwwards"): every section that lists work, services, protections, principles, tools or years is a **spec sheet**. Cells sit between a strong top and bottom rule with crop marks on two corners, divided by hairlines; each opens with a register line (a solid colour tag in mono capitals, a rule, a meta) and closes with spec rows; inside, real work plays in a browser window. Air stays generous: one idea per section and one heading size for every story beat. Type does the heavy lifting: a heavy, tight geometric grotesk (Gantari) set big, with a quiet body below it. The system refuses the dark-dev-portfolio template (glass cards, stack-logo walls, gradient text, terminal theatre) and the cold luxury agency.

Motion is choreographed and earned: the stage entrance ("Mezcla"), the Vestta tour walking its chapters, real work that plays in its window when the pointer rests on it, headings that rise in once, a contribution graph that lights up column by column. Everything renders its final state without JavaScript and under reduced motion.

**Key Characteristics:**
- Warm film-black ground (no pure black, no cool greys); ink and greys share one warm hue.
- One accent, tally, reserved for the primary action and live data.
- Gantari everywhere; Azeret Mono only for literal machine text.
- Fully rounded pills for every control; softly rounded screens and panels.
- Real product recordings on "screens"; one portrait under a key light.
- Lists are spec sheets: cells ruled by hairlines between strong rules, opened by a register tag and closed by spec rows; never floating tiles. The one card grid is the About certificates, which the owner asked for (2026-12-06): each carries its own real document, so no two read alike.
- Four brandboard tag colours (tally, ultramarine, oxide, paper) live only in register tags and the colophon slips.
- Real work sits in a browser window: address pill, live status, the recording plays while a fine pointer rests on its cell.

## Colors

A warm monochrome stage with one signal colour.

### Primary
- **Tally Red-Orange** (`tally`): the one colour. The primary action pill ("Cuéntame tu proyecto"), the skip link, text selection, the input caret, and live data only: the operational status dot (footer, "built daily"), today's cell in the contribution graph, a security header confirmed as received, lab sync progress and live stops in the lab's request path. 5.95:1 against ground. Hover lifts to **Tally Glow** (`tally-hover`). Text on tally is ground (`on-tally`, 5.95:1).

### Neutral
- **Film Black** (`ground`): the stage. Page background, header when solid, mobile sheet.
- **Raised Black** (`raise`): one step up. Panels (the security live check, contact form, service process, lab system panel, the English-content note), the repair steps, the certificate cards and the project-figure fallback.
- **Raised Black Hover** (`raise-2`): inline code backgrounds in case prose; hover on raised surfaces.
- **Warm Ink** (`ink`): headings, primary text, active nav, selected chips, checked boxes, focus outline, the brand lockup (16.4:1 on ground).
- **Warm Ink 2** (`ink-2`): body copy, leads, secondary links, pitch text (12.0:1).
- **Warm Mute** (`mute`): captions, meta lines, labels, breadcrumbs, readouts. Passes AA as text: 5.31:1 on ground, 5.0:1 on raise.
- **Warm Faint** (`faint`): non-text marks only (idle status dots, breadcrumb chevrons, the fallback P mark). About 2.5:1; never set text in it.
- **Hairline** (`line`) and **Strong Hairline** (`line-strong`): row dividers, header underline, field borders; `line-strong` for field hover, the checkbox border and the "in progress" outline badge.
- **Ink Wash** (`ink-wash`, hover `ink-wash-hover`): the fill of every quiet round control: ghost pill, rail arrows, service row chevron, FAQ toggle.
- **Screen Paper** (`screen-paper`): the light letterbox behind product recordings while they load.

### Brandboard tags
The brand kit's palette, used only as the solid fill of register tags and the three colophon slips; never text colour, borders, icons or fills of anything else.
- **Ultramarine** (`ultra`, `#5263E8`): white text on it (4.9:1).
- **Oxide** (`oxide`, `#B8644D`): ground text on it (4.6:1).
- **Warm Paper** (`paper`, `#F1EEE6`): ground text on it. Also the ground of one surface only: the story page's sheet (see Components › Story page), the site's one light page.
- **Signal Orange** is `tally` itself, with `on-tally` text. **Outline** tags (`tag-line`) are transparent with a 1px `line-strong` inset and `ink-2` text: the quiet default for bench tools, tool groups and chapter times.

### Semantic
- **Warm Error** (`error`): field errors, failed sends, degraded/down status dots, missing security headers. Warm so it belongs, pale so it never passes for the action colour (9.6:1).

### Named Rules
**The One Tally Rule.** Tally marks exactly two things: the primary action and live data (status dots, "En producción" in a window bar, a tool that runs this site, received headers). Never a heading, an icon, a border, a hover tint or a highlight. The one sanctioned exception is the brandboard: tally is one of the four register tag fills and the first colophon slip, always beside its sister colours, never alone as an accent.

**The Faint Is Not Text Rule.** `faint` (about 2.5:1) is for marks only. Any readable text uses `mute` or brighter.

## Typography

**Display / Body Font:** Gantari (variable 100-900, self-hosted, with a metric-matched Arial fallback)
**Mono Font:** Azeret Mono (variable, self-hosted, with a Courier New fallback)

**Character:** A heavy, tightly tracked geometric grotesk at keynote scale over a calm body in the same family. Weight carries hierarchy (720-760 for headings, 600-700 for labels and links, 400 for prose), not colour or case.

### Hierarchy
- **Display** (720, `clamp(2.75rem, min(6.37vw, 10.2svh), 5.5rem)`, 0.9): the home stage headline only, centred, two lines, `max-width: 24ch` (12ch on phones). Every size on the stage (lead 22px max, pill 60px/20px max, stage header) follows the smaller of width and height and stops at the approved hybrid's scale: the owner found the comp-scale type too big on a 2K monitor, and on wide-but-short screens it pushed the headline into the face.
- **Page** (760, `clamp(2.5rem, 1.2rem + 5vw, 5.25rem)`, 0.98): the h1 of every inner page (projects, case, about, lab, privacy). Service landings and the contact close use the same weight at their own clamp.
- **Headline** (750, `clamp(2.25rem, 1.2rem + 4vw, 4.5rem)`, 1.02): every home section heading. One size for every story beat.
- **Title** (720, `clamp(1.75rem, 1.2rem + 2vw, 3rem)`, 1.04): headings inside an inner page section. Service names in the home index use the same scale at a slightly larger clamp.
- **Item** (700, `clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem)`, 1.25): row and list item headings (for-whom, included, FAQ questions at 650, work rail names at 1.375rem).
- **Lead** (400, `clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem)`, 1.5, `ink-2`): the paragraph under a section heading, 44-60ch.
- **Body** (400, 1.0625rem, 1.55): prose, 44-64ch.
- **Label** (600, 0.875rem): form labels, footer column titles, meta and readouts (meta at 400 in `mute`).
- **Mono** (400-500, 0.8125rem, 1.65): literal HTTP header lines and the response line in the security live check; inline `code` in case-study prose.
- **Register** (Azeret Mono 600, 0.6875rem, 0.18em tracking, capitals): the brandboard register only: tags, spec labels (500, 0.16em, `mute`), the meta at the end of a register line and the colophon line (0.28em).

All headings get `text-wrap: balance`; paragraphs `text-wrap: pretty`. Numbers in data, meta and limits use tabular figures.

### Named Rules
**The Literal Mono Rule.** Azeret Mono appears where the text is literally machine text (an HTTP header line, a response line, inline code) and in the brandboard register (tags, spec labels, register meta, colophon). Never in nav, buttons, headings, body, captions or numbers outside the register.

**The No Label-Above Rule.** Section headings (h1, h2) stand alone: no eyebrow, kicker, overline or section number above them. Inside a spec sheet, each cell opens with its register line above its own heading, as on the brandboard; uppercase tracked text lives only in that register.

## Layout

- **Container:** `container-x`, max 90rem, side padding `--gutter` (`clamp(1rem, 5vw, 5rem)`), giving 16px on a 390px phone.
- **Section rhythm:** every section opens with `padding-top: var(--section)` (`clamp(6rem, 3.5rem + 9vw, 11.25rem)`). The contact close also carries it at the bottom.
- **Header:** fixed; `--header-h` (`clamp(4.25rem, 3.6rem + 1.6vw, 5.5rem)`) when solid. Anchors scroll with `scroll-padding-top: header + 1rem`.
- **Compositions:** centred heading + lead for the stage and work; every other home and About section opens with its heading and lead split 7fr / 5fr (also page intros and the built-daily head); 5fr / 7fr for contact and the footer; 4fr / 8fr for FAQ. Splits collapse to one column below 64rem.
- **Sheets:** the section's cells sit between two `line-strong` rules (top and bottom) with crop marks outside two corners (hidden at 40rem and below); cells are divided by `line` hairlines, outer cells flush with the container edge, inner padding `clamp(1.25rem, 3vw, 3rem)`. Columns: 2 for services and principles, 3 for tools and the bench, 4 for protections and Vestta chapters; each steps down to 2 then 1.
- **Lists as rows:** FAQs, "included", security headers, spec rows and footer bottom are full-width rows separated by hairlines.
- **Overflow on purpose:** the work rail scrolls horizontally with scroll-snap (items `min(45rem, 82vw)`, 86vw on phones) and scroll padding equal to the gutter.
- **Breakpoints in use:** 35rem, 40rem, 48rem, 56rem, 64rem (`lg`, the desktop switch for nav and splits), 72rem. Extra Tailwind breakpoints `xs` 24rem and `3xl` 112rem exist.
- Verify at 390px and 1440px. No horizontal page scroll; only the rail and the contribution graph scroll sideways, inside themselves.

## Elevation & Depth

Depth comes from light, not borders. Surfaces are flat colour steps (`ground` to `raise`); things that sit on the stage get a long, soft drop shadow pulled far below them plus a 1px inset top highlight, as if lit from above. There are no hover lifts.

### Shadow Vocabulary
- **Panel** (`box-shadow: 0 1px 0 rgb(238 234 227 / 0.06) inset, 0 40px 80px -40px rgb(0 0 0 / 0.9)`): every raised panel.
- **Screen** (`box-shadow: 0 1px 0 rgb(238 234 227 / 0.1) inset, 0 36px 70px -24px rgb(0 0 0 / 0.85)`; rail and figures use `0 30px 60px -28px` / `-30px`): product recordings and project figures.
- **Floor reflection**: under each work-rail screen, the poster flipped vertically, 20% opacity, 6px blur, masked to fade out within 4.375rem.
- **Key light**: the stage portrait fades to `ground` under the headline (gradient from 44% to 97%), and on fine pointers a warm radial light (`rgb(255 196 150 / 0.09)`, screen blend) follows the cursor a little.

### Named Rules
**The Light-Not-Lines Rule.** Depth is carried by light (inset highlight, long soft shadow, key light). Never a coloured glow, never glass or backdrop blur, never a decorative border around a container.

## Shapes

- **Pills (999px)** for every control: buttons, chips, round icon buttons (2.25-2.75rem), status dots, progress bars, the "in progress" badge.
- **Screens** (`--radius-screen`, 10-16px fluid): product recordings, project figures, the empty graph placeholder.
- **Panels** (`--radius-panel`, 20px): raised sheets.
- **Fields** (12px) and the checkbox (6px). Graph cells are 10px squares with 2.5px corners.
- **The P mark** is fixed geometry from the brand kit. A chamfered top bar, a vertical foot and a rising middle section form the three separated pieces shown in the kit's `brandboard.png`. The site lockup uses `ink` on dark grounds. The favicon, app icons, accent variants in the brand kit and social cards use Signal Orange (`#FF4D2E`).

## Components

### Buttons
Keynote pills: solid, confident, never outlined.
- **Shape:** fully rounded (999px), weight 700, tracking -0.01em, line-height 1.
- **Primary (tally):** `tally` with `on-tally` text. Sizes: sm 2.375rem / 0.9375rem, md 3.25rem / 1rem, lg fluid up to 4.5rem / 1.5rem. One per screen region; it is the contact action (or the form submit).
- **Ghost:** `ink-wash` fill, `ink` text, weight 600. The quiet companion ("Ver el caso").
- **States:** hover changes fill only (tally to tally-hover, wash to wash-hover); a trailing Lucide icon nudges 0.15em right; active scales to 0.98; disabled 50% opacity. Focus is the global 2px `ink` outline at 4px offset.

### Links
- **Link more:** weight 600, `ink` (or `ink-2` when secondary), no underline, a trailing Lucide chevron that slides 3px right on hover. The default way to lead somewhere.
- **Link quiet:** inline text link whose 1px underline fades in on hover (0.25em offset).

### Chips
- **Style:** pill, 2.5rem high, 0.9375rem / 600, `ink-2` on a 6% ink wash.
- **State:** hover 12% wash and `ink`; selected inverts to `ink` fill with `ground` text. Used as the radio group for project kind in the contact form.

### Panels
- **Corner:** 20px. **Background:** `raise`. **Shadow:** Panel. **Border:** none. **Padding:** `clamp(1.5rem, 3.5vw, 3rem)` (process panel up to 4rem).
- The only container style. One panel per section at most; content inside is divided by hairlines, never by nested cards.

### Inputs / Fields
- **Style:** 12px radius, 1px `line` border, 4% ink wash, 1.0625rem text, `mute` placeholders, tally caret.
- **Focus:** border goes to `ink`, wash to 6%, plus a 3px `rgb(238 234 227 / 0.12)` ring.
- **Error:** border and message in `error`; messages are live (`role="alert"`) and hidden when empty. Checkbox: 20px, 6px radius, checks to an `ink` fill with a ground tick.

### Navigation
- **Stage header (home, over the hero):** transparent, logo left at comp scale, five links right (Services, Projects, Lab, About, ES / EN) in `ink` at weight 540. No CTA.
- **Solid header (past 72% of the stage, or any other page):** `ground` with a hairline underline, compacts to `--header-h`, links in `ink-2` (hover and active `ink`), and the small tally pill fades in.
- **Mobile (below 64rem):** a round menu button opens a full-height `ground` sheet with links at 2.5rem / 700 and a large tally pill at the bottom.
- **Breadcrumbs:** 0.9375rem `mute`, `faint` chevrons, current page in `ink-2`.

### Screen (product recording)
A real recording of a shipped product (`frontend/public/media/<name>.{av1.mp4,mp4,jpg}`): AV1 first, H.264 fallback, poster always. Muted, looping, inline, `preload="none"`; it loads and plays only while 35% visible and pauses off screen. Under reduced motion it stays on its poster with native controls. 16:10, `screen` radius, Screen shadow, `screen-paper` behind.

### Stage (home hero)
Full-height (`max(100svh, 40rem)`), the portrait covering the stage from the top, the centred display headline over the chest, lead in 90% ink, then the large tally pill and a "Ver proyectos" link-more. Nothing else above the fold.

### Issuer marks (hero foot)
Hack4u, Mastermind and Rustlang en Español in the site's ink under the hero actions, at 0.6 opacity, full on hover; one link to the certificates on About. Wide screens show the marks alone; phones add a hairline and "Formación certificada", which goes on phones shorter than 45rem. They never outweigh the two actions (owner decision, 2026-11-24, confirmed 2026-12-06 after trying the client marks there). The same marks sum up the certificates in the About training table.

### Sheet primitives (`components/sheet/`)
- **Register line** (`SheetReg`): a tag (`tag` + `tag-tally|ultra|oxide|paper|line`, mapped through `TAG_CLASS` in `app/utils/sheet.ts` so Tailwind sees the literal classes), a 1px `line-strong` rule that fills the row, and an optional meta in the register style. It opens every cell.
- **Spec rows** (`SheetSpec`): a `<dl>` whose rows share one label column as wide as the longest label (subgrid); labels in the register style, values in 0.9375rem `ink`; several values are joined by a `faint` slash (read as commas) and may wrap between values.
- **Window** (`SheetWindow`): real work in a browser window: a `#1b1916` bar with the address in a pill (Lucide lock) and a live status with a tally dot, then the still at 16:10. The recording is fetched on the first `pointerenter` of the closest `[data-window-host]` and plays while the pointer rests there (fine pointers only, never under reduced motion); a parent that drives its own recording (Vestta) passes it through the slot.
- **Colophon** (`SheetColophon`): three skewed slips (tally, ultramarine, oxide), a rule and "Ideas into systems." in the register at 0.28em. Once per page, at the end of the page's main sheet (home services, About certificates); decorative, `aria-hidden`.
- **Crop marks** (`crop-marks` utility): two 0.875rem corner marks in `ink-2`, 1.25rem outside the top-left and bottom-right corners of a sheet.

### Vestta sheet (home)
The flagship as a product sheet: the real tour plays in a window (8fr) beside its register line (oxide "SaaS", meta vestta.io), spec rows (what, modules, what it connects, security, since) and the case and live links (4fr). Below, the tour's four chapters are cells: a time tag (`tag-line`, `tag-paper` while playing), a 700 title that is a toggle button covering the cell and its line. The recording walks through the chapters' stretches (`STRETCH` in `VesttaFeature.vue`) and fills the playing chapter's top rule in ink; pressing a cell jumps there. Without JS the chapters read as a list and the poster stays.

### Story (About)
"Cómo llegué hasta aquí" summarises the owner's story as a builder's log inside a sheet: one entry per age (6, 11, 15, with "años" small under the number) or year (2023, 2024, 2025, "Hoy"), hanging from a 1px course on the left with a dot per entry. Each entry: the mark at 740 and up to 4.25rem in mute (ink once reached), a register tag (tones run from outline at the start to tally for "Ahora"), a short 720 title, one or two of the owner's own sentences in ink-2 (`excerpt`, checked against the text when generated), then what it left behind as spec rows and, for 2025 and today, the window of the work beside them from 72rem. The log ends on a ghost pill "Leer mi historia" with the reading time in mute. The course fills in ink to the entry being read; without JS or motion it is lit whole.

### Story page (`/mi-historia`, `/en/my-story`)
The owner's story whole, as a printer's proof laid on the dark stage: one square-cornered Warm Paper sheet in the container, the stage's long soft shadow under it and the crop marks on the black outside two corners; on phones (40rem and below) it takes almost the whole width, a 0.5rem strip of stage at each side. Inside, the theme's colours are re-pointed for paper (`.paper` in `StoryArticle.vue`): ink `#0C0B0A` (17:1), ink-2 `#3B3631` (10.3:1), mute `#665F56` (5.4:1), faint `#A39B8F` (marks only), hairlines from ink at 14% and 32%; tags, spec rows and rules re-ink themselves, a paper tag gets a `line-strong` edge, the "now" tag reads in outline (tally stays on the live dots and the contact action), the windows keep the stage's colours, text selection is ink on paper.
- **Masthead:** the proof's slug (a `line-strong` rule ending in the dateline "Ibiza · 7 dic 2026" in the register; no tag above the h1), the headline at page scale (760, up to 5.25rem, 19ch), the dek at lead size in ink-2 (50ch), the byline between two `line-strong` rules: the round real portrait (3rem), name 650 and role in mute, then reading time and date in mute.
- **Chapters:** from 64rem a rail column (`clamp(10.5rem, 15vw, 13.5rem)`) beside a 38rem text measure; the rail holds the mark (740, up to 4.5rem, unit beside it), the tag and the chapter's spec rows stacked (`SheetSpec stack`), and stays sticky under the header while its chapter is read. Below 64rem: mark and tag on one row, the title, the text, then the facts. Titles 720 up to 2.125rem; prose 400 at up to 1.1875rem, line-height 1.7, ink-2. Chapters are divided by a `line` hairline across the sheet.
- **Drop cap:** the first letter of the story, three lines (`initial-letter: 3`, float fallback), 760 in ink.
- **Pull quotes:** one of the owner's sentences per chosen chapter (`quote` in `story.ts`), never right before its source sentence; 480 up to 2rem, line-height 1.22, under a 2px ink rule, running from the text column to the sheet's right edge; lighter than the chapter titles so it reads as a voice, not a heading. Repeated text, so hidden from assistive tech.
- **Plates:** the windows of shipped work (2025 Vestta, today Tierras de Ibiza) run from the text column to the sheet's right edge, with a caption in mute below; on paper the window gets a 1px ink edge at 12% and a softer shadow.
- **Close:** "Mi vida." at 760 up to 2.75rem, then the colophon across the sheet. After the sheet, on the stage: a "Volver a Sobre mí" link and the contact close.
- No entrance or scroll motion; the only movement is the window recordings on hover.

### Principles (About)
"Cómo trabajo": four cells, two to a row from 56rem: register tag, a Lucide icon at stroke 1 (3.5rem) hanging beside the 720 title and its body, then one "En la práctica" spec row of facts the site can back.

### Tools (About)
"Herramientas.": six groups in a 3-column sheet (2 at 48rem, 1 on phones). Each: outline tag with the group's name and its count as meta, a Lucide icon at stroke 1, then the tools as hairline rows: name at 650, where it is used in mute when there is a place to point at, and a tally dot on the ones that run this site (`here` in `app/content/tools.ts`), explained by a legend under the sheet.

### Training table (About)
A real `<table>` of three rows (degree, internship, certificates summed up with the issuers' marks) between strong rules with crop marks: Lucide icon at 1.5 stroke (2.25rem), name at 700 with its detail in mute, place in ink-2, dates as an outline tag right-aligned. Phones fold each row into icon, text, then place and dates on one line.

### Certificates (About)
The issuer's real document (`--radius-screen`, dimmed to 0.86, full light on hover). Introducción al Hacking leads at 7/5 with what it covered and the owner's note at 600 (owner decision, 2026-12-06). The rest follow newest first as cards, three to a row from 64rem and two from 48rem: `raise` fill, the document flush on top at 16:10, a register line with the issuer's tag (Hack4u ultramarine, Mastermind paper, Rustlang oxide) and the year, name, date · hours, the note clamped to three lines and the verify link. The featured document carries the same register line. On a fine pointer a card leans up to 3-4 degrees towards the pointer and catches a soft light. Phones show compact rows with the document as a thumbnail. Hack4u's 3:2 documents are shown whole on black. Any document opens in a full-screen `<dialog>` with the full text beside it (below on phones); without JS the link opens the image.

### Client stage (About)
Logo centred over a still of the client's own site, defocused (blur 7px) and dimmed to 0.36; under a mouse the logo leaves, the still sharpens and the recording plays. Name bottom left, public address bottom right; an unpublished site shows the name only. Clients without a recording are ruled rows: ink-tone logo, name, address.

### Client logo
Set in one ink tone on transparent, about 2rem tall, beside the client's name (home rail, case facts). A client's own accent may stay when it is the mark itself (Post's red dot). `frontend/public/logos`, declared in `app/content/showcase.ts`. Clients without a usable mark show the name alone.

### Project cover
A project with no interface to record gets one sober still in the site's light (film black, warm key, at most one tally point): `frontend/public/covers`. Never a stock image, never hacker theatre.

### Services sheet (home)
"Del código al destornillador." The four services built on a screen are cells, two to a row from 64rem, each leading to its landing (the name is the link; its `::after` covers the cell): register line with the service's tag colour (Web tally, Software ultramarine, CRM oxide, IA paper) and its note as meta, the name at title scale, the pitch, the window of a real product of that kind (`SHEETS` in `app/content/services.ts`), spec rows and "Ver el servicio". The sheet closes with the colophon after the bench.

### Workshop (home, repair landing)
"Fuera de la pantalla." on the home: computers, phones and 3D printing as a 3-column bench under a strong rule, each with an outline tag, a Lucide icon at stroke 1 (4rem) drawn in once when the bench comes into view, a 720 name, one line and spec rows (what gets repaired, upgraded, built). Below, how a repair goes as four raised chevron stops with icons (one column of raised rows on phones). On `/informatico-ibiza`, which has no recording to show, the same three sit in a panel beside the h1.

### Project premiere (case page)
Centred page h1, tagline and actions; then the recording starts at 70% width and grows to the edges (cap 106rem) as it rises under the header, held there for 28svh (64rem and up; phones grow from 90%, reduced motion shows it static). Facts follow as one row of ruled columns. The case reads in chapters (its h2s) with a sticky index whose current chapter is `ink`; lists become hairline rows and a blockquote is set large at 700. The next project waits at the end as a huge name beside its screen, turned 16 degrees, which faces you on hover. Opening a project from the grid or from that link grows its screen into place (`view-transition-name: project-screen`).

### Repository explorer (lab)
Language chips, search and sort in one row over the list. Each row is a repository with its name, description, language, stars and forks and a line on a shared year axis from creation to last push: 50% ink, full ink when it moved in the last 60 days. Repositories kept off the site are listed in `app/content/repos.ts`.

### Security sheet (home)
"Lo que no se ve también está hecho." told from the client's side (owner decision, 2026-12-07: the literal header rules were the wrong hook): four cells (forms, access, server, audit), each with its tag, a Lucide icon at stroke 1, a 720 title in plain words, its body and spec rows saying where it already works (the contact form's 3 per minute, Vestta's access rules, the API's 120 per minute, the Hack4u training and the Ayuntamiento audit). The live proof stays folded under it as one raised line ("Compruébalo en esta web", the count, a toggle): it opens into the literal response line and header lines in mono with a plain-language explanation beside each. Each row's dot: `ink-2` configured (server render), `tally` received, `error` missing. Without JS the `<details>` still opens.

### Contribution graph
A year of GitHub contributions as 10px cells: five steps of ink wash (6%, 20%, 38%, 62%, full ink), today in tally. Pointing at a day rings it and floats an `ink` label with its count and date, as on GitHub; a less/more legend sits below. In the lab, the weekday and month bars under it are toggles: the picked one is full ink, every other day drops to 22%, and the sentence under the graph is rewritten.

### Status dot
7-8px pill. `faint` while checking, `tally` when operational (it breathes at 2.4s in the built-daily line), `error` when degraded or down. Always next to text that says the same thing, inside an `aria-live` region.

### Motion
- **Eases:** `--ease-out-expo` for movement, `--ease-out-quart` for colour and opacity, `--ease-in-out-expo` for the stage settle.
- **Stage entrance "Mezcla":** headline words rise from 118% (75ms stagger), the headline settles from large-and-centred into place while the portrait rises out of black (opacity 0 to 1 together with brightness from 15%, 1.9s; the owner found brightness alone too abrupt), then lead and actions arrive out of 8px blur, then the nav. A pre-paint flag holds the start pose only when JS runs and motion is allowed; a CSS failsafe reveals everything at 2.8s; if hydration lands after 2.6s the entrance is skipped.
- **v-reveal:** headings and leads rise 1.75rem out of a 6px blur once, staggered 110ms, and only when they start below the fold.
- **Scroll-driven:** the About story's course fills to the entry being read; on the story page the chapter rails stay sticky beside their text (no animation).
- **Playback:** the Vestta tour walks its chapters and fills the playing chapter's rule in ink.
- **Once:** the bench icons draw their strokes in (1.6s, 160ms stagger).
- **Pointer:** a cell with a window plays its recording while a fine pointer rests on it (the still crossfades into the video in 0.4s); certificate cards lean towards a fine pointer and catch its light.
- **Reduced motion:** every transition and animation collapses to its final state; videos stay on posters; graphs and sheets render whole.

## Do's and Don'ts

### Do:
- **Do** keep tally for the primary action and live data only (status dots, today's graph cell, received security headers, lab sync progress), plus its place among the four brandboard tag colours.
- **Do** build lists as spec sheets: register line, content, spec rows, real work in a window.
- **Do** set every readable text in `ink`, `ink-2` or `mute`; keep `faint` for non-text marks.
- **Do** use one heading size per level (`h-section` for home beats, `h-page` for page h1s, `h-sub` inside pages) and let the heading stand alone.
- **Do** show real material: product recordings from `public/media` (AV1 + H.264 + poster), real API data, the real portrait.
- **Do** separate content with hairline rows and strong sheet rules; use at most one raised panel per section.
- **Do** make every control a pill, with Lucide icons (`@lucide/vue`) only.
- **Do** render the final state on the server, without JS and under reduced motion; hold animations back only for content that starts below the fold.

### Don't:
- **Don't** use tally on headings, icons, borders, hovers or decoration.
- **Don't** put eyebrows, kickers, overlines or section numbers above section headings; uppercase tracked text belongs to the register (tags, spec labels, meta, colophon) only.
- **Don't** use gradient text, glass or backdrop blur, coloured glows, or decorative borders around containers.
- **Don't** build floating card grids or a hero-metric template (big number, small label, repeated); don't fall back to bare minimal rows where a sheet with real work belongs.
- **Don't** use Azeret Mono outside literal machine text and the register.
- **Don't** use pure black or cool greys; the neutrals are all warm.
- **Don't** stretch, rotate, outline, shadow or apply custom colours to the P mark.
- **Don't** use hacker theatre (green terminals, glitch, matrix), illustrations of products, or stock imagery.

## Hero portrait

- **Plate.** `frontend/public/plates/pablo-hero.jpg` (2400x1500, 16:10, the master) is the photo layer of the owner-approved mock `.impeccable/explore/round2/3-mezcla-foto-keynote.png`. Everything above the headline keeps that mock's pixels unchanged; only the T-shirt, shoulders and arms behind the text were reconstructed. Sources are in `.impeccable/photo-brief/round2/`, the composition guides in `.impeccable/photo-brief/guias.png`. The owner rejected the flatter, more heavily graded version in `.impeccable/photo-brief/salida/` ("looks like a ghost"): keep the arms readable behind the text.
- **Served as static files, not through IPX.** `npm run plates` (`frontend/scripts/build-plates.mjs`) encodes the master into `public/plates/hero/` (AVIF and WebP at 640-2400px, JPEG 1600 fallback, quality 85 because phones magnify the face ~2.5x). IPX keeps no server-side cache, so the same hero through `/_ipx` took 5-7s on every first visit. Rerun the script after replacing the master and keep its widths in sync with `HomeHero.vue`.
- **Composition to keep when replacing it.** Eye line at y 390 (26%), gap between the eyes on x 1200, chin no lower than y 700 (46.7%) because the headline can start at 48% on short screens, whole head inside x 835-1565 (the strip a 360-390px phone shows), everything black from about 60% down. Give a replacement a new filename: `/plates/**` is cached for 30 days.
- **Never ship** the placeholder of a different person kept as `.impeccable/photo-brief/placeholder-otra-persona.png`.
