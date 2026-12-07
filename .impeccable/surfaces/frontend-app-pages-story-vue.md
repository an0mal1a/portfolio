---
version: 1
slug: "frontend-app-pages-story-vue"
primary_target: "frontend/app/pages/story.vue"
related_targets: ["frontend/app/components/story/StoryArticle.vue"]
---

# Mi historia (`/mi-historia`, `/en/my-story`)

Mode: Read. The visitor reads the owner's story whole, in the owner's words, and comes out trusting the person behind the work. Secondary action: the site's contact close below the text. Entered from About ("Leer mi historia"). Search role: entity page for "Pablo Diez" (Article + Person), not a service intent.

Content: `frontend/app/content/story.ts`, the owner's final text of 2026-12-07 word for word (Spanish), English a faithful translation, ending on the owner's own "Mi vida.". Headline, dek and chapter titles are editorial. Links are attached to the owner's words where they name a repository, a platform or a person (`frontend/app/content/story-links.ts`); the words themselves never change.

## Direction contract

THESIS: Just the story: one column of text on the dark stage, read like an Apple Newsroom piece, where every repository, platform and person the owner names is a link that previews itself. Refuses the printer's proof (paper sheet, crop marks, margin rails with ages and years, pull quotes, drop cap, windows) and any timeline treatment.

OWN-WORLD: The stage's warm film black, warm off-white headline, body in ink-2 at reading size (up to 1.1875rem, 1.7), discreet 700 chapter subtitles, links in ink with a soft underline. Previews are small graphite popovers (`tile-2` `#25221E`, a step above the tiles so they lift off the page; grouped-list corners, long soft shadow; title first, then the source): repositories carry live GitHub data (description, language, stars, last push), platforms and people one plain line from the owner's own telling.

STORY: Understands where Pablo comes from and why they build securely. Believes it because it is told in first person and every name can be checked. Does: reads to "Mi vida.", then contacts or returns to About.

FIRST VIEWPORT: Header, then a centred 42rem column (amended 2026-12-08 to the build: about 70 characters a line at the reading size): breadcrumb-free; headline at page scale (two to three lines), dek in mute, a byline row (round real portrait, name, role, reading time, date), then the first subtitle "Mi primer ordenador." and the first paragraphs at the fold on 1440.

FORM: seed: none (pinned) — the owner, 2026-12-08: "yo quería mi historia sin fechas destacadas, el mero texto con enlaces cuando hablo de repos, plataformas, nate, s4vitar, algo interactiva pero mi historia, sin más"; answers: "Vista previa de enlaces", "Subtítulos discretos". Signature: link previews on hover (fine pointer, after a short rest) and keyboard focus, fading up from the link; touch goes straight to the link. No entrance or scroll motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
