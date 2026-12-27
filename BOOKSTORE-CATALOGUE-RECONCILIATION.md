# Bookstore catalogue reconciliation — 27 December 2026

## Scope and inventory

- Reconstructed bookstore entries inspected: 138
- Separate books repository tracked files: 1635
- PDF files: 422
- EPUB files: 417
- Image files: 795
- Other files: 1

## Reconciliation method and results

The 138 captured catalogue titles were compared with the PDF and EPUB filenames in the separate repository after normalising case, punctuation, separators and publication ID prefixes. A filename was listed as a candidate when the normalised title and filename contained one another.

- Entries with at least one filename candidate: 51
- Entries with no filename candidate: 87
- Entries verified as the same edition by document-content comparison: 0 (no document-content comparison was performed).
- One-to-one catalogue reconciliation: not established; broad titles can match multiple editions and repeated catalogue cards can share candidates.

This is a filename-based candidate search, not proof that a file is the catalogue edition or that the original Grok download URL has been recovered. Row-by-row candidate paths are recorded in `BOOKSTORE-CATALOGUE-RECONCILIATION.csv`.

## Access correction

The bookstore's per-title repository search links now target `wezzo72/witness-remains-books`, not the main Barrandodger repository. These remain search links and are not represented as verified direct file matches. The books repository itself was not modified.

## Remaining work

Compare each candidate file's title page/metadata and edition against its corresponding catalogue entry before assigning a direct PDF or EPUB link. The original catalogue descriptions, covers and Grok-specific download/read URLs have not all been recovered.
