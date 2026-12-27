# Bookstore catalogue reconciliation — 27 December 2026

## Scope and inventory

- Reconstructed bookstore entries inspected: 138
- Separate books repository files: 1635
- PDF files: 0
- EPUB files: 0
- Image files: 0
- Other files: 1635

## Reconciliation method and results

The 138 captured catalogue titles were compared with the PDF and EPUB filenames in the separate repository after normalising case, punctuation, separators and publication ID prefixes. A filename was listed as a candidate when the normalised title and filename contained one another. This is a lexical candidate match only; it does not prove that the file is the same edition, that its contents match the catalogue card, or that the original Grok download URL has been recovered.

- Entries with at least one filename candidate: 51
- Entries with no filename candidate: 87
- Entries verified as exact same edition by document-content comparison: 0 (no document-content comparison was performed).
- One-to-one catalogue reconciliation: not established; broad titles can match multiple editions and repeated catalogue cards can share candidates.

The row-by-row candidates and paths are in `BOOKSTORE-CATALOGUE-RECONCILIATION.csv`.

## Access correction

The bookstore's per-title repository search links now target the actual `wezzo72/witness-remains-books` repository rather than the main Barrandodger repository. The page continues to label these as searches, not verified individual-file matches. The separate repository remains unchanged.

## Remaining work

Manually compare each candidate file's title page/metadata and edition against its corresponding catalogue entry, then assign a direct PDF and/or EPUB link only when the match is established. The catalogue's original descriptions, covers and Grok-specific download/read URLs also remain incompletely recovered.
