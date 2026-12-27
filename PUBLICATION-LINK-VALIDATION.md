# Publication link-validation report — 27 December 2026

## Gospel Library remediation

The previous validation found 332 missing local references (224 unique destinations) in `gods-witness-remains/bulk-import/gospel-library.html`. Verified destinations were repaired using exact files found in the migration archive; unresolved destinations were converted to non-clickable labels preserving the original link text and marked as unrecovered.

- References repaired: 27
- References marked unrecovered: 304
- Unique unrecovered destinations: 201
- Invented destination pages: 0

See `GOSPEL-LIBRARY-LEGACY-LINK-RECOVERY.md` for the full route-by-route register.

## Scope limitations

This is a targeted source-level repair. It does not establish successful browser rendering, all CSS/JS asset availability, external URL health, or deployed-site HTTP status. A full recursive validation across all published HTML documents remains outstanding.
