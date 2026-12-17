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

## Overview
**Creative North Star: "The annotated paper"**

The site reads like a research paper that its author keeps annotating. A main column carries the argument: the bio, the papers, the steps of a guide. A narrow margin column, level with each block, carries what a reader checks in passing: the venue and year, the authors, the date, the links, the table of contents. The real figures from the papers are the only images, and they run across both columns when they are wide. Everything else is type on a cool white page.

The look comes from Edward Tufte's habit of putting notes and evidence beside the text, not below it. It does not borrow his cream page or his typeface. It rejects the template blog: no cards, no share buttons, no tag clouds, no theme toggle, no motion for its own sake. The source of record for this look is `assets/css/site.css` and the templates in `layouts/`.

**Key Characteristics:**
- Two columns everywhere: main (41rem) and margin (18.5rem). On screens under 980px the margin follows its block.
- The paper figures are the one bold element. The rest stays quiet.
- One accent, from the orange "nkm" hand mark, used only for links and the current item.
- Light and dark follow the device. There is no toggle.

## Colors
A cool white page, near-black ink, and one ember accent taken from the "nkm" mark.

### Primary
- **Ember link** (#A84B00 on light, #FF9A3C on dark): links, the current navigation item, the current part of a series, the current section in the table of contents, the "Copied" state, the one data line in a chart. Nothing else.
- **nkm orange** (#FB8600): the hand mark itself, and the tint of text selection. Never text, because it fails contrast on the paper.

### Neutral
- **Paper** (#F7F8F8 / night #161514): the page.
- **Ink** (#17191C / night #ECEAE6): text and headings.
- **Muted ink** (#565C63 / night #A7A39C): margin notes, summaries, dates, labels. 6.4:1 on paper.
- **Rule** (#D8DBDE / night #34322F): 1px rules between list rows and above sections.
- **Code ground** (#ECEEF0 / night #201F1D): code blocks and inline code.
- **Plate** (#FFFFFF / night #F4F4F2): the white mount behind figures that have a white ground, so they stay white in dark mode.
- **Chart greys** (#C9CDD2, #9AA0A7, #6B7178; dark-mode equivalents in the CSS): chart areas. Data is grey; the accent marks the one line that the caption is about.

### Named Rules
**The One Ember Rule.** The accent marks what the reader can act on, or where the reader is. If a use is neither, it is grey.

**The Figures Keep Their Color Rule.** A figure from a paper is never recolored or cropped. It gets a white plate when its ground is white.

## Typography
**Body and display font:** Newsreader (variable, optical sizes), with Georgia as fallback. A text serif with sturdy figures, made for long reading on screens.
**Label font:** Instrument Sans, for the navigation, dates, counts and buttons.
**Code font:** IBM Plex Mono, for code only.

### Hierarchy
- **Display** (500, 4.25rem, line-height 1, -0.02em): the name on the home page only.
- **Headline** (500, 3.125rem, 1.08): the title of a guide or a list page.
- **Section** (500, 2rem, 1.15): the section headings of the home page and list pages. A topic group on the Guides page uses 1.625rem.
- **Title** (500, 1.75rem, 1.2): the section headings inside a guide. The "More in topic" heading uses 1.5rem.
- **Project** (500, 1.3125rem, 1.3): the title of a project on the Projects page.
- **Lead** (400, 1.375rem, 1.45): the summary under a guide title, and the first paragraph when a guide has no summary. The role line on the home page uses 1.5rem.
- **Body** (400, 1.25rem, 1.6; 1.0625rem on phones): reading text, at most 41rem wide (about 70 characters).
- **Row** (500, 1.1875rem, 1.35): the title in a list row (a guide or a paper), and the third heading level inside a guide.
- **Note** (400, 0.95rem, 1.5): margin notes, in muted ink.
- **Label** (500, 0.8125rem, tabular figures): dates, counts, tools, "Contents".

**The Serif Reads, the Sans Labels Rule.** Anything that a reader reads is Newsreader. Anything that a reader scans or presses is Instrument Sans.

## Layout
- One grid on every page: `minmax(0, 41rem)` main column, 3.5rem gap, 18.5rem margin column, inside a page of about 69rem with 3rem gutters.
- Wide figures span both columns. Square figures stay in the main column, with their caption in the margin.
- The home page is the intro and the 5 latest guides, nothing else. Papers and projects live on their own pages, reached from the top menu.
- The guide's table of contents is sticky in the margin column on wide screens (posts with `showtoc`, or more than 1,000 words). On narrow screens it folds into a "Contents" row above the article.
- Breakpoints: 980px (one column, the margin follows its block), 640px (phone type sizes; a 4.5rem photo sits beside the name; the link list becomes one row; project rows get a 1px rule between them). Under 980px, the guide contents and the project group list fold into one row with a chevron.
- Vertical rhythm: 3rem above a section rule, 1.25rem under a section heading, 0.9rem inside a list row.

## Elevation & Depth
Flat. No shadows anywhere. Depth comes from 1px rules and from the white plate behind figures.

## Shapes
Square by default. Small radii only on controls: 3px for buttons and inline code, 4px for the search field and code blocks. The portrait is the only circle.

## Components
- **Margin note.** A note column level with its block: figure caption (label weight), venue in italic, authors with the owner in medium weight, links in a row.
- **List row.** Title in body serif at 1.1875rem, one-line summary in muted ink, date and topic in the margin. Rows are split by 1px rules.
- **Navigation.** Four sans links (Guides, Projects, Research, Resume). The current section is ember with a 2px underline. Every target is at least 44px tall.
- **Search field.** 48px tall, white plate ground, 1px mid-grey border, ember border and outline on focus. It filters the list in place; with no match it says: No guide matches “query”. Try one word, such as docker.
- **Code block with copy button.** Code ground, Plex Mono 0.875rem, horizontal scroll inside the block. The "Copy" button (32px) sits top right and says "Copied" in ember for 2 seconds.
- **Series parts list.** Between rules, above the article: every part by title, the current one in ember and semibold.
- **Signature: the figure entry.** On the Research page, a paper figure across both columns (or in the main column), the title under it, and the venue, authors, links and credit in the margin.

## Do's and Don'ts
### Do:
- **Do** put dates, venues, authors, tools and links in the margin column, level with what they describe.
- **Do** show paper figures uncropped, at the largest width that the layout allows, with a credit line for CC BY figures.
- **Do** keep the accent (#A84B00 / #FF9A3C) for links and the current item only.
- **Do** keep body text at 1.25rem Newsreader and lines at about 70 characters.
- **Do** keep every interactive target at least 44px tall, except the 32px copy button inside a code block.

### Don't:
- **Don't** add cards, shadows, share buttons, tag clouds, a theme toggle, or scroll animations.
- **Don't** use Instrument Sans or Plex Mono for reading text, or mono as a "technical" costume.
- **Don't** recolor a paper figure to match the palette.
- **Don't** use a second accent color.
