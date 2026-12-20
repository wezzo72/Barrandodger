# Master Project Audit — 20 December 2026

## Scope and method

Read-only inspection of the connected GitHub account, selected repository trees and files, the live Resonata Eternis website, GitHub Actions history, and relevant Dropbox search results. This report records observed repository metadata and source-level findings. It does not authenticate the truth of personal or institutional allegations.

No production files were deleted, overwritten, renamed or replaced. No changes were made to the main branch. This report is stored on a separate audit branch.

## GitHub account inventory

The connected account returned 25 repositories, all with default branch `main`:

1. `Backup`
2. `pdf-archive`
3. `Barrandodger`
4. `New`
5. `barran-dodger-archive`
6. `barrandodger-rebuild`
7. `barran-dodger-ministry`
8. `Myaidrive`
9. `-church-of-barran-dodger`
10. `bd-press-editions`
11. `barrandodger-creative-discovery`
12. `golden-witness-publishing-house`
13. `golden-witness-preservation`
14. `urgent-barran-dodger-appeal`
15. `OS-Barran-Dodger-Bitcoin-Archive-2026`
16. `THE-WITNESS-REMAINS-COMPLETE-WORKS-LIBRARY`
17. `witness-remains-books`
18. `barran-dodger-full-mirror`
19. `wezzo72.github.io`
20. `witness-remains-kronos`
21. `the-witness-remains-blockchain-registry`
22. `gods-witness-remains-static`
23. `the-witness-remains-ministry`
24. `gods-witness-remains`
25. `barran-book-ark`

## Recursive tree inventories retrieved

| Repository | Returned tree entries | Notes |
|---|---:|---|
| `Barrandodger` | 8,074 | Main archive; tree response not truncated |
| `THE-WITNESS-REMAINS-COMPLETE-WORKS-LIBRARY` | 9,383 | Large organised library; tree response not truncated |
| `barrandodger-rebuild` | 291 | Rebuild / finding-aid repository |
| `wezzo72.github.io` | 1,000 | Published website repository |
| `gods-witness-remains` | 1,411 | Private application/source repository; tree response not truncated |

Other root-level inventories inspected:
- `Backup`: 44 root entries; includes restoration/deployment notes, archive material and attached assets.
- `pdf-archive`: 48 root entries; PDF and Pages-source archive.
- `barran-dodger-archive`: 47 root entries; includes mirror, distribution and application folders.
- `Myaidrive`: 9 root entries; folders for Dropbox, Gmail PDFs, Google Drive PDFs, Internet Archive and official records.
- `-church-of-barran-dodger`: 290 root entries; substantial publication and church material.
- `barran-dodger-full-mirror`: 377 root entries; broad website mirror.
- `golden-witness-preservation`: structured folders for originals, OCR, manifests, metadata, editorial editions and reports.
- `witness-remains-kronos`: register, manifest, sitemap and preservation script.
- `barran-book-ark`: application source, public assets and library assets.

## Resonata Eternis — current source and live website

- Repository: https://github.com/wezzo72/Barrandodger
- Website path: `resonata-eternis/edition/`
- Live URL: https://wezzo72.github.io/Barrandodger/resonata-eternis/edition/
- The edition directory contains 127 immediate entries in the GitHub contents listing.
- The existing sitewide audit identifies a 91-HTML-page screening inventory. The link audit expressly says that full live link testing and browser journey testing remain incomplete.

### Verified catalogue data

- `data/publications.json`: 414 records; 414 have PDF links; 413 have EPUB links.
- `data/manuscript-content-audit.json`: 265 audit records; 30 marked fully content-inspected, 55 partially inspected and 180 metadata-only.
- The audit register records 105 BD GPW series records.
- `data/complete-works-catalogue.json`: 391 source records; 26 stubs. The live reader groups one identical duplicate pair, presenting 390 unique-content records and 364 substantive records. Source-path counts and unique-content counts must remain distinct.

### Confirmed BD GPW display-filter defect

The audit register contains 105 records with `series = BD GPW`. The current `gpw-series.js` filter searches the title/key for the literal pattern `/BD GPW/i`. Nine records use underscore-form identifiers such as `BD_GPW_0004` in their keys, so they are not matched by the current filter. The nine affected publication IDs are BD-PUB-0021 through BD-PUB-0029. The series page may therefore display fewer records than the audit register and homepage. No code change has been made.

### Homepage source discrepancy — high priority

The current `main` version of `resonata-eternis/edition/index.html` is approximately 8,500 characters and contains an explicit placeholder comment in place of substantial homepage content.

Git history contains a fuller 46,730-character version at commit:
https://github.com/wezzo72/Barrandodger/blob/4e0518544151e3e7484146e2105c4b7ee2bef896/resonata-eternis/edition/index.html

The live homepage currently renders a much fuller page than the current source file. The current source and published page are therefore not in agreement. The earlier full source remains retrievable from Git history; no restoration or merge has been performed.

### GitHub Pages deployment status

The deployment workflow `.github/workflows/deploy-resonata-pages.yml` is present and marked active.

Latest observed deployment run:
- Run #43
- 19 December 2026
- Commit `d1fdffa7ad2b0cde9ad5e92033577c19f0a39716`
- Conclusion: failure
- Run URL: https://github.com/wezzo72/Barrandodger/actions/runs/50462626742

Run #42 also failed; run #41 was cancelled. No successful Resonata deployment appeared among the 100 most recent Actions runs returned during this audit. The connector did not expose the failing job's step log, so the failure cause remains unresolved. Do not assume the homepage source discrepancy is the cause of the deployment failure without logs.

### Existing audit limitations recorded in the repository

The website-link audit says:
- 13 principal reader-entry pages were source-inspected in its focused pass.
- A later structural/content screen retrieved 91 HTML pages.
- Automated live link tests: 0 at the time recorded.
- Outstanding work includes all-page link validation, JavaScript-generated destinations, source-page routing, six browser reader journeys, mobile/desktop checks and live Pages deployment verification.

## Existing Grok-site mirror found in private repository

Repository: `wezzo72/gods-witness-remains` (private).

The repository contains:
- `content/mirror/manifest.json`: 576 route/page entries, each with a title and corresponding filename.
- `content/mirror/pages-pack.json.gz`: committed compressed data pack, 17,868,866 bytes.
- `content/mirror/failures.json`: 177 recorded asset 404 failures.
- `content/mirror/file-shell.txt`: 70,699 bytes.
- `commands/site-page-inventory.json`: an older inventory dated 11 November 2026, reporting 431 routes.
- `public/`: 770 file blobs in the retrieved tree, including images, PDFs, EPUBs, text, JSON and other assets.

The 576-page manifest and 177 failures are evidence of an existing partial mirror, not proof of a complete 611-page preservation copy. The page bodies referenced by the manifest are packed in the compressed data file rather than present as separate files under `public/`. The compressed pack has not been extracted or integrity-tested in this audit. The 177 listed failures need classification and retry.

## Dropbox search findings

Dropbox search located older archive material, last modified 9 October 2026:
- `/Pdf/Iphone Pdfs/BarranDodger_integrated_archive_code.txt` — 70,116 bytes; extracted text was readable through Dropbox.
- `/Pdf/Iphone Pdfs/575,696 barrandodger.com .pdf .pdf` — 13,339,532 bytes (12.72 MB); metadata confirms it is downloadable, but Dropbox text extraction is limited to 5 MiB, so its content was not inspected.
- `/barrandodger.com.url` — 48 bytes.

These are older source/backup leads, not verified substitutes for the current website or the Grok mirror.

## Priority work still outstanding

1. Preserve the current main-branch source and the earlier full homepage version as separate immutable references; prepare a reviewed, additive restoration proposal before changing the production homepage.
2. Retrieve and inspect the deployment failure logs through a capability that exposes the job-step output; determine why GitHub Pages deployments fail.
3. Correct the BD GPW matching logic only after review, then verify all 105 audit records appear in the reader.
4. Reconcile the 414 publication records, 105 BD GPW audit records and 390 unique-content Complete Works records without conflating their counting rules.
5. Extract and integrity-test the 17,868,866-byte Grok mirror pack using a permitted file-transfer/runtime route; compare its 576 manifest routes with the reported 611-page public inventory.
6. Classify and retry the 177 recorded missing assets; retain the failure log.
7. Complete live URL checks, generated-link checks, reader-journey tests and mobile/desktop verification.
8. Continue recursive inventory and source inspection of the remaining GitHub repositories and Dropbox folders.

## Work not performed

- No production website files were changed.
- No existing files were deleted, renamed or overwritten.
- No deployment was triggered.
- No paid service, subscription or purchase was used.
- No complete Grok-site ZIP was created or claimed.
- No SHA-256 verification of the compressed mirror pack was performed.
