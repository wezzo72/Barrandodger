# Preservation work — 14 December 2026

This directory records the current discovery and preservation work across the connected Dropbox and Gmail sources.

## Published indexes

- [Dropbox and Gmail discovery index](2026-12-14-dropbox-gmail-discovery-index.md) — initial scope, candidate classes, duplicate controls and incomplete-scan status.
- [Expanded Dropbox title-search catalogue](2026-12-14-expanded-dropbox-title-search-catalogue.md) — returned Dropbox title-search candidates for Gospel/prophetic, forensic, academic, essay, government and financial subject areas. Search hits are not unique-work totals.
- [Gmail PDF preservation export manifest](2026-12-14-gmail-pdf-preservation-export.md) — initial 11-file subset.
- [Expanded Gmail PDF export](2026-12-14-expanded-gmail-pdf-export.md) — 28 distinct PDFs / 3,324 pages in the expanded local ZIP, with SHA-256 hashes.
- [Dropbox financial, contract and research candidates](2026-12-14-dropbox-financial-contract-research-candidates.md) — title-search leads for bank/financial material, leases, contracts, academic and forensic works.

## Actual binary files

The Gmail PDF originals are preserved in the conversation's downloadable bundle:
`gmail-preservation-export-2026-12-14.zip`

The ZIP is not stored in this GitHub repository. The current GitHub connector workflow permits text manifests and Git object operations but does not provide a direct filesystem-to-GitHub binary handoff for this multi-megabyte bundle. No binary GitHub upload is claimed.

## Current limits

- Dropbox recursive listing remains incomplete; a fresh traversal is required after an invalidated cursor. Dropbox search has located many more candidate files, but not all have been read and assessed.
- Gmail's PDF query estimates 201+ matching threads. The full set has not yet been paginated and all messages/attachments inspected.
- The 130 paths in the government consolidation Paper index are unverified candidate matches, not 130 certified official records.
- SHA-256 deduplication has been completed for the 11 PDFs in the local Gmail export only. Dropbox and GitHub corpus-wide binary deduplication has not been completed.
- Source files in Dropbox and Gmail have not been modified or deleted.
