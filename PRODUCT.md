# n0k0m3.github.io: design brief

The owner answered two grill rounds on 2026-12-17 and accepted every recommendation. On the same day the owner picked look direction 1, "margin notes". `DESIGN.md` records the look.

## Jobs
- Opened when:
  1. A recruiter, a hiring manager or a researcher finds the address on the resume or on LinkedIn, and wants to know who Minh Nguyen is, what Minh does now, and where the resume is.
  2. An engineer searches for a fix (Proxmox and ZFS shares, Cloudflare Tunnel, GPU passthrough, Arch setup) and lands on one guide.
- Used by:
  - People who evaluate the owner: once, 1 to 2 minutes, on a desktop or on a phone (from the LinkedIn app).
  - Readers of guides: once per guide, on a desktop, often with a terminal open next to the page. They copy commands. No analytics data exists, so this brief assumes that most visits land on single guides from search engines.
- Main job:
  - Home: answer "who is this, what do they do now, and where is the resume" in the first screen.
  - Guide: let the reader follow the steps and copy the commands, then find the next guide on the same topic.

## Next step
- After the home page, the evaluator wants to: open the resume PDF, open a paper, open GitHub or LinkedIn, or send an email.
  - The screen gets them there with: a row of links in the first screen (email, GitHub, LinkedIn, Resume PDF), and a link on each paper and project.
- After a guide, the reader wants to: read the next part of a series, read another guide on the same topic, or learn who wrote the guide.
  - The screen gets them there with: a list of parts at the top of series posts, "More in <topic>" at the end, and a one-line author note that links to the home page.

## Site map
| Page | URL | Change |
|---|---|---|
| Home | `/` | Rewritten. The About page merges into it. |
| Guides | `/posts/` | Grouped by topic, with a search field that filters in place. |
| Guide | `/posts/...` (no URL changes) | New layout. |
| Projects | `/projects/` | One page in 6 groups. The 6 group pages redirect here. |
| Shopify challenge | `/projects/shopify/` | Stays as a page, under data analysis, without the Jekyll residue. |
| Research | `/research/` | List of publications first, then 3 write-ups with figures. |
| Resume | `/resume/` | Kept for old links. A download link, no embedded viewer. The nav links to the PDF directly. |
| About | `/about/` | Redirects to `/`. |
| Search, Archives, Tags | `/search/`, `/archives/`, `/tags/` | Out of the nav. The URLs still work. |
| 404 | | One sentence, a search field, a link to Guides. |

Top nav: **Guides, Projects, Research, Resume**.

## Element ledger

### Home
| Element | Job on this screen |
|---|---|
| Name "Minh Nguyen" as the main heading | Recruiters search the real name. |
| Role line: "AI Support Engineer at the University of Florida. Ph.D. in Operations Research." | Answers "what do they do now". |
| Small photo next to the name | Shows that a real person stands behind the guides. |
| Bio, 2 or 3 sentences (draft below) | Gives the context that the role line cannot. |
| Links: email, GitHub, LinkedIn, Resume (PDF) | The next step for the evaluator. |
| Research: 4 selected publications (of 7 on the resume), each with one figure, the venue and the year | The strongest proof of work for an ML role. |
| 4 featured projects | Proof of platform and data work. |
| 5 latest guides, each with its topic | Shows that the writing is current, and gives returning readers a way in. |

Draft bio (the owner reviews it before the build ends):
> I help researchers at the University of Florida train models on HiPerGator, the university's supercomputer, mostly with multi-node and multi-GPU jobs. I also teach NVIDIA Deep Learning Institute workshops on campus, and I build AI and platform systems for Technetium Engineering. My Ph.D. at Florida Tech was about representation learning for generative models, applied to health records, spacecraft and aviation safety. Here I also write guides about the homelab, containers and Linux setups that I run.

### Guides page
| Element | Job |
|---|---|
| Search field at the top | Finds a guide by a word. It filters the list in place, from the existing JSON index. |
| Topic headings (5) | Readers come for a subject. |
| Row: title, date, one-line summary | Enough to pick a guide. |

Topics, set in the `categories` front matter of the posts in this repo. The ProtonDB post is in a submodule, so a data file maps it.
| Topic | Posts |
|---|---|
| Homelab and networking | Multi-user Samba/NFS on ZFS, TrueNAS migration, Cloudflare Tunnel SSH |
| Containers and Kubernetes | JupyterHub on bare-metal Kubernetes (part 1), JupyterHub on k3s, macOS in Docker, TensorFlow GPU in Docker |
| Linux desktop | Setting up Arch, parts 1 to 5; VFIO single GPU passthrough |
| Gaming and media | PS Vita hacking, NoPayStation, Disney Plus WEB-DL |
| Code and data | Python shlex.split(), ProtonDB analysis |

### Guide page
| Element | Job |
|---|---|
| Title | Confirms that the reader is on the right guide. |
| Publish date; "Updated <date>" only when the post sets `lastmod` by hand | Tells the reader if the guide is current. Git dates are no longer used. |
| Reading time | Helps the reader decide to start now. |
| Topic link | Shows where the guide sits, and leads to the other guides on the topic. |
| Parts list (Arch series only, current part marked) | The series is a real sequence of 5 parts. |
| Table of contents in a side column on wide screens (posts with `showtoc`) | Long guides need jumps between sections. |
| Copy button on each code block | Readers copy commands into a terminal. |
| "More in <topic>" (up to 3 guides) | The next step for the reader. |
| One-line author note with a link to the home page | Answers "who wrote this" in one click. |

### Projects page
| Element | Job |
|---|---|
| 6 groups (deep learning, data analysis, MLOps, game reverse engineering, self-hosting, small tools) | Keeps the existing structure that the owner chose. |
| Entry: name (linked to the repo), one line, the tools | Enough to judge the project and open it. |
| Figure on the 4 featured projects | Real visuals where they exist. |
| Link to the guide that came from the project | Joins projects and guides. |

Featured projects: the Jupyter Docker image with Spark and Delta Lake, JupyterHub on bare-metal Kubernetes, the ProtonDB Linux analysis, and Vaultwarden on Cloudflare. The game reverse engineering, the WandB license generator, ReVanced, the torrent scrapers and the Disney Plus guide stay on the site, but not on the home page.

### Research page
| Element | Job |
|---|---|
| Publications list: all 7 publications from the resume (4 journal articles, 3 conference and workshop papers), with title, authors (owner's name in bold), venue, year, and links | The list is what a researcher or a recruiter checks first. Today the page shows only 3 of them. |
| 3 write-ups (synthetic health records proposal, NeRF of space objects, mutation rates), each with one figure | The context behind the papers. The abstract text stays the same. The health records item is a proposal, not a publication. |
| "Read the PDF" link in place of each embedded viewer | A PDF frame is 1,000px tall and often does not show on phones. |

Cut (no job here): share buttons for 7 networks, word count, "Suggest Changes", the light/dark toggle, the tag list on posts, previous/next links by date, the embedded PDF viewers, the motto, "Powered by Hugo & PaperMod", the Archives and Tags pages in the nav, the separate About page, the home buttons that repeat the nav.
Added (this site needs it): topic groups, the series parts list, "More in <topic>", the author note, figures from the papers and projects, links from projects to guides, a direct resume link in the nav.

## Complexity ledger
| Interaction | What the user must know or do | Who carries it | How |
|---|---|---|---|
| Find a guide on a subject | Know which date list or tag holds it | system | Topic groups, and a search field that filters in place |
| Get the resume | Find the page, then the download icon in a PDF viewer | system | "Resume" in the nav opens the PDF |
| Judge if a guide is current | Tell a real update from a git date | system | Publish date, and an update date only when the owner sets it |
| Follow a 5-part series | Remember the part numbers | system | Parts list on each part, current part marked |
| Move through a long guide | Scroll and scan | system | Side table of contents on wide screens |
| Copy a command | Select text exactly | system | Copy button on each code block |
| Learn who wrote a guide | Go home, then About | system | Author note with a link to the home page |

Hints: none needed. Every interaction is a plain link or a plain field.
Costly errors: a broken old URL from a search engine. -> All post URLs and the 58 existing aliases stay. Removed pages get aliases to their new place.
Not standard on purpose: none.

## Entity map
| Noun on screen | Links to | Hover preview |
|---|---|---|
| Topic (on a guide, on the home page) | Its group on the Guides page | none |
| Series part | That part | none |
| Related guide | The guide | none (the row shows the title and a one-line summary) |
| Author note | Home page | none |
| Paper (home, research) | Research page entry; the paper; the PDF; the DOI | none |
| Project (home, projects) | Projects page entry; the repo; the guide that came from it | none |
Reverse links: a guide that came from a project names the project at its end (JupyterHub on bare-metal Kubernetes, ProtonDB analysis, Cloudflare Tunnel and Vaultwarden).

## Status and exits
- Where am I: the current nav item is marked (`aria-current`). A guide shows its topic. In a series, the current part is marked.
- Feedback: copy button -> the label changes to "Copied" at the button for 2 seconds.
- Slow operations: none. The pages are static. Plotly charts get a fixed height, so the page does not jump when they load.
- Exits: none. The site has no modals, no multi-step flows and no modes.
- Speed for frequent use: left out. People visit rarely.

## States
- Empty: the search finds nothing -> "No guide matches “<query>”. Try one word, such as docker." The topic list comes back when the field is cleared.
- Loading: none. Static HTML.
- Error: the 404 page -> "This page does not exist. It may have moved when the site changed." A search field and a link to Guides.
- Dense: long paper titles wrap (the Aerospace title has 170 characters). Code blocks and tables scroll sideways inside their box, not the page. The 6-part Linux desktop topic stays readable.

## Leave out
- Share buttons: readers share the URL, and 7 network icons add noise to every post.
- Word count and "Suggest Changes": neither helps a reader or an evaluator.
- Light/dark toggle: the site follows the device setting. Cost: a reader cannot force dark on a light device.
- Tags on posts and in the nav: 33 of 45 tags have one post. The tag pages stay alive for old links.
- Previous/next links by date: they link unrelated guides. "More in <topic>" replaces them.
- Embedded PDF viewers: too tall, and they often fail on phones.
- The motto and the old About text: filler words, and the About text is out of date.
- "Powered by Hugo & PaperMod": no job for a visitor.
- Separate Archives, Search and About pages in the nav: the Guides page and the home page do their jobs.
- Hover previews: the related rows already show the title and a summary.
- Keyboard shortcuts: people visit rarely.
- Scroll animations and any motion other than hover and focus feedback.

## Visual direction
- Keep: the "nkm" mark in `static/favicon.ico`, the photo in `static/me.png`.
- New look: direction 1, "margin notes". Palette, type and layout are in `DESIGN.md`.
- Light and dark: both, from `prefers-color-scheme`.
- Layout:
  ```
  Home                                   Guide (wide screen)
  [photo] Minh Nguyen                    Topic / title
  AI Support Engineer ... Ph.D. ...      date, reading time
  bio (2-3 sentences)                    [parts 1-5 if series]
  email  GitHub  LinkedIn  Resume PDF    body (70ch) ......... | contents
  Research: 4 papers with figures        code [Copy]           | (side column)
  Projects: 4 featured                   More in <topic>: 3 rows
  Latest guides: 5 rows                  author note
  ```
- The one bold thing: the real figures from the papers and projects, large and uncropped on the home and research pages. The rest stays plain text with one accent color.
- Motion: hover and focus feedback only, 150ms or less. No authored moment.

## Words
- Nav: Guides, Projects, Research, Resume.
- Actions: "Download resume (PDF)", "Read the paper", "PDF", "Copy" -> "Copied".
- Search placeholder: "Search guides".
- Empty state: "No guide matches “<query>”. Try one word, such as docker."
- 404: "This page does not exist. It may have moved when the site changed."
- Footer: RSS, source on GitHub, email.

## Fixed facts (constraints, not decisions)
- Hugo builds the site in GitHub Actions with Hugo `latest`, and a push to `main` deploys it. Nothing is pushed in this work.
- Keep every post URL, the RSS feeds and the JSON search index. (The "58 aliases" of the old build were `…/page/1/` redirects that PaperMod's paginator made, not old links. The new site has no paginated lists, so they are gone.)
- Old URLs that now redirect: `/about/` to `/`; `/search/`, `/archives/` and 9 old category pages to `/posts/`; the 6 old project group pages to `/projects/`.
- Keep `static/.well-known/webfinger` and `static/.well-known/appspecific/com.tesla.3p.public-key.pem`. They are live endpoints.
- Keep the Quarto workflow (`_quarto.yml`, `.qmd` files), and keep the `plotly` and `pdfReader` shortcodes working. `pdfReader` now renders a link, not a frame.
- `content/resume`, `content/posts/small-projects` and `content/Personal-Setup` are submodules. Change their pages only through layouts and data files in this repo.
- Keep Cloudflare Web Analytics.
- PaperMod is replaced by templates in this repo. The site no longer imports the PaperMod module.

## Assumptions
- Most visits land on single guides from search engines, so the guide page gets the most care. (No analytics data.)
- The role line comes from the resume copy dated July 2025. The owner confirmed it in the grill.
- Figures for the papers come from the paper PDFs (the three MDPI papers are CC BY 4.0 and get a credit line; the arXiv paper and the proposal are the owner's own work). The home page shows the 2024 Gaussian splatting paper, the 2023 aviation safety paper, the 2023 NeRF paper and the 2022 mutation rates paper, because they have figures. Projects without a real figure get no figure. No illustrations or stock art.
- The photo stays, small.
- The footer holds RSS, the source on GitHub, and email.
- The 404 page has one sentence, a search field, and a link to Guides.
