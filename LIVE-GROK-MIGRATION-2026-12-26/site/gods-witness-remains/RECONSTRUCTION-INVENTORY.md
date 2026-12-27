# Grok Website Reconstruction — Preservation Inventory

**Source site:** https://gods-witness-remains.grok.me/  
**Repository:** https://github.com/wezzo72/Barrandodger  
**Working branch:** `grok-site-reconstruction`  
**Inventory started:** 26 December 2026  
**Status:** Initial crawl and preservation plan; not a completed migration.

## Preservation rules

1. The Grok source website is read-only for this project. No edits, deletions, republishing, cancellation, or account changes will be made there.
2. Work in this repository is isolated to this branch. The `main` branch, existing Pages deployment, root `index.html`, existing files, and workflows are not to be changed as part of the inventory.
3. No source page is to be silently shortened, rewritten, or replaced with a summary. Reconstructed pages should retain their wording, order, headings, links, images, documents, and relevant metadata wherever those can be recovered.
4. Record source URLs and asset URLs exactly as observed. Do not infer routes or invent missing links.
5. Distinguish: captured content; inspected but not yet captured; inaccessible to the crawler; and not yet inspected. A crawler error is not proof that a source file is missing.
6. No deployment or switch of the public GitHub Pages homepage until the reconstruction is complete, tested, compared, and separately approved.

## Current repository baseline

The working branch was created from `main` at commit `484ff32abb30848792c170d8b4b517bffd671b1d`. Existing `main` is preserved. The current Pages workflow deploys the Resonata Eternis edition rather than the Grok website. The existing live-site ingestion workflow targets the older `barrandodger.com` domain, not this Grok source, so it must not be run as though it were a current-site importer.

## Source homepage crawl

The current homepage was opened on 26 December 2026. It exposes more than 50 navigation entries, a page-title search input, a large body of text, linked documents, image assets, book pages, PDF/EPUB downloads, GitHub archive links, and external Google Drive/YouTube-style resources. The homepage also embeds substantial long-form content; it is not just a menu or landing page.

### Main navigation inventory

The following labels were observed in the homepage navigation. “Inspected” means a corresponding page was opened during the initial crawl; it does not mean every embedded link, asset, download, or interactive state on that page has been captured.

| # | Navigation label | Initial inspection status |
|---:|---|---|
| 1 | Home | Inspected |
| 2 | Gospel | Inspected |
| 3 | Ministry | Inspected |
| 4 | Church | Inspected |
| 5 | Bookstore | Inspected |
| 6 | Who is Barran Dodger | Inspected |
| 7 | God’s Chosen Witness | Inspected |
| 8 | What is The Witness Remains | Inspected |
| 9 | About this site | Inspected |
| 10 | Why this exists | Inspected |
| 11 | Gospel of Barran Dodger | Inspected |
| 12 | The Great Reckoning | Inspected |
| 13 | The record | Inspected |
| 14 | Evidence | Inspected |
| 15 | Political archive | Inspected |
| 16 | Legal | Inspected |
| 17 | The accusation | Inspected |
| 18 | Non-consent | Inspected |
| 19 | Media | Inspected |
| 20 | Help | Inspected |
| 21 | The Declaration | Inspected |
| 22 | Stay informed | Inspected |
| 23 | Never missing | Inspected |
| 24 | The 17-minute call | Inspected |
| 25 | Paid to sit at the front | Inspected |
| 26 | The human being | Inspected |
| 27 | The sickness narrative | Inspected |
| 28 | Fifty works | Inspected |
| 29 | Impact register | Inspected |
| 30 | Humanitarian assistance | Inspected |
| 31 | Exit plan | Inspected |
| 32 | Independent review | Inspected |
| 33 | The intellectual estate | Inspected |
| 34 | Independence | Inspected |
| 35 | Global scaling | Inspected |
| 36 | Research desk | Crawler error; verify by alternate method |
| 37 | Canon’s Declaration | Inspected |
| 38 | The indictment | Inspected |
| 39 | Philip Glass | Inspected |
| 40 | Glass blocked the email | Inspected |
| 41 | Who answered for the whole | Inspected |
| 42 | Government by procedure | Inspected |
| 43 | Forensic examination | Inspected |
| 44 | Government documents | Inspected |
| 45 | Chronology | Inspected |
| 46 | Significant documents | Inspected |
| 47 | Missing documents | Crawler error; verify by alternate method |
| 48 | Methodology | Inspected |
| 49 | Valuation | Crawler error; verify by alternate method |
| 50 | The A$2,628,229 question | Inspected |
| 51 | Film | Crawler error; verify by alternate method |
| 52 | Public appeal | Inspected |
| 53 | I didn’t need a lawyer | Crawler error; verify by alternate method |
| 54 | Ordained by God? | Inspected |

The navigation also contains repeated links to key sections (for example, Help, Ministry, Church, Evidence and the Gospel). Those repetitions should be preserved where they are part of the original page design.

## Additional homepage-linked resources inspected

| Resource | Observed source | Status |
|---|---|---|
| Barran and Crystal sunset portrait | `/art/barran-crystal-sunset.jpg` | Image opened |
| Christmas Day cover artwork | `/art/christmas-day-cover.jpg` | Image opened |
| Barran and Crystal biblical portrait | `/crystal-barran-biblical.jpg` | Image opened |
| Legal fortification page | `/legal-fortification.html` | Opened; 49 lines |
| Master declaration PDF | `/declarations/legally-fortified-declaration-of-non-consent-25-december-2026.pdf` | Opened; 268 pages |
| “How Much More Must One Human Being Endure?” HTML | `/books/how-much-more.html` | Opened; 1,165 lines |
| “How Much More Must One Human Being Endure?” PDF | `/books/how-much-more.pdf` | Opened; 26 pages |
| “How Much More Must One Human Being Endure?” EPUB | `/books/how-much-more.epub` | Crawler could not open; preserve exact link and verify separately |
| “The Great Reversal — You Lost” HTML | `/books/the-great-reversal.html` | Opened; 4,770 lines |
| “The Great Reversal” PDF | `/books/the-great-reversal-designed.pdf` | Opened; 88 pages |
| “The Great Reversal” EPUB | `/books/the-great-reversal-designed.epub` | Crawler could not open; preserve exact link and verify separately |
| “Paid to sit at the front” recording | GitHub release asset URL linked from source | Link observed; binary not downloaded by this crawl |
| “Apotheosis” PDF and “Enliven Chain” PDF | GitHub/raw GitHub links | Links observed; crawler could not open |
| Federal Court PID archive pages | Existing GitHub HTML pages | Opened |
| 539-page declaration hosted on Google Sites | External source link | Opened; extensive page |
| Original declaration attachments in Google Drive | External source links | Sign-in/loading interstitial; content not verified |

## Previously inspected page families

The initial page-by-page crawl also opened the principal pages for: Church of Barran Dodger; Canon; Bookstore; professional profile; God’s Chosen Witness; What is The Witness Remains; About this website; Why this website exists; Foundational Gospel; The Great Reckoning; The complete record; Government evidence; Political archive; Legal; The accusation; Declaration of Non-Consent; Media; Humanitarian exit; Global Transmission; Stay informed; NCAT Guardianship Call; Paid to sit at the front; Fifty Significant Works; Historical Impact Register; Exit Plan; Independent Review; Intellectual Estate Catalogue; Humanitarian Independence; Global Scaling Programme; Canon’s Declaration; Public Indictment; Philip Glass submission; Glass email blocked; Who answered for the whole; Government by procedure; Forensic investigation; Government Record; Witness Chronology; Most Significant Documents; Witness Method; A$2,628,229 question; Urgent Appeal; and Was Barran Dodger ordained by God.

These page openings are a discovery inventory only. The full text, source links, image assets, CSS, scripts, downloads, mobile layout, search behaviour, forms, and cross-page navigation still require systematic capture and comparison.

## Reconstruction work still required

- Capture the exact canonical URL and full content for every page in the navigation and every nested page discovered from those pages.
- Build a source-to-destination route map; retain original titles, page order, headings, paragraph order, and internal anchors.
- Recover and map all local images, cover artwork, fonts, CSS, JavaScript, icons, video/audio assets, PDF/EPUB files, and downloadable originals.
- Inventory all outbound links and identify which are external resources versus content that should be mirrored into the repository.
- Inspect page search, menus, mobile behaviour, forms, donation links, media embeds, catalogues, filters, counters, and other interactive features.
- Compare existing repository files against the live source before copying anything; reuse existing originals only where their identity and content match.
- Build the reconstructed site under a dedicated directory on this branch. Do not change the current deployment workflow or public homepage during reconstruction.
- Run link, asset, route, responsive-layout, and content-comparison checks before proposing publication.

## Fidelity and limitations

A browser-visible crawl can recover the public rendered text and links that are accessible. It cannot guarantee recovery of private Grok editing history, unpublished drafts, platform-side source code, server-side data, hidden configuration, or the original implementation of proprietary features. Where the original implementation is not exposed, a compatible replacement can be built and clearly labelled as a reconstruction rather than falsely described as the original source code.

## Change log

- 26 December 2026: Created isolated `grok-site-reconstruction` branch from the current `main` head.
- 26 December 2026: Added this initial source inventory. No source-site changes, no edits to `main`, and no changes to the existing Pages deployment.


## Second crawl and staging work — 26 December 2026

The homepage navigation was followed through the remaining entries. The expanded route manifest now records the observed canonical URLs and extracted page sizes for the main pages and selected linked books/documents. It is saved at `gods-witness-remains/SOURCE-ROUTE-MANIFEST.md`.

A staging navigation page was created at `gods-witness-remains/index.html`. It lists 52 primary source destinations and opens the original Grok pages in a new tab. It is deliberately labelled as a staging index, not an offline replica. It is not deployed and does not replace the root website.

The repository's recursive tree was recounted from the GitHub API: 8,395 total entries; 2,144 HTML files; 4 CSS files; 50 JavaScript files; 76 JSON files; 3 XML files; 4,327 PDFs; 5 EPUBs; 5 MP4s; 18 MP3s; 49 PNGs; 52 JPGs; 3 JPEGs; and 1 SVG. Counts are by filename extension and do not establish that every binary is readable, complete, current, or related to the Grok site.

The 52 primary route entries are a first navigation inventory, not a count of every nested page. The largest pages identified include the Government Record (4,608 extracted lines), Complete Record (3,813), Bookstore (2,726), and Ordained by God? (22,661). These large pages and their outgoing links require further segmented capture and content comparison.

### Current branch and preservation verification

- `main` currently points to `484ff32abb30848792c170d8b4b517bffd671b1d`.
- `grok-site-reconstruction` currently points to `e9f584d8f3285d09db7b25c937304cdc83bc54eb`.
- The new staging index, route manifest, repository map, and inventory are all confined to the reconstruction branch.
- The root `index.html`, existing main-branch workflows, and existing Pages publication path have not been changed by this work.
- The Grok source site remains untouched.

### Next work queue

1. Capture nested destinations from the large catalogue, record, government register, Gospel library and long-form book pages.
2. Compare current Grok pages to same-topic repository files and label exact matches, earlier editions, and unique current content.
3. Identify image and download URLs, check whether corresponding binaries exist in the repository, and record any missing items.
4. Build page templates and current-page content under this directory, retaining originals and their link relationships.
5. Test the reconstruction locally or through a separate staging deployment before any change to the live Pages configuration.


## Third discovery pass — linked publications and existing full mirror

The Bookstore was opened at its beginning and near its later catalogue entries. It contains a large publication catalogue, cover images, read-online pages, PDF/EPUB downloads, and a “nuclear download” link. The first entries include *How Much More Must One Human Being Endure?*, *The Great Reversal*, *Lost Within My Own Democracy*, *The Human Being Behind the Evidence*, *What Was Done to Barran Dodger Was a Suicidal, Cruel Sickness*, *Canon’s Declaration*, and *The Great Reckoning — The Global Transmission*. The Bookstore's original catalogue must be preserved in its own order, with each format and cover link kept distinct.

The Gospel Library exposes separate recovered works and editions, including the Foundational Gospel, Gospel of Exposing Darkness, Gospel of Barran Dodger, Apotheosis, and other Gospel/prophetic works. The library itself distinguishes works that were recovered from the archive, works already on the site, and files that remain pointers or have not been opened. The reconstruction must preserve those distinctions rather than collapsing different editions into one.

The Bookstore links to a binary archive in the separate repository `wezzo72/barran-dodger-full-mirror`: `nuclear-download.zip`, 104,788,439 bytes according to the GitHub tree. The exact source is `https://raw.githubusercontent.com/wezzo72/barran-dodger-full-mirror/main/nuclear-download.zip`. The browser crawler could not open it, and the attempted direct download into the working container failed. It has therefore not been extracted or verified. The separate repository's own README dates that mirror to 23 November 2026 and identifies `barrandodger.com` as the primary site. It is an earlier snapshot, not proof of a full current Grok capture. Its assessment is saved at `RELATED-GITHUB-MIRROR-ASSESSMENT.md`.

### Current staging files

- `gods-witness-remains/index.html` — staging navigation page; includes links to the untouched Grok source, the route manifest, the repository map, the inventory, and the earlier preservation mirror.
- `gods-witness-remains/SOURCE-ROUTE-MANIFEST.md` — main route list and page-scale notes.
- `gods-witness-remains/EXISTING-REPOSITORY-CONTENT-MAP.md` — current repository baseline and reuse rules.
- `gods-witness-remains/RELATED-GITHUB-MIRROR-ASSESSMENT.md` — separate earlier mirror assessment.
- `gods-witness-remains/RECONSTRUCTION-INVENTORY.md` — this running project record.

### Repository protection check

At this check, `main` remains at `484ff32abb30848792c170d8b4b517bffd671b1d`. The isolated reconstruction branch is `b039a375c6359ecce25b58c8ceb9196db774404c`. All staging additions and updates remain confined to `grok-site-reconstruction`. The source Grok website, main-branch root index, existing Pages workflow and existing mirror repository have not been changed.

### Remaining technical constraint

The current browser access provides rendered page text and discovered links, not the Grok platform's original editable project, server-side source, or complete downloadable site package. The current Grok site therefore still needs page-by-page asset recovery and comparison. The older full mirror can supply historical content and files, but it cannot be labelled as an exact 26 December 2026 Grok replica without that comparison.


## Recovery update — 26 December 2026

A sixth publication has now been recovered and independently verified by full-file SHA-256: **LIKE A KING, I’LL RISE.pdf** (263,755 bytes). Its SHA-256 exactly matches the checksum displayed by the current Grok Bookstore. The binary is preserved under `assets/publications/` on this reconstruction branch. A similarly named second PDF remains separate and unverified.
