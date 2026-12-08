# Publication and Documentary Archive Inventory — 8 December 2026

## Scope and source
This derivative inventory is built from the public machine-readable index `archive-index.json` in https://github.com/wezzo72/Barrandodger (manifest inventory date 4 October 2026). It contains one row per unique complete PDF in that index. The source index reports 3,215 unique complete PDFs and records Git blob identifiers, file sizes, keyword path categories, and repository locations.

A separate spiritual catalogue is derived from `tabs/spiritual-prophetic-index.html`, which contains 32 named entries. Website navigation sections are retained but are not counted as separate publications.

## Duplicate detection
1. Exact duplicate bytes are deduplicated using the source Git blob identifier; a single row can list multiple repository paths.
2. A normalized-filename group is provided only as a candidate duplicate signal. It is not proof of identical content.
3. Different Git blob identifiers remain separate records even if filenames are similar.
4. PDFs of 500 bytes or fewer are excluded from the 3,215 complete-PDF index and are counted separately in the source manifest as stubs.
5. Mirrors, forks, and repeated repository locations do not receive a second publication value.

## Individual cost allocation
The CSV assigns a preliminary per-item cataloguing and preservation replacement allowance, not an intellectual-property market value, royalty estimate, sale price, damages figure, or certified valuation. Rates are transparent working assumptions:
- Gospel / collected spiritual volume: A$90
- Prophetic writing: A$90
- Essay / research publication: A$70
- Forensic / analytical report: A$65
- Legal / procedural document: A$25
- Official / government source record: A$15
- Correspondence / communication: A$12
- Statement / testimony: A$25
- Unclassified PDF pending review: A$12

Each PDF receives one primary class by precedence, so overlapping source path tags do not cause multiple charges. These allowances represent basic identification, metadata capture, source-location recording and first-pass preservation handling only. They do not include OCR, transcription, legal review, substantive research, editorial development, rights clearance, page-by-page quality control, or recreation of the original work.

## Limitations
The source inventory is dated 4 October 2026, not a live recount on 8 December 2026. The filename/path categories are not content verification. The inventory does not independently establish authorship, originality, copyright ownership, publication status, completeness, page count, condition, commercial demand, revenue, readership, or the truth of claims in any document. These fields require individual review and, where necessary, external bibliographic and rights verification.

## Primary sources
- https://github.com/wezzo72/Barrandodger/blob/main/archive-index.json
- https://github.com/wezzo72/Barrandodger/blob/main/archive-manifest.json
- https://github.com/wezzo72/Barrandodger/blob/main/dataset-methodology.html
- https://github.com/wezzo72/Barrandodger/blob/main/tabs/spiritual-prophetic-index.html
- https://github.com/wezzo72/Barrandodger/blob/main/gospels-prophetic.html

## Relationship to the A$290,000 preliminary scenario
The per-item allowances in the CSV must not be added to the A$290,000 scenario as though they were separate IP values. They are a narrow archive-handling cost schedule intended to improve the evidence base and prevent double counting. A publication-by-publication IP valuation requires content inspection, page/word counts, edition relationships, rights evidence, comparable publishing data, and a documented valuation premise.
