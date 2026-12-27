# Publication link-validation report — 27 December 2026

## Targeted HTML reference checks

The following pages were checked by inspecting all `href` and `src` attributes, resolving local paths relative to each page, and comparing the targets with the committed Pages-branch tree. External URLs, mailto/tel/data/javascript URLs and fragment-only references were excluded from local-target checks.

| Page | href/src attributes inspected | Missing local targets |
|---|---:|---:|
| `index.html` | 122 | 0 |
| `gods-witness-remains/reconstructed/book-store.html` | 332 | 0 |
| `gods-witness-remains/reconstructed/complete-works-library.html` | 397 | 0 |
| `gods-witness-remains/reconstructed/pdf-archive.html` | 19 | 0 |
| `archive-catalogue.html` | 5,318 | 0 |
| `site-mirror/index.html` | 491 | 0 |
| `gods-witness-remains/bulk-import/gospel-library.html` | 78 | 0 |
| `gods-witness-remains/reconstructed/index.html` | 114 | 0 |
| `gods-witness-remains/index.html` | 69 | 0 |
| `gods-witness-remains/bulk-import/every-page.html` | 817 | 0 |
| `gods-witness-remains/bulk-import/every-file.html` | 76 | 0 |

## Gospel Library remediation

The prior check identified 332 missing local references: 331 local hyperlinks and one portrait image.

- Hyperlink references repaired to verified existing files: 27
- Hyperlink references converted to visibly marked, non-clickable source labels: 304
- Unique missing hyperlink destinations: 223
- Unique destinations mapped to existing archive files: 22
- Unique destinations still unrecovered: 201
- Missing portrait image replaced with an explicit unavailable-image notice: 1
- Remaining missing local href/src references after repair: 0
- Invented destination pages or replacement imagery: 0

See `GOSPEL-LIBRARY-LEGACY-LINK-RECOVERY.md`.

## Legacy archive indexes

The `every-page.html` and `every-file.html` pages were checked and repaired for the GitHub Pages project subdirectory. Verified absolute-root links were made relative; existing source files were linked by their actual repository paths; unavailable links were retained as non-clickable labels; missing images and linked assets were marked unavailable rather than replaced with invented content.

- `every-page.html`: 31 local references repaired/project-relativised; 226 hyperlinks marked unavailable; 1 image placeholder; 1 missing linked asset removed and recorded.
- `every-file.html`: 44 local references repaired/project-relativised; 280 hyperlinks marked unavailable; 1 image placeholder; 1 missing linked asset removed and recorded.
- Both pages now have zero missing local href/src targets in the committed tree.

See `LEGACY-ARCHIVE-INDEX-LINK-RECOVERY.md`.

## CSS and external book assets

- `gods-witness-remains/reconstructed/style.css`: 0 CSS `url()` references; 0 missing.
- `gods-witness-remains/bulk-import/mirror.css`: 0 CSS `url()` references; 0 missing.
- The bookstore now includes 12 source-indexed typeset editions.
- 36 direct raw-file links (12 PDFs, 12 EPUBs, 12 covers) were checked against the separate books repository's recursive tree; all 36 paths exist.
- No book files were duplicated into the Barrandodger repository.

## Bookstore catalogue reconciliation

The 138 captured bookstore entries were compared against the separate books repository's 839 PDF/EPUB files. 51 entries have filename candidates and 87 have no filename candidate. Separately, the books repository's own catalogue lists 12 typeset editions, each with a PDF, EPUB and cover file confirmed present in the repository tree. No one-to-one identity between the 138 captured Grok cards and the 839 files has been established by document-content comparison. See `BOOKSTORE-CATALOGUE-RECONCILIATION.md` and the two CSV registers.

## Publication payload

The prepared Pages branch currently contains 1,308 tracked files including the deployment workflow. The workflow excludes `.github/` from the Pages artifact, giving 1,307 website files totalling 261,775,751 bytes.

## Limits

These are source-tree path and repository-tree checks, not browser-rendering, mobile/desktop, external-URL HTTP-response or deployed-site tests. A full recursive crawl of all published HTML documents has not been completed. GitHub Pages deployment is tracked separately in `GITHUB-PAGES-DEPLOYMENT-STATUS.md`.
