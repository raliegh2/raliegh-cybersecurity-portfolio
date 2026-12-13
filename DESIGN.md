---
name: "Raliegh Barnett Portfolio"
description: "Atlas-derived parchment, charcoal and copper for inspectable cybersecurity and AI systems work."
colors:
  ground: "#f2f0e9"
  ink: "#252c27"
  muted: "#535c53"
  accent: "#97472d"
  line: "#c8ccc0"
  panel: "#e4e8de"
  inverse: "#f2f0e9"
  dark-ground: "#222c29"
  dark-ink: "#f1f1e8"
  dark-muted: "#bfcac0"
  dark-accent: "#f0a47e"
  dark-line: "#58635a"
  dark-panel: "#303d34"
  dark-inverse: "#222c29"
typography:
  display:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "clamp(46px, 5.2vw, 76px)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "clamp(32px, 3.5vw, 50px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  project-title:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "30px"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  large-copy:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "25px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "16px"
    lineHeight: 1.65
  study-title:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "23px"
    lineHeight: 1.22
    letterSpacing: "-0.035em"
  label:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "12px"
  tag:
    fontFamily: "'Archivo', sans-serif"
    fontSize: "11px"
rounded:
  control: "8px"
  study-image: "10px"
  artifact: "12px"
  dialog: "14px"
spacing:
  control-gap: "8px"
  mobile-gutter: "20px"
  tablet-gutter: "24px"
  desktop-gutter: "50px"
  section: "110px"
  study-section: "90px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.control}"
    padding: "12px 18px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.inverse}"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "9px 14px"
  filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  search:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  study-media:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.study-image}"
    padding: "0"
  project-dialog:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
    padding: "0"
---

# Design System: Raliegh Barnett Portfolio

## Overview

**Creative North Star: "The Evidence Portfolio"**

The Evidence Portfolio carries Command Deck Atlas into a public reading experience: parchment ground, charcoal typography, copper emphasis and Archivo Variable. A dated system artifact leads into asymmetric project rows and quiet evidence lists. Source, operating scope and limits stay close to the work.

This specification is extracted from index.html, portfolio.css and script.js, informed by PRODUCT.md and ../../portfolio-design-brief.md. No approved comp or new page screenshots exist for this refresh. Rendered verification is blocked: both CUA Chrome and the in-app browser are unavailable. Reviewer disposition is recapture; this document does not establish visual approval or shipping readiness.

**Key Characteristics:**

- Atlas-derived parchment, charcoal and copper.
- Self-hosted Archivo Variable throughout.
- Historical system artifact and asymmetric work rows.
- Searchable security studies and native project dialogs.

## Colors

### Primary

Copper (`accent`) marks the emphasized opening line, monogram, selection, focus and action hover. The main PDF action begins charcoal and turns copper on hover. Copper is an attention cue, not a success or security status.

### Neutral

Parchment (`ground` and `inverse`) carries the default reading surface. Charcoal (`ink`) carries text and selected filters. Mineral gray (`muted`) supports descriptions and scope notes. Hairlines (`line`) divide project rows and evidence; sage paper (`panel`) distinguishes studies and the dialog image region.

The alternate theme uses deep mineral ground, pale ink, lighter copper and darker sage. Literal values are dark-prefixed in frontmatter; the source applies them to the same CSS roles through the legacy body.light class. Despite its name, this class activates the dark palette.

## Typography

**Display and Body Font:** Archivo Variable, sans-serif fallback. The self-hosted font supports weights 100–900 with font-display swap. This portfolio uses Archivo for all text; Atlas inheritance does not imply an Inter body font here.

The opening is a three-line display. Section headings use the headline scale; row titles use 30px/650; large descriptive copy uses 25px/500 and 1.4 line height. Study titles use 23px/1.22. Body is 16px/1.65, generally capped at 70ch. The opening introduction is 18px and 40ch. Evidence and study summaries use 14px, metadata and controls 12–13px, and tool tags 11px with slash separators. Headings use balanced wrapping and tight tracking. Responsive exceptions follow below.

## Layout

The section shell stops at 1320px and otherwise uses viewport width minus 100px. The header stops at 1440px with 50px inline padding. Opening heading and introduction use a 1.35/1 grid; the historical lead artifact spans both columns. Selected work begins after 130px of separation. Project rows use 1/1.7 columns with a 7vw gap; evidence terms use a 90px column. Application links are two columns.

Studies sit in a full-width sage band with 90px block padding. Cards use three columns with 26px horizontal and 40px vertical gaps. Category filters wrap before a labeled search and live result count. About and contact use equal columns and 110px block padding. The email wraps when necessary. Footer items share a horizontal row above a hairline.

At 950px and below, gutters become 24px, cards become two columns, project rows narrow to a 30px gap and 1/1.5 ratio, the brand name hides, and study media drops from 205px to 190px high. At 640px and below, gutters become 20px, navigation takes its own full-width row, the brand name returns, and opening, project, about/contact and application grids stack. Studies become one column. Opening title is 47px, introduction 17px, row titles 28px, large copy 23px and study-section heading 34px. Evidence terms narrow to 70px; search fills the width. About/contact padding becomes 65px, studies 60px, and footer items stack.

The native dialog is at most 1100px wide with 20px side clearance and 90vh maximum height. Its image and content use 1/1.2 columns. Below the 640px threshold, the image region hides, content becomes one column and inline padding becomes 24px. All responsive descriptions are source-defined; rendered composition still requires recapture.

## Elevation & Depth

Most structure comes from tonal sections and one-pixel rules. The lead artifact has a soft shadow (`0 16px 36px #1e2a2218`). The native dialog has stronger temporary elevation (`0 20px 60px #0005`) with mineral backdrop (`#17211ddd`). Study cards are open compositions without raised containers.

**The Reading Surface Rule.** Use tonal sections and hairlines for structure; reserve shadows for the lead artifact and temporary project dialog.

At widths of at least 1000px, the opening title has one 800ms arrival using 3px blur and clip-path with cubic-bezier(.16,1,.3,1). The artifact brightens over 250ms on hover; study images scale to 1.025 over 350ms. Content is present by default. Reduced-motion disables transitions and animations and restores automatic scrolling. Focus uses a 3px accent outline with 5px offset. Contrast and motion have not received rendered approval in this pass.

## Shapes

Controls and monogram use 8px corners. Study media clips at 10px, lead artifact at 12px and native dialog at 14px. Project rows and evidence remain flat and square. Tags are slash-separated text, not pills. Monogram and dialog close control are 42px squares.

## Components

### Navigation / Buttons

Header navigation uses plain text links with hover underlines. General links retain a 5px underline offset. PDF actions use charcoal fill and parchment text, changing to copper on hover. The theme button is transparent with a hairline border. Text detail buttons remain underlined. A skip link appears on focus. Native controls retain visible accent focus. Source does not define custom hover effects for theme or text-detail buttons.

### Filters / Search

Filters are transparent with a hairline border and invert to ink/ground on active or hover. Script updates aria-pressed after category selection. Search lowercases its query and matches data-search, combined with category. Nonmatching cards use hidden. The result count is a polite live region; a separate empty state appears for zero matches. Source has no custom search hover treatment. These behaviors are preserved from source, with rendered keyboard and screen-reader verification pending.

### Lead Artifact / Project Rows

The lead asset is assets/images/command-deck-november.jpg, an actual historical Command Deck desktop capture labeled November 2026. It links to the detailed Command Deck row. It is neither a new portfolio screenshot nor an approved comp. Asymmetric project rows pair title and operating scope with narrative, sources and evidence. Local tools, engineering implementation, local studio and registered public applications keep distinct labels. Public entry pages do not establish authenticated behavior.

**The Evidence Scope Rule.** Keep each artifact, claim and verification limit together; a historical interface capture describes that interface at its labeled date.

### Studies / Native Dialog

Study media buttons open details while direct PDF links remain available. Existing images are supplied evidence previews; no new generated decorative imagery is introduced. Each card pairs image, title, description, plain text tools and actions. The native dialog is populated from project data and opened with showModal. Close button, native cancel and backdrop click dismiss it. Details retain overview, highlights, outcome, tools and PDF. The source adds no custom focus trap; native dialog focus and return behavior need browser verification.

### Theme Persistence

The theme button toggles body.light and stores portfolio-theme in localStorage. Stored light activates the visually dark alternate. The button has accessible label Switch color theme. The implementation does not expose current theme or a pressed state; documentation does not imply these enhancements exist.

## Do's and Don'ts

### Do:

- Do preserve the November 2026 label on the historical Command Deck artifact.
- Do retain source links, operating scope and qualification limits beside projects.
- Do preserve category search, live result counts, PDF access and native project dialogs.
- Do recapture desktop and mobile renderings before visual approval or a shipping claim.

### Don't:

- Don't represent the historical Command Deck image as a screenshot of this refreshed portfolio.
- Don't add generated decorative artwork or fabricate project evidence, customers, metrics or qualifications.
- Don't infer production security or authenticated behavior from public entry pages or local tests.
- Don't replace the implemented Archivo body font with an assumed Inter pairing when extending this source.
