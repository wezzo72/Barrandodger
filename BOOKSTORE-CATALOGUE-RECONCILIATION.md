# Bookstore catalogue reconciliation — 27 December 2026

## Separate books repository inventory

- Tracked files: 1635
- PDFs: 0
- EPUBs: 0
- Images: 0
- Other files: 1635

## Verified typeset editions

The books repository's own `index.html` lists 12 typeset editions. Each of those 12 entries has a PDF, EPUB and cover file that exists in the repository's recursive Git tree. The reconstructed bookstore now presents those 12 editions with direct links to the exact repository files. The files have not been copied or modified.

See `BOOKSTORE-VERIFIED-TYPESET-EDITION-REGISTER.csv` for the exact file paths.

## Reconciliation of the 138 captured Grok catalogue entries

The 138 captured catalogue titles were compared with the PDF and EPUB filenames after normalising case, punctuation, separators and publication ID prefixes. A filename was listed as a candidate when the normalised title and filename contained one another.

- Captured catalogue entries: 138
- Entries with at least one filename candidate: 51
- Entries with no filename candidate: 87
- Entries individually confirmed as the same edition as a captured Grok card: 0 by document-content comparison.
- One-to-one reconciliation: not established; broad titles can match multiple editions and repeated cards can share candidates.

The row-by-row filename candidates are in `BOOKSTORE-CATALOGUE-RECONCILIATION.csv`. These are candidate matches, not verified identity claims.

## Access correction

The captured catalogue's per-title search links now target the actual `wezzo72/witness-remains-books` repository rather than the main Barrandodger repository. The 12 source-indexed typeset editions have direct PDF/EPUB links. Other candidate entries remain searches until their edition identity is established.

## Remaining work

Manually compare the 51 candidate matches against title pages/metadata and the captured Grok card descriptions before assigning further direct PDF/EPUB links. The original Grok-specific download/read URLs, covers and descriptions have not all been recovered.
