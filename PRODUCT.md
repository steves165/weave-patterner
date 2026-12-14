# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

(The same build also ships as an Electron desktop app for Windows, macOS and Linux; it stays a web UI.)

## Users

Two primary audiences, weighted equally (confirmed 2026-12-14):

- **Hobby handweavers arriving from search.** Beginners to intermediates who land on a free named-pattern page
  ("free herringbone draft", "Fair Isle peerie chart"), read or print it, then open it in the editor and change it.
  The page has to be useful on its own and the editor has to be approachable straight after it.
- **Experienced weavers.** People who would otherwise use paid desktop weaving software: they need WIF in and
  out, lift plans for computer-dobby looms, many shafts and treadles, end blocks, and a bench-side weaving mode.

Knitters are the second audience through Knit Patterner (same standing as Weave). Sewists are a small group
through Sew Patterner.

## Product Purpose

A free weaving draft designer that runs in the browser: set threading, tie-up and treadling (or a lift plan), pick
warp and weft colours, and see the drawdown update live. Patterns save in the browser or export as files, and the
published pattern pages bring visitors in from search. Success is weavers finding a pattern, making it their own,
and taking it to the loom; in traffic terms, growth from the named-pattern pages (see the SEO baseline in the
project's notes).

## Positioning

Desktop-grade weaving drafting with standard file formats, free in a browser tab: a search visitor can go from a
named pattern page to editing that exact draft in one click, and an experienced weaver can take the result to a
dobby loom as WIF.

## Operating Context

- Search → pattern page (`src/site/`, static pages generated per pattern) → "Open this draft" in the app.
- Designing at a desk on desktop or tablet; checking or weaving from a phone or tablet at the loom ("Start weaving"
  mode steps through picks and treadles).
- Files moving to and from other weaving software and looms as WIF 1.1 (tie-up/treadling or lift plan) and the
  app's own `.weave.json`.
- Printing drafts and pattern pages; drawing a draft on paper and scanning it in.

## Capabilities and Constraints

- Three tools in one family: **Weave Patterner** (`/`), **Knit Patterner** (`/knit/`) and **Sew Patterner**
  (`/sew/`, made-to-measure sewing patterns). Weave and Knit are the primaries; Sew is a small sibling.
- Weave: threading, tie-up, treadling, lift plans, end blocks, stripes, colour presets and saved presets, "Keep my
  colours", 3D cloth preview, float and selvedge checks, undo, autosave, up to 200 saved patterns in the browser,
  paper-pattern scan import, searchable help, tour and guides.
- **Must stay (confirmed 2026-12-14): standard file formats.** WIF 1.1 import and export, so drafts work with looms
  and other weaving software.
- Current published commitments (in the README; change them only with the user's agreement):
  - Free, with no account or download needed for the website.
  - Patterns stay on the device; nothing designed is sent anywhere unless the user exports or shares it.
  - Analytics (GA4) load only after the visitor chooses **Allow**; ad features are off.
  - The desktop app makes no network request without consent (the SignPath code signing policy); its update check is
    opt-in.
- Hosted on GitHub Pages; static site, no server features.
- Terminology: ends, picks, shafts, treadles, tie-up, threading, treadling, drawdown, lift plan, rising/sinking shed,
  floats, selvedge. British spelling ("colours").

## Brand Commitments

- Names: Weave Patterner, Knit Patterner, Sew Patterner; domain weave-patterner.com.
- Voice: plain, friendly and weaver-literate; short sentences; British English.
- Existing assets: `public/favicon.svg`, app icons, `public/og-image.png`, the generated drawdown pictures on the
  pattern pages.

## Evidence on Hand

- Curated pattern drafts and knitting charts in the app and on the pattern pages; a sample file in `samples/`.
- Search Console and GA4 stats (read-only access described in the project's notes).
- Critique snapshot: `.impeccable/critique/2026-12-14T00-37-06Z__weave-patterner-com.md` (26/40).
- No testimonials, reviews, user counts or press: don't invent any.

## Product Principles

1. The pattern page and the editor are one journey: a visitor should get from a named pattern to their own version
   without losing anything.
2. Speak the weaver's language, and make every check (floats, selvedges, resizes) say exactly what it means at the
   loom.
3. Approachable on first visit, deep for the expert: the power is there but doesn't block the beginner.
4. Files go everywhere: anything designed here can leave as a standard file and come back.

## Accessibility & Inclusion

The draft grids are keyboard-operable (labelled cells, roving tabindex, arrows and Space) with a skip link; keep that
for every grid. Phone and tablet layouts are tested in CI alongside desktop.
