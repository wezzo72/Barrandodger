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

Latest prepared Pages branch website-content commit: `563a505f3f1c2915df58fa885e7c6ac2f03557e6`; latest branch head after documentation updates: `ec935872639a340622e5511d98ad66608f55e72c`.

- Pages branch tracked files: 1,315 (including the workflow and status reports).
- Website artifact excludes `.github/`: 1,314 files.
- Website artifact size: 262,360,246 bytes.

## Limits

These are source-tree path and repository-tree checks, not browser-rendering, mobile/desktop, external-URL HTTP-response or deployed-site tests. The full bookstore raw-file paths were compared to the books repository tree; external CDN delivery and actual download behavior have not been browser-tested. GitHub Pages deployment is separately tracked in `GITHUB-PAGES-DEPLOYMENT-STATUS.md`.


## Resonata Eternis publication-reader completion — 27 December 2026

The separate Resonata Eternis Publication Library now indexes the complete 423-record source-repository catalogue in addition to one pre-existing foundational publication from the main Barrandodger archive.

- Publication Library JSON records: 424 total (423 source-repository records + 1 foundational archive work).
- PDF links: 423 total (422 source-repository PDFs + 1 foundational archive PDF).
- EPUB links: 417 (all 417 source-repository EPUBs).
- Cover links: 415 (413 exact publication-ID covers plus 2 filename-matched covers for unnumbered source records).
- The 10 unnumbered source groups have stable internal catalogue identifiers; their original filenames and source paths are retained. No original publication IDs have been invented or substituted.
- All 1,254 source-repository file URLs (839 PDF/EPUB files plus 415 cover images) were checked against the current recursive Git tree of `wezzo72/witness-remains-books`: zero missing source paths.
- Local href/src checks: homepage 77 references, Reading Room 29, Complete Archive Gateway 47, Publication Library 41; zero missing local targets in each page.

The 423 source-repository records and the additional foundational work are separate populations. The total of 424 reader records must not be described as 424 books from the dedicated books repository.


## Grok source-route map validation

- The reconstructed Grok source-route map identifies 52 named destinations from the live homepage navigation.
- The map contains 63 href/src references; all local references resolve against the committed Pages-branch tree (zero missing local targets).
- The Complete Library & Archive Gateway links to the 52-route map and to the separate 29-page emergency capture directory.
- The route map preserves original Grok URLs where a local page-body capture is not available. This is a route index, not a claim that all 52 page bodies have been captured byte-for-byte.


## Final gateway checks after adding the original live Grok source

- Complete Library & Archive Gateway: 49 href/src references; zero missing local targets.
- Complete Grok Source Route Map: 63 href/src references; zero missing local targets.
- The gateway includes a direct link to the original live source `https://gods-witness-remains.grok.me/`, the reconstructed local homepage, the 52-route map and the emergency capture directory.


## Supplemental publication recovery — 27 December 2026

The publication reader previously loaded only `data/publications.json` (424 records) and did not load the separate `data/supplemental-publications.json` source register. The catalogue JavaScript and publication page have now been updated to include both datasets without counting repeated publication IDs as separate works.

- Primary publication records: 424.
- Supplemental source records inspected: 18.
- Supplemental records sharing an existing primary publication ID: 4 (BD-PUB-0023, BD-PUB-0024, BD-PUB-0025 and BD-PUB-0028); these are retained as related source editions.
- Additional distinct catalogue entries: 14.
- Combined catalogue entries: 438.
- Entries with at least one PDF source: 433.
- Entries with at least one EPUB source: 421.
- Supplemental source-file references retained: 47 (29 PDF, 8 EPUB, 7 HTML, 1 release-page reference, 1 SHA-256 manifest and 1 TXT).
- 61 raw.githubusercontent.com source URLs (47 source-file links plus raw primary source links) were compared with the recursive Git trees of six source repositories: 61 present, zero missing.
- Four additional non-raw source references (release page, release MP4, an existing GitHub Pages reading page and a GitHub blob page) remain linked but were not part of the raw-file tree comparison.
- Two supplemental records have no separate `source_files` array; their original source URLs are retained.
- All alternate editions and source files are displayed as separately labelled links. The catalogue does not treat alternate copies as unique books.

The publication reader now loads both source registers, exposes the supplemental records to search and format filters, retains related alternate editions under their existing publication IDs, and links supplemental entries to their recorded original source page or file. This verifies source-path presence in repository trees, not browser download success or the substantive contents of every file.

Latest catalogue JavaScript commit: `1da61ebbd8d4eca5f95c03299f52a72d76d0463c`.
Latest branch head at time of this report: `1da61ebbd8d4eca5f95c03299f52a72d76d0463c`.

## Downloadable master publication register — 27 December 2026

A CSV master register has been generated from the 424 primary catalogue records and 18 supplemental source records. Four supplemental records share existing publication IDs and are merged into those rows as related editions; 14 additional distinct records are retained. The resulting CSV contains exactly 438 data rows plus one header row and preserves titles, IDs, source repositories, primary PDF/EPUB/cover URLs, reading-page URLs, original source URLs, source paths and supplemental edition references.

- File: `resonata-eternis/edition/data/publications-master-register.csv`
- Size: 220,546 bytes.
- Verified rows: 438 unique catalogue IDs.
- Download link added to the Publication Library and Complete Archive Gateway.
- The JSON source catalogues remain unchanged.

Latest content commit: `21da7f66d73814bf32ba769052dd2e2295dc26d0`.
