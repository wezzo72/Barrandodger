# Complete books-repository bookstore reconciliation — 27 December 2026

## Source and method

Source repository: https://github.com/wezzo72/witness-remains-books

The repository's recursive Git tree was inspected in full (not just its 12-entry `index.html`). Each PDF and EPUB blob path was extracted. Files were grouped by their `BD-PUB-####` publication ID when present; unnumbered files were grouped by exact normalised filename stem. The repository's own `index.html` supplied authoritative display titles for its 12 listed entries. Other titles are conservatively derived from filenames. No document-content equivalence is claimed where it has not been examined.

## Actual inventory

- Tracked files: 1635
- PDF files: 422
- EPUB files: 417
- Image files: 795
- Other tracked files: 1
- Distinct publication/file groups: 423
- Groups with both PDF and EPUB: 416
- PDF-only groups: 6
- EPUB-only groups: 1
- Groups with exact publication-ID cover filename: 413

## Grouping detail

- Numbered publication IDs: 413; each numbered ID has one PDF and one EPUB.
- Unnumbered filename groups: 10; these are retained as separate file-based entries, with formats paired only where their normalised filename stems match.
- Total PDF/EPUB source files accounted for: 839 (expected 839).

## Bookstore publication

The reconstructed Bookstore now includes a searchable catalogue of all 423 distinct file groups with direct links to every one of the 839 original PDF/EPUB files. Files remain in the source repository and are not duplicated in the website. Exact ID-matched covers are shown for 413 entries. The other 10 entries do not receive an unverified substitute cover.

The original 12 source-indexed editions are included in this complete catalogue, not treated as the entire collection. The separate 138-card captured Grok catalogue remains preserved below as a distinct historical catalogue layer; its individual cards are not falsely equated one-to-one with these repository file groups.

## Reproducible register

See `BOOKSTORE-COMPLETE-REPOSITORY-CATALOGUE.csv` for every title, ID, exact PDF path, EPUB path, cover path and format status. The source repository's own index remains available at https://github.com/wezzo72/witness-remains-books/blob/main/index.html.

## Limits

This is a file inventory and filename/ID grouping, not a full bibliographic or content-level edition audit. Where source filenames are opaque (for example, `BD_GPW_0004`), the original file name is retained as the basis for the display title. Similar titles are not merged without a shared ID or exact filename stem.
