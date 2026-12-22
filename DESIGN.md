---
name: Chinmay Ghadigaonkar Portfolio
description: Print-inspired engineering monograph pairing archival linen surfaces, optical serif display type, hairline rules, and Prussian cobalt accents with a harmonized charcoal dark mode.
colors:
  prussian-cobalt: "#1a48b8"
  cobalt-dark: "#84aeff"
  cobalt-luminous: "#7ba4ff"
  cobalt-wash: "rgba(26, 72, 184, 0.08)"
  archival-linen: "#f2efe8"
  folio-sheet: "#faf8f4"
  linen-recessed: "#e8e3d8"
  graphite-rule: "#d2ccc0"
  graphite-strong: "#9c9587"
  india-ink: "#171614"
  charcoal-secondary: "#47443d"
  muted-ink: "#635f56"
  charcoal-ink: "#121110"
  charcoal-surface: "#191816"
  charcoal-elevated: "#23211e"
  charcoal-rule: "#2e2c28"
  charcoal-rule-strong: "#49453f"
  paper-ink: "#f0ede6"
  paper-secondary: "#bbb6ab"
  paper-muted: "#918c82"
  plate-slate: "#151923"
  plate-slate-dark: "#181c24"
  plate-surface: "#1d2230"
  plate-border-dark: "#343c4d"
  plate-muted: "#98a0b2"
  ochre-warn: "#9a4d0f"
  ochre-dark: "#e5a95d"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.9rem, 6.6vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "2.6rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: "0em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.68
  label:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "0.84375rem"
    fontWeight: 500
    lineHeight: 1.4
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.71875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sharp: "2px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-sm: "80px"
  section-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.india-ink}"
    textColor: "{colors.folio-sheet}"
    rounded: "{rounded.sharp}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.prussian-cobalt}"
    textColor: "{colors.folio-sheet}"
  button-utility:
    backgroundColor: "{colors.folio-sheet}"
    textColor: "{colors.charcoal-secondary}"
    rounded: "{rounded.sharp}"
    padding: "0 10px"
    height: "32px"
  input:
    backgroundColor: "{colors.folio-sheet}"
    textColor: "{colors.india-ink}"
    rounded: "{rounded.sharp}"
    padding: "10px 14px"
  plate:
    backgroundColor: "{colors.plate-slate}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.sharp}"
    padding: "20px"
  nav-link:
    textColor: "{colors.charcoal-secondary}"
    typography: "{typography.label}"
    padding: "4px 0"
---

# Design System: Chinmay Ghadigaonkar Portfolio

## Overview
**Creative North Star: "The Engineering Monograph"**

This portfolio treats software engineering work as a calm, print-inspired technical folio rather than a glowing SaaS template. Warm archival linen pages, optical serif headlines, rational grotesque body text, and crisp 1px horizontal and vertical rules give the interface the authority of a carefully typeset engineering manual. Color stays disciplined: monochrome ink handles reading hierarchy while Prussian cobalt marks navigation state, data highlights, and interactive affordances.

Dark mode preserves the same editorial warmth instead of collapsing into neon-on-navy. Shifting from archival linen to warm charcoal ink keeps text, rules, and surfaces harmonious, while slightly elevated slate-navy technical plates keep code samples and blueprint schematics clearly framed against the canvas. Every common AI portfolio trope — fake macOS terminal windows, floating particle canvases, glowing borders, custom cursor halos, 3D tilt cards, pill tag soup, and repeating buzzword marquees — is intentionally excluded.

**Key Characteristics:**
- Light-first Editorial Daylight palette paired with a harmonized warm Charcoal Ink dark mode.
- Optical serif display voice (`Newsreader`, upright and italic) paired with `IBM Plex Sans` and `IBM Plex Mono`.
- Flat tonal layering divided by crisp 1px hairline rules and sharp 2px corners rather than drop shadows.
- Cobalt reserved strictly for interactive state, active rules, links, and quantitative callouts.
- Dedicated dark blueprint plates (`plate-*`) isolating code snippets and system schematics from editorial prose.

## Colors
Restrained monochrome ink-and-paper neutrals anchored by a single Prussian cobalt accent and isolated slate blueprint plates.

### Primary
- **Prussian Cobalt** (`#1a48b8`): Active navigation underlines, scroll progress bar, key links, metric callouts in experience ledgers, and primary button hover state in light mode.
- **Cobalt Dark** (`#84aeff`): High-contrast dark-mode counterpart for active underlines, links, highlights, and text selection fill (paired with `#121110` selection text).
- **Cobalt Luminous** (`#7ba4ff`): Accent text, cache bars, and active indicators inside dark blueprint plates in light mode.
- **Cobalt Wash** (`rgba(26, 72, 184, 0.08)`): Subtle confirmation banner tint behind successful contact form submissions (`rgba(132, 174, 255, 0.12)` in dark mode).

### Neutral
- **Archival Linen** (`#f2efe8`): Default light-mode page canvas.
- **Folio Sheet** (`#faf8f4`): Elevated light-mode surface for the impact ledger strip, architecture section band, footer colophon, utility buttons, and form inputs.
- **Linen Recessed** (`#e8e3d8`): Subtle hover fill and recessed image frame background in light mode.
- **Graphite Rule** (`#d2ccc0`): Standard 1px horizontal and vertical dividers across spreads, tables, and headers.
- **Graphite Strong** (`#9c9587`): Emphasized 1px rules on form inputs, editorial link underlines, portrait ring, and modal borders.
- **India Ink** (`#171614`): Primary light-mode typography and solid primary button fill.
- **Charcoal Secondary** (`#47443d`): Supporting copy, descriptions, and inactive navigation links in light mode.
- **Muted Ink** (`#635f56`): Tabular dates, category captions, form placeholders, and quiet metadata in light mode.
- **Charcoal Ink** (`#121110`): Harmonized warm dark-mode page canvas.
- **Charcoal Surface** (`#191816`): Elevated dark-mode band surface (ledger, `StackFlow`, footer, inputs, utility buttons).
- **Charcoal Elevated** (`#23211e`): Active `StackFlow` tab fill, command palette row hover, and recessed surfaces in dark mode.
- **Charcoal Rule** (`#2e2c28`): Standard 1px dividers in dark mode.
- **Charcoal Rule Strong** (`#49453f`): Emphasized 1px borders on dark-mode inputs, portrait ring, and dialogs.
- **Paper Ink** (`#f0ede6`): Primary dark-mode typography and solid primary button fill (paired with `#121110` text).
- **Paper Secondary** (`#bbb6ab`): Supporting copy in dark mode.
- **Paper Muted** (`#918c82`): Quiet metadata and inactive tabs in dark mode.

### Technical Plates & Semantic
- **Plate Slate** (`#151923` light / `#181c24` dark): Background for code snippets and schematic project previews (`AviationPreview`, `ErpPreview`).
- **Plate Surface** (`#1d2230` light / `#202530` dark): Header bar inside code specimen plates.
- **Plate Border Dark** (`#343c4d`): Crisp framed perimeter keeping technical plates distinct against `#121110` in dark mode.
- **Plate Muted** (`#98a0b2`): Secondary labels inside dark blueprint plates.
- **Ochre Warn** (`#9a4d0f` light / `#e5a95d` dark): Reserved warning token defined in CSS variables.

### Named Rules
**The One Cobalt Rule.** Spend Prussian cobalt strictly on active state, links, underlines, scroll progress, and key ledger labels; never tint backgrounds or decorative borders wholesale.
**The Warm-with-Warm Rule.** Light mode pairs warm archival linen with warm graphite rules; dark mode must use warm charcoal ink (`#121110`) rather than cold navy-slate so ink tones stay coherent across both themes.
**The Selection Contrast Rule.** Bind text selection foreground to `--selection-fg` (`#faf8f4` in light mode, `#121110` in dark mode) so highlighted copy always clears WCAG AA contrast.

## Typography
**Display / Lead Font:** `Newsreader` (variable optical-size serif, normal and italic, fallback `Georgia, serif`). Carries editorial voice, warmth, and typographic contrast via italic emphasis inside lead statements.
**Body / UI Font:** `IBM Plex Sans` (weights 400, 500, 600, 700, fallback `system-ui, sans-serif`). Engineered humanist grotesque providing clean legibility across long descriptions, navigation, and form labels.
**Mono Font:** `IBM Plex Mono` (weights 400, 500, fallback `ui-monospace, monospace`). Used narrowly for code snippets, tabular years, layer counters, shortcut hints, and dot-separated inline stack lines.

### Hierarchy
- **Display** (`400`, `clamp(2.9rem, 6.6vw, 5.4rem)`, line-height `1.02`, tracking `-0.025em`): Hero name masthead (`h1`).
- **Headline** (`400`, `2.6rem` / `41.6px` desktop, `1.875rem` mobile, line-height `1.08`, tracking `-0.02em`): Primary section headings (`Selected work`, `From client UI to async queues`, `Vighnotech`, `Stack & tooling`) and subpage `h1` titles (`3rem` desktop).
- **Title** (`400`, `2rem` / `32px` desktop, `1.5rem` mobile, line-height `1.15`, tracking `-0.015em`): Project spread titles and `StackFlow` panel headings.
- **Lead** (`400`, `1.625rem` / `26px` desktop, line-height `1.38`): Hero editorial statement featuring a single italic phrase (`offline compliance software`).
- **Body** (`400`, `0.9375rem` / `15px`, line-height `1.68`, measure `38ch–66ch`): Project summaries, experience details, and overview paragraphs with `text-wrap: pretty`.
- **Label** (`500`, `0.84375rem` / `13.5px`, line-height `1.4`): Nav items, buttons, underlined editorial links, and table row headers.
- **Mono** (`400`, `0.656rem–0.75rem` / `10.5px–12px`, `tabular-nums`): Metadata dates, `⌘K` keycap, schematic readouts, and code blocks.

## Layout
Single-column full-width sections divided by full-bleed 1px horizontal rules (`border-b border-borderc`), housing a centered container (`max-width: 1200px`, horizontal padding `20px` mobile / `32px` at `640px` / `48px` at `1024px`).

- **Grid:** 12-column desktop grid (`lg: 1024px`) for asymmetric splits:
  - Hero masthead: `8 / 4` split separated by a vertical 1px hairline rule.
  - Impact ledger: `4` equal cells (`2×2` mobile with internal borders only, `4×1` desktop) separated by crisp 1px borders.
  - Selected Work spreads: alternating `7 / 5` image-to-copy splits separated by horizontal 1px dividers.
  - Experience & Stack tables: sticky `4`-column title rail paired with an `8`-column `divide-y` ruled row ledger.
  - Projects archive: `1 → 2 → 3` column grid (`gap-x: 32px`, `gap-y: 48px`) with no boxed card perimeters.
- **Breakpoints:** `xs: 420px`, `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1440px`.
- **Vertical Rhythm:** `80px` (`py-20`) mobile to `112px` (`py-28`) desktop on primary home sections; `48px–64px` inside alternating project spreads; `16px–24px` inside ruled specification rows.

## Elevation & Depth
Flat tonal layering with 1px hairline rules and minimal shadows. No card drop shadows, no colored glow halos, and no nested elevation cards. Depth comes strictly from surface steps (`Archival Linen → Folio Sheet → Plate Slate` in light mode; `Charcoal Ink → Charcoal Surface → Charcoal Elevated / Plate Slate Dark` in dark mode) and crisp horizontal/vertical dividers.

### Shadow Vocabulary
- **Command Palette Overlay** (`0 24px 60px -24px rgba(0, 0, 0, 0.35)`): Reserved exclusively for the transient `⌘K` modal dialog above a `rgba(0,0,0,0.5)` backdrop with `2px` blur.

### Named Rules
**The Hairline Before Shadow Rule.** Separate peers and sections with 1px solid borders or subtle solid surface shifts (`bg-surface`), never translucent haze bands (`bg-surface/50`) or box shadows.
**The Framed Plate Rule.** Give dark blueprint plates (`AviationPreview`, `ErpPreview`, code specimens) an explicit `#343c4d` border in dark mode so they read as intentional technical figures rather than recessed holes.

## Shapes
Sharp architectural rectangles paired with a single organic circle reserved for the portrait photograph.

- **Sharp Rectangles (`2px` radius):** Primary buttons, utility buttons (`Jump ⌘K`, theme toggle), form inputs, project visual frames, blueprint schematic plates, code blocks, and the command palette dialog.
- **Circle (`9999px` radius):** `public/image/chinmay-portrait.webp` (`64px × 64px` hero avatar with a thin 1px `--border-strong` ring).
- **Hairline Indicators (`1.5px–2px` height):** Sliding active navigation underline, active archive filter underline, scroll progress bar, and the scroll-synced `StackFlow` top progress rule.

## Components

### Buttons
Decisive rectangular controls with crisp transitions and subtle vertical press feedback (`translateY(1px)`).
- **Primary Button:** `2px` radius, `12px 24px` padding (`px-6 py-3`), `#171614` fill / `#faf8f4` text (dark: `#f0ede6` fill / `#121110` text). Hover shifts fill smoothly to Prussian cobalt (`#1a48b8` light / `#84aeff` dark). Disabled state dims to `opacity: 0.6`.
- **Utility Button (`Jump ⌘K`, Theme Toggle):** `2px` radius, `32px` height, `1px` `--border` perimeter, `--surface` fill, `--text-secondary` text. Hover strengthens border to `--border-strong` and shifts text/icon to `--accent` or `--text`.
- **Editorial Underlined Link:** Inline text action with `1px` underline (`text-underline-offset: 4px`), muted border-strong underline shifting to `--accent` on hover (`.editorial-link`), or cobalt-tinted underline strengthening to solid `--accent` on hover (`.editorial-link-accent`).

### Navigation
Sticky full-width header (`56px` mobile / `64px` desktop), `bg-canvas/90` with subtle blur and a `1px` bottom rule. Left hosts the `Newsreader` wordmark (`Chinmay Ghadigaonkar`). Right hosts four inline links (`Index`, `Projects`, `Resume`, `Contact`) with a Framer Motion `layoutId="nav-underline"` `1.5px` cobalt bar beneath the active link, followed by `Jump ⌘K` and the theme toggle. Mobile opens a full-height ruled drawer with serif links.

### Inputs & Contact Form
Crisp rectangular fields designed for direct clarity and explicit validation feedback.
- **Shape & Color:** `2px` radius, `10px 14px` padding, `--surface` fill, `1px` `--border-strong` border, `--text` input, `--text-muted` placeholder.
- **States:** Focus shifts border to `--accent` with a subtle `2px` cobalt ring (`ring-accent/15`). Errors display an inline `12px` alert (`role="alert"`) below the field; form submission feedback displays a bordered status panel with a `mailto:` fallback on failure.

### Signature Component: Scroll-Synced Specification Sheet (`StackFlow`)
Desktop (`≥1024px`, reduced-motion off) pins the 4-layer architecture explorer inside a `200vh` section. Scroll progress drives a `2px` cobalt top rule (`scaleX`) and switches cleanly between four discrete `border-y` hairline-ruled tabs (`Frontend`, `Backend & real-time`, `Data & caching`, `Queues & cloud`) with `AnimatePresence mode="wait"` crossfade/vertical settle — never horizontal slicing. Mobile renders the same tabs interactively without scroll pinning. Active tab highlights with `bg-canvas` in light mode and `bg-surface-elevated` in dark mode.

### Blueprint Technical Plates (`ProjectVisual`)
`aspect-[16/10]` frames on home and archive grids (`h-[280px]` / `340px` on detail routes for schematics so text never stretches). Screenshots scale subtly inside (`scale(1.03)` over `500ms ease-out`) on hover; private workplace systems (`AviationPreview`, `ErpPreview`) render clean `#151923` / `#181c24` monospace plates with `plate-*` tokens, including an interactive `CACHE HIT / DB QUERY` toggle inside `ErpPreview` labeled `Illustrative`.

### Impact Ledger & Specification Tables
Open typography separated strictly by `1px` hairline borders — never boxed cards. The hero ledger displays 3 live GitHub metrics (`814` contributions, `32` public repos, `215` active days) plus `100+` LeetCode solved in `Newsreader` tabular figures. Experience and Stack sections pair a `4`-column heading rail with an `8`-column `divide-y` ruled table.

### Command Palette (`⌘K`)
Transient centered modal (`max-w-lg`, `2px` radius, `1px` `--border-strong`, overlay shadow) triggered by `⌘K`/`Ctrl+K` or `Jump ⌘K`. Filters pages, theme/email/PDF actions, and all projects with `Escape` close.

## Do's and Don'ts

### Do:
- **Do** use `Newsreader` (with `font-optical-sizing: auto`) for display headings, section titles, and italic lead phrases, paired with `IBM Plex Sans` for body copy and `IBM Plex Mono` strictly for code, tabular dates, and inline metadata.
- **Do** preserve `2px` sharp radii across buttons, inputs, dialogs, and visual frames, reserving `9999px` solely for the portrait avatar.
- **Do** keep below-the-fold copy visible by default (`opacity: 1`) rather than gating readability behind `whileInView` fade-from-zero animations.
- **Do** use solid `bg-surface` bands and `1px` `--border` hairline rules to separate sections across both Archival Linen (`#f2efe8`) and Charcoal Ink (`#121110`) themes.
- **Do** honor `prefers-reduced-motion` across counters, progress bars, and `StackFlow` scroll pinning.
- **Do** label illustrative timings clearly inside interactive demos (`ErpPreview`) and keep private company projects free of fabricated links or screenshots.

### Don't:
- **Don't** introduce glowing halos, 3D card tilts, fake macOS terminal windows, particle constellation canvases, custom cursor rings, or repeating buzzword marquees.
- **Don't** add pill-shaped tags or rounded-2xl card borders around skills, project summaries, or experience rows; use `divide-y` hairline rows or inline dot/comma-separated text.
- **Don't** place kickers, eyebrows, or `// comment` labels above headings.
- **Don't** revert dark mode to cold navy-slate with warm beige text or hardcode old cyan/vermilion hex values; always use `:root` / `.dark` semantic CSS variables.
- **Don't** use translucent `bg-surface/50` wrappers over the canvas where solid `bg-surface` gives clearer elevation separation.
