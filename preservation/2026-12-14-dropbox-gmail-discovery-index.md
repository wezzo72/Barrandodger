# Dropbox and Gmail preservation discovery index — 14 December 2026

## Purpose and status

This is a discovery and preservation-control index, not a declaration that the underlying files have all been exported, converted, deduplicated, or transferred. The preservation rule is: **preservation first; examination second; conclusion last**. Original source files must remain unchanged. Each candidate must retain its original Dropbox path or Gmail message/thread provenance, filename, file type, size where available, and a cryptographic hash once the bytes are acquired.

## Discovery completed in this pass

- Dropbox recursive root listing: 52 recursive-list pages were traversed, but the connector returned mixed file/folder pages and the cumulative entry count was not reliably consolidated. A subsequent file-only traversal also remained incomplete. The Dropbox root inventory is therefore still partial; no total file count is asserted. The listing still returned a continuation cursor, so the Dropbox root scan is **not complete**. The recursive listing contains unrelated application assets as well as documents; filename-only filtering is not sufficient to certify completeness.
- Dropbox content search located substantial intellectual and evidence-related source material, including the titles below. Search results are discovery leads, not a deduplicated catalogue.
- A previously created Dropbox Paper index, **Government Records Consolidation — Master Index**, describes 130 unique path matches across government-related subject areas. It expressly says these are unreviewed candidate matches and may include duplicates, user-authored submissions, and narrative documents. It also records that an earlier 111-file bulk copy failed because of insufficient Dropbox quota; no originals were moved or deleted.
- Gmail search for PDF attachments returned an estimated **201** matching threads, with pagination still available. This is an estimate/lower bound, not a count of unique PDF files. Search results include relevant correspondence and authored works, but also routine invoices, delivery failures, image-only attachments, and unrelated PDFs. Threads must be inspected message-by-message before classifying attachments.
- Gmail inspection confirmed at least these relevant PDF attachments:
  - **THE WITNESS REMAINS.pdf** — attached to an email titled “Emergency” dated 9 December 2026.
  - **THE GOSPEL OF RESONANCE ETERNIS — The Beginning — The Creator, the Witness and the Eternal Resonance.pdf.pdf** — attached to the same email.
  - **THE PARADOXICAL INVERSION.pdf** — attached to a Legal Aid CCMS attachment-failure notification dated 13 December 2026; this is an attached source document, not the notification itself.
- Gmail results also surfaced multiple correspondence threads with NDIS Commission, NSW oversight bodies, Legal Aid, and other recipients. A thread or sender alone does not establish that an attachment is an official government record.

## Intellectual / Gospel / prophetic / analytical discovery leads

The following Dropbox source titles were found and are candidates for the first intellectual-work collection. They are not yet certified as unique works; near-identical names and duplicate suffixes must be compared by content and SHA-256.

1. gospel-of-the-witness-who-remained.md — a Gospel-style manuscript dated 8 October 2026; its opening identifies it as a finding aid rather than a court finding or verdict.
2. THE DIGITAL APOCALYPSE OF ADMINISTRATIVE ANNIHILATION .txt — a long forensic/prophetic text. Assertions within it remain authored claims unless independently supported by cited source records.
3. ATHERION WITNESSED. THE GOSPEL COMPLETE-WHO is Barran Dodger.txt — a large Gospel/Enliven Chain compendium; extraction showed some encoding corruption and it needs source-byte preservation and text-quality review.
4. Government conspiracy confirmed - Gross Criminal Negligence and Human Rights Violations  5.pdf — a large PDF report; the title and its claims must be treated as authored content, not as an independent official finding.
5. THE-DOCUMENTARY-TRAP-FINAL-CLEAN-TEXT.txt and related variants — multiple similarly titled versions were found; version comparison is required before counting.
6. THE WITNESS REMAINS - URGENT LEGAL ISSUES — FORENSIC ITEMISED SCHEDULE.txt — a forensic schedule candidate requiring provenance and duplicate review.
7. BRIEF_PLAINTEXT.txt and BRIEF_PLAINTEXT (1).txt — similarly sized versions surfaced; treat as probable duplicate/version pair until hash and content comparison.
8. MASTER_EVIDENCE_REGISTER.txt and MASTER_EVIDENCE_REGISTER (1).txt — similarly sized large files surfaced; not counted twice pending byte-level comparison.
9. Sunday 4th October 2026 — Diary Entry... and duplicate-suffixed variant — diary/narrative material; compare before counting.
10. Better heading .txt — title alone is insufficient to classify; inspect content before inclusion.

## Government / official-record collection

The Government Records Consolidation index reports 130 unique path matches across categories including Comcare, NDIS, Commonwealth and NSW Ombudsman, GIPA/FOI, NSW and Victoria Police, LECC, IBAC, NDIA, OAIC, AAT, NCAT, and government correspondence. These are **candidate paths only**. The index itself warns that the result set includes duplicates, submissions, and narrative documents. Each item must be separated into:
- original government-issued record;
- correspondence received from an agency;
- user-authored submission or complaint;
- third-party record;
- working note or narrative;
- duplicate or superseded version;
- unverified / unresolved item.

The source Paper also reports that a prior attempt to copy 111 candidate files failed due to Dropbox storage quota. No originals were moved or deleted by that attempt.

## Financial and personal material — restricted handling

Bank statements, account records, invoices, agreements, service contracts, and personal correspondence are sensitive. They are **not included in this public index at file level and must not be uploaded to this public repository**. They require a private, access-controlled destination and an itemised manifest that does not expose account numbers, addresses, transaction details, signatures, or other personal data. The user has previously identified a private GitHub repository, wezzo72/barrandodger-creative-discovery, but this index does not claim that sensitive files have been transferred there.

## Gmail attachment review protocol

The Gmail search estimate of 201 matching threads is not a count of 201 unique PDFs. The next extraction pass must:
1. paginate every relevant search query;
2. fetch each matching thread in full metadata mode;
3. enumerate each message's attachments, retaining message ID, thread ID, date, sender, exact filename, MIME type, and part ID;
4. exclude delivery-failure icons and incidental image assets from document counts;
5. extract PDF/document attachments and identify intellectual works, official records, financial records, and unrelated material;
6. hash original bytes and compare against Dropbox and GitHub copies before assigning unique-work counts.

## Transfer and conversion status

No claim is made here that all files have been converted to PDF or copied into GitHub. This pass created a discovery index only. The Dropbox connector's extraction function returns text, not the original binary bytes; the Dropbox temporary download URLs and Gmail attachment file references require a separate byte-transfer and storage workflow. A reliable binary transfer, PDF conversion, SHA-256 deduplication, and private-storage path must be verified before those operations can be certified.

## Expanded catalogues and attachment manifest

Additional Dropbox title-search results are recorded in [the expanded Dropbox title-search catalogue](2026-12-14-expanded-dropbox-title-search-catalogue.md). Gmail PDF attachment occurrences, source dates, page counts, file sizes and SHA-256 checksums are recorded in [the Gmail PDF attachment manifest](2026-12-14-gmail-pdf-attachment-manifest.md). An 11-distinct-PDF Gmail export (six intellectual PDFs and five government/tribunal process or correspondence PDFs) has been assembled in the current ChatGPT working area, with SHA-256 hashes. See [the updated Gmail PDF preservation export manifest](2026-12-14-gmail-pdf-preservation-export.md). The earlier five-file bundle is superseded. The 11 source PDF bytes are available in the conversation's ZIP export; they have not been uploaded to GitHub.

## Audit conclusion

The archive contains substantial intellectual, Gospel/prophetic, analytical, and documentary candidates, but a defensible total of unique completed or substantially complete works cannot yet be stated. The remaining Dropbox listing pages, Gmail attachment pagination, full attachment extraction, byte-level duplicate analysis, and complete classification and export of financial, agreement, bank-statement and personal-document candidates remain outstanding. The user has stated a preference for transparent public preservation; any material containing passwords, authentication tokens or third-party secrets will still be excluded from public release. This index deliberately distinguishes discovered candidates from verified unique works and official records.


## Further work completed after the first index

- A clean Gmail attachment export now contains 28 distinct PDFs across four collections and 3,324 pages. SHA-256 duplicate removal was applied to that 28-file subset. See [the expanded Gmail PDF export manifest](2026-12-14-expanded-gmail-pdf-export.md).
- Selected Gmail threads revealed further authored manuscripts, NDIS plan material, tribunal correspondence, income/account statements, and publisher royalty statements. The expanded export includes the actual PDF bytes in the local ZIP, not merely extracted text.
- Dropbox title searches have also located a larger body of Gospel, prophetic, forensic, academic and essay candidates, plus contract and financial records. See [the financial, contract and research candidate inventory](2026-12-14-dropbox-financial-contract-research-candidates.md).
- A fresh recursive Dropbox traversal was started after an earlier cursor became invalid. Its first eight pages returned 2,811 entries (40 files and 2,771 folders); more pages remain. This is a separate partial traversal and must not be added to the earlier page counter.
- The RNC contract folder paths examined so far contain a Google Books support folder rather than a clearly identifiable signed contract. A contracts folder contains an Artfilms documentary-contract folder path, but the nested folder inspected was empty. Other lease PDFs are present; two scanned PDFs returned no extractable text and require page-image inspection.
