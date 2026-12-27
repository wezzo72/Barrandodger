# Publication link-validation report — 27 December 2026

## Gospel Library remediation

The previous check reported 332 missing local references: 331 local hyperlinks and one portrait image. The 331 hyperlinks represented 223 unique missing destinations.

- Hyperlink references repaired to verified existing files: 27
- Hyperlink references converted to visibly marked, non-clickable source labels: 304
- Unique missing hyperlink destinations: 223
- Unique destinations now mapped to existing archive files: 22
- Unique destinations still unrecovered: 201
- Missing portrait image replaced with an explicit unavailable-image notice: 1
- Remaining missing local href/src references in the remediated Gospel Library page: 0
- Invented destination pages or replacement imagery: 0

See `GOSPEL-LIBRARY-LEGACY-LINK-RECOVERY.md` for the route-by-route register. The portrait was not replaced with an unrelated image.

## Bookstore reconciliation

The 138 captured bookstore entries were compared against 839 PDF/EPUB files in the separate books repository. 51 entries have filename candidates and 87 have no filename candidate. No catalogue edition has been verified by document-content comparison. See `BOOKSTORE-CATALOGUE-RECONCILIATION.md` and its CSV.

## Scope limitations

The Gospel Library check is a source-level href/src validation. It does not establish successful browser rendering, all CSS/JS asset availability, external URL health, or deployed-site HTTP status. A full recursive validation across all published HTML documents remains outstanding.
