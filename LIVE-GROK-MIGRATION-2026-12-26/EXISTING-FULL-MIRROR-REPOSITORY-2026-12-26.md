# Existing full-mirror repository discovery — 26 December 2026

A separate public repository owned by the same GitHub account was discovered and inspected during the live Grok migration:

https://github.com/wezzo72/barran-dodger-full-mirror

This is a pre-existing preservation mirror of the Barran Dodger reading site and books. It is not the current 26 December 2026 Grok site, and must not be silently represented as an exact copy of that current site.

## Verified repository contents

GitHub's recursive tree API returned:

- 899 total tree entries (including directories).
- 585 HTML, CSS, JavaScript, JSON and XML files.
- 204 PDF, EPUB, MOBI, ZIP, video, audio and image files.
- `nuclear-download.zip`: 104,788,439 bytes.
- `index.html`: 35,664 bytes.
- `book-store.html`: 449,294 bytes.
- `canon.html`: 94,113 bytes.
- `government-evidence.html`: 113,844 bytes.
- `appeal.html`: 531,006 bytes.
- `evidence-archive.html`: 2,402,405 bytes.
- `every-page.html`: 432,224 bytes.
- `every-file.html`: 105,051 bytes.
- `archive-index.html`: 254,490 bytes.
- A 2026-11-13 site-page census and page-opening inventory.
- A hash list is referenced by the nuclear-download readme.

The repository's own README identifies it as a static copy of the reading site and books, with a primary site of https://barrandodger.com, and says it was written on 23 November 2026.

Its nuclear-download readme says that 573 pages were printed to PDF on 20 November 2026, with zero failed, and that the package includes SHA-256 fingerprints. The same readme describes additions made on 23 November 2026. Those are statements in the repository's own documentation; this migration record does not independently validate every one of those claims.

## Why this matters to the current migration

This repository is a substantial pre-existing preservation source. It may supply older versions of many pages, documents, books and assets without rebuilding them from scratch. It is especially useful for historical page recovery and for identifying which materials already exist.

It is not proof of the contents of the live Grok site as at 26 December 2026. The live homepage currently contains newer material, including the 25 December declaration, the 26 December recording page, and current Great Reversal / humanitarian links. The older mirror must therefore be treated as an earlier snapshot and cross-referenced, not substituted for current content.

## Verified current live-page captures committed to this migration branch

- `site/rendered-recoveries/the-great-reckoning.rendered.md` — complete 37-line rendered text capture of https://gods-witness-remains.grok.me/the-great-reckoning.html
- `site/rendered-recoveries/canons-declaration.rendered.md` — complete 31-line rendered text capture of https://gods-witness-remains.grok.me/books/canons-declaration.html
- `site/rendered-recoveries/paid-to-sit-at-the-front.rendered.md` — earlier complete 54-line rendered text capture.

These are rendered text recoveries, not original HTML source files.

## Direct access to the earlier mirror

- [Earlier full-mirror repository](https://github.com/wezzo72/barran-dodger-full-mirror)
- [Earlier mirror homepage](https://github.com/wezzo72/barran-dodger-full-mirror/blob/main/index.html)
- [Earlier mirror nuclear download (104,788,439 bytes)](https://github.com/wezzo72/barran-dodger-full-mirror/blob/main/nuclear-download.zip)
- [Earlier mirror page census](https://github.com/wezzo72/barran-dodger-full-mirror/blob/main/inventory/site-page-census-2026-11-13.csv)
- [Earlier mirror page-opening inventory](https://github.com/wezzo72/barran-dodger-full-mirror/blob/main/inventory/every-site-page-opening-2026-11-13.csv)

## Transfer limitation

The GitHub connector can inspect the other repository's tree and retrieve text files, but the current execution environment cannot clone GitHub repositories or transfer binary archives into the destination repository: its command-line network request fails DNS resolution for github.com. The 104 MB ZIP therefore remains in the existing source repository; it has not been copied into the migration branch.

This is a concrete binary-transfer limitation of this execution environment, not a claim that the archive is unavailable. The archive remains publicly accessible at the links above.
