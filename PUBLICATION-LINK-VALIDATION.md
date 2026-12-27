# Publication link-validation report

Date: 27 December 2026
Branch checked: `pages-free-branch-root-2026-12-27`

## Method

A static check inspected `href` and `src` attributes in the seven key HTML pages below. External URLs, mailto/tel/data/javascript URLs and fragment-only links were excluded. Local URL paths were URL-decoded and resolved relative to each page; the result was compared with the committed publication tree. This is a source-level file-existence check, not a browser-rendering or HTTP-status test.

## Results

| Page | Local references checked | Missing targets |
|---|---:|---:|
| `index.html` | 10 | 0 |
| `gods-witness-remains/reconstructed/book-store.html` | 13 | 0 |
| `gods-witness-remains/reconstructed/complete-works-library.html` | 4 | 0 |
| `gods-witness-remains/reconstructed/pdf-archive.html` | 12 | 0 |
| `archive-catalogue.html` | 1 | 0 |
| `site-mirror/index.html` | 491 | 0 |
| `gods-witness-remains/bulk-import/gospel-library.html` | 350 | 332 |

## Interpretation

The reconstructed homepage, bookstore, complete-works library, PDF archive, archive catalogue and historical snapshot index passed this local target check. The old bulk-import Gospel Library page retains many absolute-root links from its earlier website structure. Its stylesheet and principal navigation links were repaired where verified destinations existed. A further 332 local references on that legacy page still point to routes or assets not present in this reconstructed publication tree. They are not silently represented as recovered; they remain in the recovery register for source reconciliation.

## Limits

This check does not validate every one of the 1,294 published files, browser execution, responsive layout, CSS `url()` references, `srcset`, external URLs, downloadable response headers, or the live Pages deployment. It does not certify the original Grok export as complete.
