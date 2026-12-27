# Bookstore catalogue reconciliation — superseded summary

The earlier report described 12 editions because it examined only the 12 entries in the books repository's own `index.html`. That index is a featured subset, not the complete repository inventory.

The complete recursive Git-tree audit has now been completed. The bookstore contains a searchable 423-entry catalogue grouped from all 839 PDF and EPUB files in `wezzo72/witness-remains-books`:

- 422 PDFs and 417 EPUBs.
- 416 groups with both formats.
- 6 PDF-only groups.
- 1 EPUB-only group.
- 413 numbered `BD-PUB` groups and 10 unnumbered filename groups.
- 413 exact publication-ID cover matches.
- 1,252 direct external links (839 documents and 413 covers) all matched to actual paths in the source repository tree.

See `BOOKSTORE-COMPLETE-REPOSITORY-RECONCILIATION.md` for the method and `BOOKSTORE-COMPLETE-REPOSITORY-CATALOGUE.csv` for every exact file path.

The original 138 captured Grok catalogue entries remain a separate historical layer. Filename candidates do not prove that a repository file is the exact same edition as an old Grok card; those relationships are not asserted without content-level verification.

The source repository's 12-entry HTML index remains preserved as a featured index only. The complete catalogue is generated from the full recursive file inventory.
