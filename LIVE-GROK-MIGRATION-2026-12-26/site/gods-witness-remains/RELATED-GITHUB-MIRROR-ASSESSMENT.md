# Related GitHub Mirror Repository — Preservation Source Assessment

**Repository inspected:** https://github.com/wezzo72/barran-dodger-full-mirror  
**Branch:** `main`  
**Inspection date:** 26 December 2026  
**Relationship:** Separate public repository; not the current `Barrandodger` repository and not the Grok source website.

## Why this matters

A separate public repository already exists as a static preservation mirror of an earlier Barran Dodger reading site. Its README says it was written on 23 November 2026 and identifies `https://barrandodger.com/` as its primary site. This is an important existing preservation resource. It may provide a substantial starting point for matching older pages and assets, but it is not automatically a complete copy of the current Grok site, whose current homepage and navigation were crawled on 26 December 2026.

## Repository inventory

The recursive Git tree returned 899 entries, not truncated. It includes:

- 577 HTML pages.
- 51 PDF files.
- 28 EPUB files.
- 102 JPG images.
- 21 PNG images.
- 1 CSS file.
- 7 JSON files.
- 10 CSV files.
- 40 TXT files.
- 2 ZIP archives, including `nuclear-download.zip` at 104,788,439 bytes.
- Additional folders for publications, preservation snapshots, evidence, gospel library, official records, declarations, inventory and related materials.

These are repository-tree counts by extension. They do not establish that every file is complete, current, or part of the December Grok site.

## Representative files opened

| File | Size (characters) | Finding |
|---|---:|---|
| `README.md` | 324 | Identifies the repository as a preservation mirror, with primary site `barrandodger.com`, written 23 November 2026. |
| `index.html` | 35,473 | Static reading-site homepage; explicitly labels itself a mirror copy and links to the earlier primary site. |
| `book-store.html` | 449,119 | Large earlier bookstore/catalogue page. |
| `gospel-library.html` | 86,536 | Earlier Gospel Library page. |
| `archive-index.html` | 253,612 | Large earlier archive index. |
| `every-page.html` | 430,742 | Earlier all-pages catalogue. |
| `download-centre.html` | 2,693 | Earlier download-centre page. |

## Large archive download

The repository tree contains `nuclear-download.zip`, exact path `nuclear-download.zip`, size 104,788,439 bytes. The live Grok Bookstore links to this file at:

`https://raw.githubusercontent.com/wezzo72/barran-dodger-full-mirror/main/nuclear-download.zip`

The public webpage crawler could not open this binary. Its existence and exact size are confirmed by the GitHub tree listing. The archive has not yet been downloaded, extracted, or integrity-checked as part of this reconstruction.

## Reuse and version-control rules

1. Treat this repository as an earlier dated snapshot, not as the current Grok website.
2. Compare pages by actual content, headings, dates, image references, download links and page structure before reuse.
3. If an earlier page is still useful, preserve it as a dated archive edition and build the current Grok edition separately.
4. Do not replace current Grok content with an earlier `barrandodger.com` page merely because the filenames or titles match.
5. The existing mirror repository has not been changed by this work.
6. The current `Barrandodger` repository's `main` branch and Pages deployment have not been changed by this work.

## Recommended next technical step

Use the existing mirror as a comparative source and, where needed, recover its large ZIP archive into a separate local staging workspace. Inventory the ZIP before importing any content. Then map the current Grok routes to (a) exact matches in the mirror, (b) earlier versions requiring updates, and (c) new pages or assets unique to the Grok site.

This can substantially reduce rebuilding effort, while maintaining a clear distinction between an older mirror and a faithful reconstruction of the current site.
