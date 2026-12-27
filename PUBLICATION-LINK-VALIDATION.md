# Publication link-validation report — 27 December 2026

## Targeted HTML reference checks

Static checks inspected each listed page's local `href` and `src` attributes, resolved paths relative to the page, and compared them with the committed Pages-branch tree. External URLs, mailto/tel/data/javascript URLs and fragment-only references were excluded.

| Page | Local references checked | Missing after repair |
|---|---:|---:|
| `index.html` | 122 | 0 |
| `gods-witness-remains/reconstructed/book-store.html` | 295 | 0 |
| `gods-witness-remains/reconstructed/complete-works-library.html` | 397 | 0 |
| `gods-witness-remains/reconstructed/pdf-archive.html` | 19 | 0 |
| `archive-catalogue.html` | 5,318 | 0 |
| `site-mirror/index.html` | 491 | 0 |
| `gods-witness-remains/bulk-import/gospel-library.html` | 78 | 0 |
| `gods-witness-remains/reconstructed/index.html` | 114 | 0 |
| `gods-witness-remains/index.html` | 69 | 0 |
| `gods-witness-remains/bulk-import/every-page.html` | 817 | 0 |
| `gods-witness-remains/bulk-import/every-file.html` | 76 | 0 |

## Legacy Gospel Library

The previous check identified 332 missing local references: 331 local hyperlinks and one portrait image.

- Hyperlink references repaired to verified existing files: 27
- Hyperlink references converted to visibly marked, non-clickable source labels: 304
- Unique missing hyperlink destinations: 223
- Unique destinations mapped to existing archive files: 22
- Unique destinations still unrecovered: 201
- Missing portrait replaced with an explicit unavailable-image notice: 1
- Missing local href/src references after repair: 0
- Invented destination pages or replacement imagery: 0

See `GOSPEL-LIBRARY-LEGACY-LINK-RECOVERY.md`.

## Legacy archive indexes

The `every-page.html` and `every-file.html` pages were checked and repaired for the GitHub Pages project subdirectory. Verified absolute-root links were made relative; existing source files were linked by their actual repository paths; unavailable links were retained as non-clickable labels; missing images and linked assets were marked unavailable rather than replaced with invented content.

- `every-page.html`: 31 local references repaired/project-relativised; 226 hyperlinks marked unavailable; 1 image placeholder; 1 missing linked asset removed and recorded.
- `every-file.html`: 44 local references repaired/project-relativised; 280 hyperlinks marked unavailable; 1 image placeholder; 1 missing linked asset removed and recorded.
- Both pages now have zero missing local href/src targets in the committed tree.

See `LEGACY-ARCHIVE-INDEX-LINK-RECOVERY.md`.

## CSS and asset checks

The two principal stylesheets inspected were:

- `gods-witness-remains/reconstructed/style.css`: 0 CSS `url()` references; 0 missing.
- `gods-witness-remains/bulk-import/mirror.css`: 0 CSS `url()` references; 0 missing.

HTML image/script/stylesheet references were included in the targeted page checks above. Missing legacy images are explicitly marked unavailable; no unrelated image was substituted.

## Bookstore catalogue reconciliation

The 138 captured bookstore entries were compared against the separate books repository's 839 PDF/EPUB files. 51 entries have filename candidates and 87 have no filename candidate. No entry has been confirmed as the same edition by document-content comparison. The bookstore's search links now point to the correct books repository. See `BOOKSTORE-CATALOGUE-RECONCILIATION.md` and its CSV.

## Limits

These are source-tree path checks, not browser-rendering, mobile/desktop, external-URL, HTTP-response or deployed-site tests. A full recursive crawl of all 1,305 published files has not been completed. GitHub Pages deployment is separately tracked in `GITHUB-PAGES-DEPLOYMENT-STATUS.md`.
