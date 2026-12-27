# Publication link-validation report — 27 December 2026

## Gospel Library remediation

The previous check reported 332 missing local references representing 224 unique destinations in `gods-witness-remains/bulk-import/gospel-library.html`. This included 331 missing local hyperlinks and one missing portrait image.

- Verified hyperlink destinations repaired: 27
- Historical hyperlink destinations marked as unrecovered, with visible original text preserved: 304
- Unrecovered unique hyperlink destinations: 223
- Missing portrait image replaced with an explicit unavailable-image notice: 1
- Remaining missing local href/src references in the remediated Gospel Library page: 0
- Invented destination pages or replacement imagery: 0

See `GOSPEL-LIBRARY-LEGACY-LINK-RECOVERY.md` for the route-by-route register. The image is not replaced with an unrelated photograph.

## Bookstore reconciliation

The bookstore's 138 captured title entries were compared with the separate books repository's 839 PDF/EPUB files. 51 entries have lexical filename candidates and 87 have no filename candidate. These are not verified edition matches. See `BOOKSTORE-CATALOGUE-RECONCILIATION.md` and its CSV.

## Scope limitations

The Gospel Library check is a source-level href/src validation. It does not establish successful browser rendering, all CSS/JS asset availability, external URL health, or deployed-site HTTP status. A full recursive validation across all published HTML documents remains outstanding.
