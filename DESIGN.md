---
name: Minh Nguyen
description: "Personal site of Minh Nguyen (n0k0m3): research, projects and guides, set like a paper with margin notes."
colors:
  paper: "#F7F8F8"
  ink: "#17191C"
  ink-muted: "#565C63"
  rule: "#D8DBDE"
  code-ground: "#ECEEF0"
  ember-link: "#A84B00"
  nkm-orange: "#FB8600"
  plate: "#FFFFFF"
  chart-light: "#C9CDD2"
  chart-mid: "#9AA0A7"
  chart-dark: "#6B7178"
  night-paper: "#161514"
  night-ink: "#ECEAE6"
  night-ink-muted: "#A7A39C"
  night-rule: "#34322F"
  night-code-ground: "#201F1D"
  night-ember-link: "#FF9A3C"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "4.25rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "3.125rem"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  section:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.15
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.2
  project:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.3125rem"
    fontWeight: 500
    lineHeight: 1.3
  lead:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  row:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.35
  note:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.45
  code:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "3px"
  input: "4px"
  photo: "50%"
spacing:
  column-main: "41rem"
  column-gap: "3.5rem"
  column-margin: "18.5rem"
  page-gutter: "3rem"
  page-gutter-narrow: "1.25rem"
  section: "3rem"
components:
  link:
    textColor: "{colors.ember-link}"
  nav-link-current:
    textColor: "{colors.ember-link}"
    typography: "{typography.label}"
  search-input:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    height: "48px"
  code-block:
    backgroundColor: "{colors.code-ground}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.input}"
    padding: "1rem 5.5rem 1rem 1.1rem"
  copy-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "32px"
  copy-button-done:
    textColor: "{colors.ember-link}"
  download-button:
    textColor: "{colors.ember-link}"
    rounded: "{rounded.input}"
    height: "48px"
    padding: "0 1.1rem"
---

# Design System: Minh Nguyen

<!-- impeccable:design-map -->
Name: Minh Nguyen
Colors: primary: ember-link #A84B00; neutral: paper #F7F8F8; primary: nkm-orange #FB8600; neutral: ink #17191C; neutral: ink-muted #565C63
Fonts: Newsreader (display, headline, section, title, project, lead, body, row, note); Instrument Sans (label); IBM Plex Mono (code)
Type sizes: display 4.25rem, headline 3.125rem, section 2rem, title 1.75rem, project 1.3125rem, lead 1.375rem, body 1.25rem, row 1.1875rem, note 0.95rem, label 0.8125rem, code 0.875rem
Spacing: column-main 41rem, column-gap 3.5rem, column-margin 18.5rem, page-gutter 3rem, page-gutter-narrow 1.25rem, section 3rem
Radius: control 3px, input 4px, photo 50%
North Star: "The annotated paper"
Rules:
- The One Ember Rule. The accent marks what the reader can act on, or where the reader is.
- The Figures Keep Their Color Rule. A figure from a paper is never recolored or cropped.
- The Serif Reads, the Sans Labels Rule. Anything that a reader reads is Newsreader.
Don't:
- Don't add cards, shadows, share buttons, tag clouds, a theme toggle, or scroll animations.
- Don't use Instrument Sans or Plex Mono for reading text, or mono as a "technical" costume.
- Don't recolor a paper figure to match the palette.
- Don't use a second accent color.
Do:
- Do put dates, venues, authors, tools and links in the margin column, level with what they describe.
- Do show paper figures uncropped, at the largest width that the layout allows, with a credit line for CC BY figures.
- Do keep the accent (#A84B00 / #FF9A3C) for links and the current item only.
- Do keep body text at 1.25rem Newsreader and lines at about 70 characters.
- Do keep every interactive target at least 44px tall, except the 32px copy button inside a code block.
Components (9): Margin note., List row., Navigation., Search field., Series parts list., Navigation link, Search field, Copy button, Download button
Map: assets/css/site.css
Map: layouts/
Full: .impeccable/design-full.md (read a section when you need its detail)
