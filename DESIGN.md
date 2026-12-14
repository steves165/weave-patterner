---
name: Weave Patterner
description: A free weaving draft designer; soft blush shell, magenta accent, the cloth in the middle.
colors:
  blush-ground: "#fff0f6"
  blush-panel: "#fff8fb"
  paper-white: "#fffdfe"
  petal-line: "#f6d2e1"
  petal-hover: "#ffe1ed"
  petal-segment: "#fce1ec"
  rose-field: "#f0bcd2"
  rose-field-hover: "#e08aaf"
  loom-magenta: "#d6246e"
  heather-secondary: "#7a4462"
  aubergine-ink: "#2b1622"
  plum-body: "#5e2f48"
  mauve-muted: "#85506b"
  amber-warn-ink: "#9a5b00"
  moss-ok: "#2f5b32"
  grid-line: "#f5cddd"
  grid-heavy: "#d08aa9"
  grid-on: "#3b1730"
  night-ground: "#170b13"
  night-panel: "#21111c"
  night-magenta: "#e36a9c"
  night-ink: "#fce8f1"
  knit-teal: "#00796b"
  knit-mint-ground: "#eef8f6"
  sew-indigo: "#3949ab"
  sew-lavender-ground: "#eef0fb"
typography:
  display:
    fontFamily: "Fredoka, Nunito Variable, Nunito, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.2
  headline:
    fontFamily: "Fredoka, Nunito Variable, Nunito, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 600
  brand:
    fontFamily: "Fredoka, Nunito Variable, Nunito, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Nunito Variable, Nunito, Helvetica Neue, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
  body-page:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Nunito Variable, Nunito, Helvetica Neue, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  numeric:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontWeight: 500
    fontFeature: "tnum"
rounded:
  tip: "8px"
  field: "14px"
  card: "14px"
  menu: "16px"
  dialog: "24px"
  pill: "999px"
spacing:
  draft-gap: "10px"
  card-gap: "12px"
  page-pad: "20px"
  page-measure: "46rem"
components:
  button-primary:
    backgroundColor: "{colors.loom-magenta}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  button-outlined:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.loom-magenta}"
    rounded: "{rounded.pill}"
    padding: "5px 14px"
  segmented-group:
    backgroundColor: "{colors.petal-segment}"
    rounded: "{rounded.pill}"
    padding: "3px"
  segmented-selected:
    backgroundColor: "{colors.loom-magenta}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0 14px"
  input-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.aubergine-ink}"
    rounded: "{rounded.field}"
  pattern-card:
    backgroundColor: "{colors.blush-panel}"
    textColor: "{colors.aubergine-ink}"
    rounded: "{rounded.card}"
    padding: "12px 16px"
  dialog:
    backgroundColor: "{colors.blush-panel}"
    rounded: "{rounded.dialog}"
  draft-cell-on:
    backgroundColor: "{colors.grid-on}"
  draft-cell-off:
    backgroundColor: "{colors.paper-white}"
---

# Design System: Weave Patterner

## Overview

**Creative North Star: "The Craft-Room Table"**

Weave Patterner is a bright, tidy table in a craft room: the draft is laid out in the middle and everything needed
to change it is within reach, softly coloured and rounded so nothing feels like office software. The shell is warm
blush and paper white with one magenta accent; the threading, tie-up, treadling and drawdown are crisp grids on
paper, and the user's own warp and weft colours are the loudest thing on the screen.

The same table serves three crafts. Weave is magenta on blush, Knit teal on mint, Sew indigo on lavender-grey; each
has a deep, dark-mode twin (plum, deep green, navy), and seasonal themes repaint the shell without touching the
cloth. The static pattern pages use the same palette and fonts as the app, so a visitor from search arrives at the
same table.

It rejects three things outright: corporate SaaS (grey dashboards, blue buttons, dense data tables), UI chrome that
competes with the cloth, and cutesy clutter (mascots, stickers, decorative yarn illustrations). Friendliness comes
from shape, type and tone, not from decoration.

**Key Characteristics:**
- One accent colour per craft, used for action and selection only.
- Pill-shaped buttons and segmented controls; generously rounded fields, cards and dialogs.
- Fredoka for the name and headings, Nunito for everything people read, IBM Plex Mono for numbers.
- Paper-white grids with a heavier line every four, and the user's colours in the drawdown.
- Quiet, tinted shadows; depth is a hint, never a layer cake.

## Colors

A warm, low-contrast pastel shell around high-contrast work: blush and petal tones for surfaces, one saturated
accent, deep aubergine ink.

### Primary
- **Loom Magenta** (#d6246e): buttons, the selected segment, switches, links, focus. Dark mode uses
  **Night Magenta** (#e36a9c) on plum. Knit swaps in **Knit Teal** (#00796b) and Sew **Sew Indigo** (#3949ab), each
  with its own ground (Knit Mint #eef8f6, Sew Lavender #eef0fb).

### Secondary
- **Heather** (#7a4462): MUI's secondary palette, for quieter emphasis.

### Neutral
- **Blush Ground** (#fff0f6): the page behind everything.
- **Blush Panel** (#fff8fb): side panels, dialogs, cards.
- **Paper White** (#fffdfe): fields, outlined buttons, empty grid cells.
- **Petal Line** (#f6d2e1), **Petal Hover** (#ffe1ed), **Petal Segment** (#fce1ec): dividers, hovers, the
  segmented control's track.
- **Rose Field** (#f0bcd2, hover #e08aaf): the 2px outline of inputs and outlined buttons.
- **Aubergine Ink** (#2b1622): headings and primary text; **Plum Body** (#5e2f48) for running text;
  **Mauve Muted** (#85506b) for secondary text.
- **Amber Warn** (#9a5b00 on #faefd6) and **Moss OK** (#2f5b32): float and selvedge checks, status.
- Grids: lines #f5cddd, every fourth line #d08aa9, a filled cell **Grid Aubergine** (#3b1730).
- Dark mode: **Night Ground** (#170b13), **Night Panel** (#21111c), **Night Ink** (#fce8f1).

### Named Rules

**The Cloth Comes First Rule.** The shell's colours never appear in the drawdown unless the user chose them; the
default and preset drafts should read as cloth, not as UI chrome.

**The One Accent Rule.** Each craft has exactly one accent; it marks what can be pressed or what is chosen, and
nothing decorative.

## Typography

**Display Font:** Fredoka (600), rounded and friendly, for the name and headings only.
**Body Font:** Nunito Variable, warm and very legible at small sizes, for all running text and controls.
**Numeric Font:** IBM Plex Mono (400/500) with tabular figures, for counts, sizes, pick numbers and colour codes.

### Hierarchy
- **Display** (Fredoka 600, 2rem, line-height 1.2): pattern page titles.
- **Headline** (Fredoka 600, 1.3rem): pattern page sections; MUI h1–h6 in the app all use Fredoka 600.
- **Brand** (Fredoka 600, 24px, line-height 1, -0.01em): the wordmark.
- **Body** (Nunito, 1rem in the app; 17px / 1.65 on pattern pages, measure 46rem).
- **Label** (Nunito 600, sentence case, never uppercase): buttons, segments and field labels.
- **Numeric** (IBM Plex Mono, tabular): field values, rulers, the status bar.

## Layout

The editor is a single working surface: the draft (`.draft`) is a three-column grid of threading, tie-up and
treadling around the drawdown, 10px apart, sized by a `--cell` variable and scrolling as one piece. Tools sit in a
top bar and side panel on desktop and in a thumb-zone bottom navigation on phones.

Breakpoints come from media queries in the components: 600px (phone), 900px (tablet), 1200px and 1300px (wide
desktop layouts), plus `(pointer: coarse)` for touch sizing. Pattern pages are a single 46rem column with 20px side
padding, cards in an auto-filling grid (min 15rem, 12px gap).

## Elevation & Depth

Mostly flat, with soft tinted shadows for lifted things. Shadows are tinted with the craft's own hue (magenta-plum
for Weave) rather than black, so they read as a glow on paper; dark mode uses plain black shadows.

**Shadow Vocabulary:**
- **Selected segment** (`0 2px 6px var(--wp-accent-glow)`): the chosen option in a segmented control.
- **Switch thumb** (`0 1px 2px var(--wp-shadow-strong)`).
- **Floating sheet** (`0 12px 40px var(--wp-shadow)`): popovers and sheets.
- **Consent card** (`0 6px 24px #0004`): the analytics banner on pattern pages.

The app bar has no shadow; it sits on the page with a 1px divider underneath.

## Shapes

Round-ended and soft. Buttons, icon buttons, segmented groups, the skip link and pattern-page buttons are pills
(999px). Inputs and cards use 14px, menus and alerts 16px, dialogs 24px, tips and figure images 8px. Grid cells
stay square with 1px gaps: the draft is the one place with no rounding.

## Components

**Buttons.** Friendly pills. Contained buttons use the accent with white text; outlined buttons are paper white with
a Rose Field outline; text buttons are accent text. Labels are Nunito 600 in sentence case, 14px inline padding
(12px small). Hover darkens via MUI; disabled follows MUI's defaults.

**Segmented controls.** A Petal Segment pill track (3px padding, 2px gap, wraps on narrow screens); options are
borderless pills in Mauve Muted, and the selected one fills with the accent, white text and a soft accent glow.

**Inputs.** 14px corners, Paper White fill, a 2px Rose Field outline that deepens on hover, tabular numbers.

**Switches.** Small pills: 36 × 20 track, 16px white thumb; the track fills with the accent when on.

**Cards and dialogs.** Blush Panel surfaces with Petal Line borders; cards 14px, dialogs 24px, menus 16px. Menus and
popovers open in 160ms and close in 110ms.

**Draft grids (signature component).** Paper-white cells with 1px lines, a heavier line every four ends or picks
(counted from end 1 and pick 1) and a heavier outer edge. Filled cells are Grid Aubergine; every cell is labelled,
keyboard-reachable with a roving tabindex, and painted with a 180ms pop.

**Pattern-page chrome.** A paper-coloured header with the wordmark and an accent "Open" pill; `.tip` boxes with a
4px accent edge; tables, figures and code on paper with 10–14px corners.

## Do's and Don'ts

### Do:
- **Do** use the craft's accent (#d6246e for Weave) only for actions, selection and focus.
- **Do** keep buttons and segmented controls as pills (999px) with sentence-case Nunito 600 labels.
- **Do** use the `--wp-*` CSS variables (and the brand objects in `src/brands.ts`) rather than new colour values, so
  Knit, Sew, dark mode and the seasonal themes all follow.
- **Do** put numbers in IBM Plex Mono with tabular figures.
- **Do** tint shadows with the craft's hue in light mode.

### Don't:
- **Don't** make it look like corporate SaaS: no grey dashboards, blue default buttons or dense data tables.
- **Don't** let UI colour compete with the cloth; never weave the default draft in the shell's own magenta and pink.
- **Don't** add mascots, stickers or decorative yarn illustrations.
- **Don't** round the draft grid's cells or use uppercase labels.
