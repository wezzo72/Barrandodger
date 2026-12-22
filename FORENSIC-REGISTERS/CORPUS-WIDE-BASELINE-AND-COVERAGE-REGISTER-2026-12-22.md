# CORPUS-WIDE BASELINE AND COVERAGE REGISTER
**Prepared:** 22 December 2026  
**Source inventory date:** 4 October 2026  
**Status:** Baseline reconstruction from the repository's published machine-readable inventory; not a fresh live recount of every Git tree.

## 1. Executive finding

The 32-item spiritual/prophetic catalogue is only a narrow sub-catalogue. It is not a defensible representation of the documentary estate. The wider published archive index contains **3,215 unique complete PDFs** (each larger than 500 bytes), representing **7,329 complete-PDF path instances** across repositories. It separately records **452 unique stub PDFs** (500 bytes or fewer), and **2,672 stub path instances**. The overall PDF count is **3,667 unique PDF blobs** and **10,001 PDF path instances**, including mirrors.

The 3,215 complete-PDF records in `archive-index.json` were parsed directly for this baseline. The index contains 3,215 rows. This confirms the internal row count of that index; it does not independently reproduce the original Git-tree crawl from the eight repositories.

## 2. Corpus scale

The 4 October 2026 manifest reports:

- 3,215 unique complete PDFs (>500 bytes).
- 3,667 unique PDF blobs of all sizes, including stubs.
- 452 unique stub PDFs (≤500 bytes).
- 10,001 PDF file instances, including mirrors.
- 7,329 complete-PDF instances and 2,672 stub-PDF instances.
- 21,211 archive-path file instances, excluding node_modules.
- 8,822 unique archive-path blobs.
- 24,954 node_modules instances excluded from the archive-path totals.
- Eight repositories containing files; three additional repositories examined and found empty.
- 2,655 lines in the principal SHA256SUMS file, representing 2,569 distinct hash strings; a separate sweep list records 68 SHA-256 strings.
- Three OpenTimestamps files located in the inventory.

The complete-PDF index records an aggregate listed file size of **6,786,260,662 bytes** (approximately 6.79 GB decimal) across its 3,215 unique complete-PDF records. This is a sum of indexed sizes, not a statement about current downloadable storage or total repository storage.

## 3. Eight repositories in the source manifest

The manifest identifies these repositories and their PDF path counts:

| Repository | PDF instances | Unique PDF blobs | Unique complete-PDF blobs |
|---|---:|---:|---:|
| drbarrandodger/Barrandodger | 48 | 48 | 48 |
| drbarrandodger/New-github-barran-dodger-website- | 531 | 530 | 530 |
| drbarrandodger/barran-dodger-archive | 1,335 | 513 | 64 |
| wezzo72/Backup | 631 | 613 | 613 |
| wezzo72/Barrandodger | 2,840 | 2,603 | 2,564 |
| wezzo72/barran-dodger-archive | 3,674 | 2,706 | 2,254 |
| wezzo72/barrandodger-rebuild | 661 | 661 | 661 |
| wezzo72/pdf-archive | 281 | 249 | 249 |

The repository-level unique counts overlap across repositories and must not be added to obtain the cross-repository unique total. The manifest's cross-repository deduplication is based on Git blob identifiers.

## 4. Path-keyword classification of the 3,215 complete PDFs

The manifest assigns overlapping path-keyword categories:

- No path keyword: 1,693.
- Correspondence path: 512.
- Forensic path: 437.
- Official/government path: 410.
- Statement/testimony path: 211.
- Prophetic path: 65.
- Gospel path: 62.
- Legal path: 45.
- Essay path: 43.

These categories overlap and are derived from path/filename keywords. They are not mutually exclusive, do not sum to 3,215, and do not establish the content, official status, authenticity, truth, legal significance or evidentiary weight of any file. The 1,693 'no path keyword' records are not an absence of content; they are records not classified by those path terms.

## 5. Other indexed file types

The manifest also records non-PDF archive-path instances:

| Type | Path instances | Unique blobs |
|---|---:|---:|
| HTML | 2,664 | 1,860 |
| TXT | 1,811 | 904 |
| Markdown | 92 | 65 |
| JSON | 97 | 49 |
| CSV | 2 | 2 |
| OpenTimestamps (.ots) | 3 | 3 |
| JPG | 73 | 51 |
| JPEG | 210 | 71 |
| PNG | 4,331 | 1,038 |
| Pages | 13 | 12 |

This demonstrates why a PDF-only examination is insufficient: the archive also contains indexes, HTML pages, text, structured data, images, timestamp files and supporting material. These records may supply context, chronology, relationships, source links or preservation evidence.

## 6. Source files directly inspected for this baseline

1. `archive-index.json` — 1,679,768 characters returned by GitHub fetch; parsed as JSON; 3,215 records. Current Git blob SHA: `49b1e4a7ce82d368a2ae0c1d22bef6aa6fb1d12d`.
2. `archive-manifest.json` — parsed as JSON. Current Git blob SHA: `17c8a4a1b795cea26e34b954583b6c06b6c73e8c`.
3. `DATASET_CHANGELOG.md` — current Git blob SHA: `ad17690337bff18be85211a12e7b3ef2156e4522`.
4. `dataset-methodology.html` — current Git blob SHA: `ca2ddadf4189f96ae1a2528356fcd2bb48f6084f`.
5. `valuation/INVENTORY-METHODOLOGY-2026-12-08.md` — current Git blob SHA: `f075806aedad4ffb59b6ef4cf7b4b418568cae97`.

The JSON index and manifest were fetched from the public repository default branch during this examination. The index was parsed and aggregate counts were independently calculated from its rows and location arrays. No PDF bodies were downloaded or opened as part of this corpus-baseline step.

## 7. Internal consistency issue requiring reconciliation

The current `DATASET_CHANGELOG.md` reports **21,197 archive-path file instances** and **8,819 unique archive-path blobs**. The current `archive-manifest.json` reports **21,211** and **8,822**, respectively. The manifest's PDF totals and the parsed index row count are internally consistent at 3,215 unique complete PDFs and 10,001 PDF instances, but the two archive-path totals differ by 14 instances and 3 unique blobs.

This discrepancy is preserved, not silently corrected. The next reconciliation must inspect the exact source commit, generation inputs, build version and repository trees used for each file. Until resolved, cite the manifest figures as manifest-reported and record the changelog figures as a conflicting published snapshot.

## 8. What this baseline establishes — and what it does not

It establishes that the selected 32-item catalogue is a small and unrepresentative slice of a much larger indexed collection. It establishes the counts and classifications stated in the 4 October 2026 manifest and confirms that the machine-readable index contains 3,215 rows. It identifies the eight repositories, file-type breadth, repository path multiplicity, recorded checksum lists and timestamp-file count.

It does **not** establish that every PDF has been downloaded, opened, OCR-processed, read, authenticated, or independently hashed. It does not establish authorship, original creation dates, legal admissibility, truth of contents, ownership, completeness, readership or Bitcoin anchoring. A Git blob identifier is not a SHA-256 digest. A recorded SHA-256 list has not been recomputed merely because it exists. An OpenTimestamps file is not Bitcoin confirmation unless its exact digest and proof are independently verified through the timestamp chain.

## 9. Corpus-wide examination plan

**Workstream A — Freeze and reconcile the inventory.** Preserve the exact manifest and index versions, record their blob IDs, obtain the source commit/tree identifiers for all eight repositories, re-enumerate current default-branch trees, and reconcile the 14-instance/3-blob discrepancy. Record the three empty repositories and all exclusions.

**Workstream B — Build the master file register.** Create one row per repository path instance, linked to one deduplicated content object. Retain every path, owner, repository, branch/ref, Git blob ID, byte size, extension, source URL and retrieval status. Do not collapse distinct versions merely because filenames are similar.

**Workstream C — Establish identity and version groups.** Recompute SHA-256 from retrieved bytes at scale. Compare with Git blob IDs, existing SHA256SUMS entries and other mirrors. Separate exact-byte duplicates, different-byte versions, renamed copies, stubs, LFS pointers, inaccessible files and corrupt/invalid files. Preserve mismatches as separate records.

**Workstream D — Extract and classify content.** Process PDFs in batches with text extraction and OCR where needed; capture page counts, text-extraction status, language, title, named entities, dates, organisations, source references and document type. Process HTML, TXT, Markdown, JSON, CSV and images as first-class records, not peripheral attachments. Maintain source-file and extracted-text hashes.

**Workstream E — Build documentary relationships and chronology.** Link correspondence to attachments, submissions to acknowledgements and decisions, reports to source records, and editions to their predecessors. Record date type and provenance separately: printed date, metadata date, Git commit date, publication date, receipt date and independently corroborated event date.

**Workstream F — Evidence review.** Apply the classifications Official Record, Documented Fact, Author Testimony, Author Allegation, Inference and Unverified. Record exact supporting passages and page references, corroboration, contradictions, provenance gaps and what would resolve each issue. A filename or path label is never treated as a finding.

**Workstream G — Preservation verification.** Recompute file hashes, test each .ots receipt against its exact file digest, verify timestamp proofs and Bitcoin inclusion independently, and distinguish recorded, submitted, pending, verified and failed states.

**Workstream H — Coverage and quality control.** Publish counts of files inventoried, bytes retrieved, PDFs opened, pages extracted, OCR pages, records sampled, records fully reviewed, inaccessible files, failed extractions, duplicates, version groups and unresolved discrepancies. Every report must show its denominator and completion percentage. No sample is to be described as a complete examination.

## 10. Immediate next sequence

1. Reconcile the manifest/changelog discrepancy and preserve the source snapshots.
2. Generate a path-instance-level register from all eight repository trees, rather than relying only on the deduplicated PDF index.
3. Verify the existing 2,655-line SHA256SUMS file against actual bytes, beginning with files that can be fetched reliably and recording coverage.
4. Expand to the remaining 3,215-PDF corpus in reproducible batches; retain per-file outcomes and extraction logs.
5. Integrate all non-PDF records and the three timestamp files into the same master evidence model.
6. Only after corpus coverage is established, produce subject-specific reports, including the 32-item spiritual/prophetic catalogue as one subset.

## 11. Primary source paths

- `archive-index.json`
- `archive-manifest.json`
- `DATASET_CHANGELOG.md`
- `dataset-methodology.html`
- `valuation/INVENTORY-METHODOLOGY-2026-12-08.md`
- `SHA256SUMS.txt`
- `finding-aid-all-sources.html`

**Controlling principle:** Preservation first. Examination second. Conclusion last. The corpus, not a selected catalogue, is the denominator.


---

## 12. FIRST CORPUS-WIDE BYTE-VERIFICATION BATCH

The first deterministic batch was taken from rows 1–25 of the 3,215-row unique complete-PDF index, in the index's existing order. For each row, the first listed repository location was retrieved as base64, decoded to bytes, checked for the `%PDF-` signature, and independently assigned a SHA-256 digest. The returned Git blob and byte length were compared with the index record.

**Result: 25 of 25 files retrieved; 25 of 25 PDF signatures present; 25 of 25 Git blob IDs and byte lengths match the source index.** No mismatch or retrieval failure occurred in this batch.

The full path, source repository, byte count, Git blob identifier and SHA-256 digest for each item are in the companion CSV:

[Corpus PDF SHA-256 Verification — Batch 0001 (25 records)](https://github.com/wezzo72/Barrandodger/blob/main/FORENSIC-REGISTERS/CORPUS-PDF-SHA256-BATCH-0001-2026-12-22.csv)

This is the first 25 of 3,215 unique complete-PDF records (0.78% by record count). It is a deterministic index-order batch, not a representative sample. These 25 have been byte-fingerprinted, not yet text-extracted, OCR-processed, read or substantively analysed. No Bitcoin timestamp claim is made.


## 13. SECOND CORPUS-WIDE BYTE-VERIFICATION BATCH

The second deterministic batch covers unique-PDF index records 26–50. All 25 files were retrieved from their first listed repository locations, decoded to bytes, checked for the `%PDF-` signature, and assigned SHA-256 digests. Every retrieved Git blob ID and byte length matched the source index.

**Cumulative result:** 50 of 3,215 unique complete-PDF records have now been retrieved and byte-fingerprinted (1.56%). Across the two batches, 50/50 retrieved files have PDF signatures and 50/50 match the index's Git blob IDs and byte lengths. No retrieval failure or mismatch has occurred in these first two batches.

[Corpus PDF SHA-256 Verification — Batch 0002 (25 records)](https://github.com/wezzo72/Barrandodger/blob/main/FORENSIC-REGISTERS/CORPUS-PDF-SHA256-BATCH-0002-2026-12-22.csv)

The batches follow the index's existing order and are not representative samples. The 50 files have been byte-fingerprinted; they have not yet been text-extracted, OCR-processed, read or substantively reviewed. No Bitcoin timestamp claim is made.


## 14. THIRD CORPUS-WIDE BYTE-VERIFICATION BATCH

Batch 0003 covers unique-PDF index records 51–70 (20 records). All 20 were retrieved as bytes, all had PDF signatures, and all returned Git blob identifiers and byte lengths matched the index. All 20 received computed SHA-256 digests.

[Corpus PDF SHA-256 Verification — Batch 0003 (20 records)](https://github.com/wezzo72/Barrandodger/blob/main/FORENSIC-REGISTERS/CORPUS-PDF-SHA256-BATCH-0003-2026-12-22.csv)

**Cumulative result: 70 of 3,215 unique complete-PDF records retrieved and byte-fingerprinted (2.18%).** Across the three batches, 70/70 returned files had PDF signatures and 70/70 matched the source index's Git blob IDs and byte lengths. These are deterministic index-order batches, not representative samples. Text extraction, OCR and substantive review remain separate workstreams.


## 14. THIRD CORPUS-WIDE BYTE-VERIFICATION BATCH

Batch 0003 covers unique-PDF index records 51–70 (20 records). All 20 were retrieved, PDF-signature checked, and assigned SHA-256 digests. All 20 Git blob identifiers and byte lengths match the index.

[Corpus PDF SHA-256 Verification — Batch 0003 (20 records)](https://github.com/wezzo72/Barrandodger/blob/main/FORENSIC-REGISTERS/CORPUS-PDF-SHA256-BATCH-0003-2026-12-22.csv)

**Cumulative coverage: 70 of 3,215 unique complete PDFs (2.18%).** All 70 retrieved files have PDF signatures and match the index Git blob and byte-length records. This remains byte-level verification, not content review, OCR, provenance authentication or confirmation of blockchain timestamps.
