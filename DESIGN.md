---
name: Kairo Reader
description: An illustrated book jacket for an Android reader.
colors:
  paper: "#fff4e4"
  ink: "#0c2054"
  body: "#2e4058"
  wash: "#dcebf2"
  accent: "#a3321d"
  paper-dark: "#091b32"
  ink-dark: "#fef2da"
  body-dark: "#cedce6"
  wash-dark: "#112c49"
  accent-dark: "#ff9c77"
  navy: "#102951"
  sky: "#c4e0ec"
  lake-ink: "#081b54"
  play-navy: "#112044"
  play-text: "white"
typography:
  display:
    fontFamily: "Rufina, Georgia, serif"
    fontSize: "8.7vw"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Rufina, Georgia, serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.036em"
  title:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.2em"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(1rem, 1.22vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(0.95rem, 1.26vw, 1.45rem)"
    fontWeight: 460
  download:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 2.1vw, 3rem)"
    fontWeight: 550
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  passage:
    fontFamily: "Georgia, serif"
    fontSize: "clamp(1.5rem, 2.1vw, 2.15rem)"
    lineHeight: 1.4
rounded:
  select: "0.4rem"
  download: "0.45em"
  badge: "0.65rem"
  phone: "2.35em"
spacing:
  edge: "max(5vw, 1.25rem)"
  pad: "clamp(4rem, 7vw, 7rem)"
  split: "min(8vw, 9rem)"
  aside: "clamp(1.5rem, 4vw, 3rem)"
components:
  navigation:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  hero-download:
    backgroundColor: "{colors.play-navy}"
    textColor: "{colors.play-text}"
    typography: "{typography.download}"
    width: "10em"
    rounded: "{rounded.download}"
  play-badge:
    width: "12rem"
    rounded: "{rounded.badge}"
  text-link:
    textColor: "{colors.ink}"
  reading-mode:
    textColor: "{colors.ink}"
    padding: "0.75rem 0"
  reading-mode-selected:
    textColor: "{colors.accent}"
  gallery-row:
    textColor: "{colors.ink}"
    padding: "0.85em 0"
  gallery-select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "0.75rem"
    rounded: "{rounded.select}"
    width: "100%"
  article-aside:
    backgroundColor: "{colors.wash}"
    padding: "{spacing.aside}"
  faq-summary:
    textColor: "{colors.ink}"
    padding: "1em 0"
---

# Design System: Kairo Reader

## Overview

**Creative North Star: "Illustrated adventure jacket"**

The lake illustration pairs blue mountain ridges with a vermilion sun. Set large, closely spaced titles in the open sky and leave the ridgeline visible.

Inside, give the text room. Broad bands of colour separate sections and fine rules separate choices. Show the reader through actual app captures and a live passage.

**Key Characteristics**

- Grainy alpine artwork against warm paper
- Serif headings and plain sans-serif controls
- One app screen per phone frame

## Colors

### Primary

Deep blue ink carries headings and controls. Use lake ink on sky in the light illustration.

### Secondary

Brick red marks links, selections, keyboard focus and the RSVP pivot. Use peach for the same roles in dark mode.

### Neutral

Slate text sits on paper. A blue wash groups previews and related links. The project section and footer keep their navy background and cream headings in both themes. Use the theme variables in `src/styles.css` for all other surfaces.

**The Selection Rule.** Pair the accent with an underline or arrow so the selected option remains clear without colour.

## Typography

Use regular Rufina for the wordmark and major headings. On small screens the cover title grows to 15.5vw with 0.96 line height. Set navigation in Onest at 460, the hero download at 550 and text actions at 600. Use Georgia for quoted passages and Rufina for individual RSVP words. Limit guide paragraphs to 69ch at 1.75 line height.

## Layout

Centre content within 82rem, galleries within 68rem and articles within 61rem. Split sections use 1fr and 1.1fr columns. Stack the reading sample at 990px, collapse navigation at 800px and switch the remaining splits to one column at 720px. At that width use the portrait lake artwork and centre the copy above the phone.

## Elevation & Depth

Reserve shadows for the phone bezels and open mobile menu. The lake and gallery phone move with scroll only where view timelines are supported and motion is welcome. Keep the scene still for reduced motion.

## Shapes

Keep sections and article asides square. Separate rows with a 1px rule in ink at 24% opacity. Round the phone frame, native selector and store badge.

## Components

- **Navigation** pairs the open book with the wordmark. Space desktop links 2.35vw apart and flank GitHub with fine vertical rules. Keep the 44px theme control visible when the menu closes.
- **Hero download** pairs the [Google Play icon](https://commons.wikimedia.org/wiki/File:Google_Play_2022_icon.svg) with live white text on navy in both themes. Stack “Get it on” at 0.65em above “Google Play”. Centre the text at 720px and below. Keep the original badge in the closing section and reading guides.
- **Actions** underline text links on hover. Keyboard focus uses a 3px accent outline with a 5px offset.
- **Reading modes** share a baseline. Give the active mode a 3px underline and centre the RSVP pivot between equal columns. Playback starts on request.
- **Gallery** pairs ruled buttons with a captioned phone. Switch to a native select at 720px.
- **Questions** use native disclosures. Remove the vertical stroke of the plus when the answer opens.

## Do's and Don'ts

- Do keep the preview legible against the landscape in both themes.
- Do use the same passage for every reading mode.
- Don't redraw the Google Play badge or the app screens.
- Don't require motion to see a control or read a passage.
