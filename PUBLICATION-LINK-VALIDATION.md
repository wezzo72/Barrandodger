# Publication link-validation report — 27 December 2026

## Targeted HTML reference checks

Static checks inspect all `href` and `src` attributes in each listed page, resolve local paths relative to the page, and compare the targets with the committed Pages-branch tree. External URLs, mailto/tel/data/javascript URLs and fragment-only references are excluded from local-target checks.

| Page | References inspected | Missing local targets |
|---|---:|---:|
| `index.html` | 122 | 0 |
| `gods-witness-remains/reconstructed/book-store.html` (latest full-catalogue build) | 15 local references | 0 |
| `gods-witness-remains/reconstructed/complete-works-library.html` | 397 | 0 |
| `gods-witness-remains/reconstructed/pdf-archive.html` | 19 | 0 |
| `archive-catalogue.html` | 5,318 | 0 |
| `site-mirror/index.html` | 491 | 0 |
| `gods-witness-remains/bulk-import/gospel-library.html` | 78 | 0 |
| `gods-witness-remains/reconstructed/index.html` | 114 | 0 |
| `gods-witness-remains/index.html` | 69 | 0 |
| `gods-witness-remains/bulk-import/every-page.html` | 817 | 0 |
| `gods-witness-remains/bulk-import/every-file.html` | 76 | 0 |

## Complete bookstore repository catalogue

The separate `wezzo72/witness-remains-books` repository was re-inspected using its complete recursive Git tree.

- Repository tracked files: 1,635
- PDFs: 422
- EPUBs: 417
- Images: 795
- Other files: 1
- PDF/EPUB source files accounted for: 839
- Distinct filename/publication-ID groups: 423
- Both PDF and EPUB: 416 groups
- PDF only: 6 groups
- EPUB only: 1 group
- Numbered `BD-PUB` groups: 413
- Unnumbered filename groups: 10
- Exact publication-ID cover matches: 413

The bookstore now contains 423 searchable entries and direct links to all 839 original PDF/EPUB files, plus 413 exact ID-matched cover images. The 1,252 external raw-file links (839 documents + 413 covers) were checked against the source repository's recursive tree: zero missing paths. No source files were duplicated in the Barrandodger website.

The 12 titles in the source repository's own HTML index are only a featured subset, not the full inventory. The complete row-by-row register is `BOOKSTORE-COMPLETE-REPOSITORY-CATALOGUE.csv`; the method and totals are in `BOOKSTORE-COMPLETE-REPOSITORY-RECONCILIATION.md`.

## Gospel Library remediation

The previous check identified 332 missing local references, with repeated references reducing the number of distinct missing paths.

- Hyperlink references repaired to verified existing files: 27
- Hyperlink references converted to visibly marked, non-clickable source labels: 304
- Unique missing hyperlink destinations: 223
- Unique destinations mapped to existing archive files: 22
- Unique destinations still unrecovered: 201
- Missing portrait image replaced with an explicit unavailable-image notice: 1
- Remaining missing local href/src targets after repair: 0
- Invented destination pages or replacement imagery: 0

See `GOSPEL-LIBRARY-LEGACY-LINK-RECOVERY.md`.

## Legacy archive indexes

The `every-page.html` and `every-file.html` pages were repaired for the GitHub Pages project subdirectory. Verified absolute-root links were made relative; existing source files were linked by actual repository paths; unavailable links were retained as non-clickable labels; missing images and linked assets were marked unavailable rather than replaced with invented content.

- `every-page.html`: 31 local references repaired/project-relativised; 226 hyperlinks marked unavailable; 1 image placeholder; 1 missing linked asset removed and recorded.
- `every-file.html`: 44 local references repaired/project-relativised; 280 hyperlinks marked unavailable; 1 image placeholder; 1 missing linked asset removed and recorded.
- Both pages have zero missing local href/src targets in the committed tree.

See `LEGACY-ARCHIVE-INDEX-LINK-RECOVERY.md`.

## CSS and asset checks

- `gods-witness-remains/reconstructed/style.css`: 0 CSS `url()` references; 0 missing.
- `gods-witness-remains/bulk-import/mirror.css`: 0 CSS `url()` references; 0 missing.
- HTML image/script/stylesheet references are included in the targeted page checks above.
- Missing legacy images are explicitly marked unavailable; no unrelated image was substituted.

## Publication payload

Latest prepared Pages branch commit at report time: `6ec6034b5df51398e2aed9f573381a0fa4a1a8b3`.

- Pages branch tracked files: 1,310 (including workflow files).
- Website artifact excludes `.github/`: 1,309 files.
- Website artifact size: 262,193,409 bytes.

## Limits

These are source-tree path and repository-tree checks, not browser-rendering, mobile/desktop, external-URL HTTP-response or deployed-site tests. The full bookstore raw-file paths were compared to the books repository tree; external CDN delivery and actual download behavior have not been browser-tested. GitHub Pages deployment is separately tracked in `GITHUB-PAGES-DEPLOYMENT-STATUS.md`.
