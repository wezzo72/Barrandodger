# All-domain historical sent-mail coverage ledger — maintained 31 December 2026

Mailbox: connected Gmail account. Searches use sent-mail date partitions and no recipient-domain restriction unless explicitly stated. Scope includes government, regulators, disability and health services, police, legal services, ombudsmen, elected representatives, insurers, advocacy organisations and other public institutions.

## Coverage ledger

| Partition | Observed retrieval | Pagination status | Notes |
|---|---:|---|---|
| 2026 annual | Multiple pages in earlier batches; not exhausted | Incomplete | Current recent date windows have been separately checked; cross-batch reconciliation outstanding |
| 2025 annual | 266 thread-summary rows across 6 pages | Exhausted for exact query | 50+50+50+50+50+16; raw rows, not unique agency cases |
| 2024 annual | 288 thread-summary rows across 6 pages | Exhausted for exact query | 50+50+50+50+50+38; thread dates may cross year boundaries |
| 2023 Q4 | 178 thread-summary rows across 4 pages | Exhausted for exact query | One suspicious-content omission reported |
| 2023 Q3 | 506 thread-summary rows across 11 pages | Exhausted for exact query | One suspicious-content omission reported |
| 2023 Q2 | 200 thread-summary rows across pages 1–4 | **Not exhausted** | Page 4 continuation token remains; page 1 reported one SUSPICIOUS_CONTENT omission |
| 2023 Q1 | Not exhausted in this ledger | Outstanding | Search and pagination required |
| 2022 Q4 | 50 rows, page 1 | **Not exhausted** | Continuation token was present; further pages outstanding |
| 2022 Q1–Q3 / annual remainder | Not exhausted | Outstanding | Search and pagination required |
| 2021 | Initial annual sample only | Incomplete | Earlier first-page searches were capped; further partitions required |
| 2020 | Initial annual sample and quarterly checks | Incomplete | Further date partitions and reconciliation required |
| 2019 annual | 51 rows across 2 pages | Exhausted for exact query | Full screening and deduplication outstanding |
| 2018 annual | 22 rows | No continuation token | Screening and deduplication outstanding |
| 2017 annual | 268 rows / 281 messages across 6 pages | Exhausted for exact query | Visible summaries screened for institutional recipients; thread-level classification remains |
| 2016 annual | 113 rows across 3 pages | Exhausted for exact query | Recipient screening and deduplication remain |
| Pre-2016 | Not exhausted | Outstanding | Search all available historical dates |

## Recent 2026 date partitions

- 21–23 December: 6 thread summaries.
- 24–26 December: 2 thread summaries in one query; another replay returned 4 summaries / 119 thread messages for its slightly different date boundary.
- 26–28 December: 20 thread summaries against estimate 22; two SPAM omissions; no continuation token.
- 27–29 December: 9 thread summaries; no continuation token.
- 29–31 December: 2 thread summaries / 34 thread messages; no continuation token.

These recent windows are not a substitute for the 2026 annual query. Thread message counts are Gmail metadata, not counts of unique complaints.

## Selected earlier preservation and examination

- November 2026 audit batches 01–12: 126 thread IDs / 3,870 messages by thread metadata; earlier batch records describe the classifications and outstanding unopened threads.
- 2025 audit batches 01–17: 162 examined thread IDs and the message totals recorded in the master README; later 2025 annual pagination produced 266 raw query rows and requires cross-batch ID reconciliation.
- 2019 AHPRA notification thread 16e0ed2516f23ae9: 3 messages; full-thread preservation record exists.
- 2019 NDIS / NHPOPC threads: 16d61fa2b8eca63c, 16eb985f16749273, 16d041edaef13367; full records exist with personal details redacted.
- 2023 Q3/Q4 selected threads include NSW Police subpoena correspondence, NDIA section 100 review notification, Victoria Police assistance correspondence, NDIA ministerial representation acknowledgement and IBAC acknowledgement.
- 2024 selected threads include AAT/NCAT matter 2024/7082 and IBAC acknowledgement.
- 2025 selected threads include NSW Trustee & Guardian, NSW Health Community Intake, NDIS Commission, Commonwealth Bank, ICC and NSW ICAC Inspector correspondence.
- 30 December 2026 selected threads: NDIS Commission provider-registration explanation (3 messages), PWDA Redress advocacy (10), IBAC CASE-20231101 (4), IBAC CASE-20233846 (2), PM&C FOI (3), IMHA (6).
- 31 December 2026 selected threads: NDIS Commission thread 189063e6440a13b6 (3 messages), Commonwealth Ombudsman thread 188c7af84c3ed00f (2), Victoria Police / IBAC / Ombudsman complaint thread 1889ff8a35e9c523 (1). Their classifications and source Gmail links are in the dated batch file.

## 31 December 2026 — 2023 Q2 page continuation

Query: in:sent after:2023/04/01 before:2023/07/01; page size 50.

- Page 1: 50 rows; one SUSPICIOUS_CONTENT omission; continuation present.
- Page 2: 50 rows; continuation present.
- Page 3: 50 rows; continuation present.
- Page 4: 50 rows; continuation present.
- Total pages 1–4: 200 raw thread-summary rows. Page 5 and later pages remain.
- Relevant candidates surfaced include NDIS Commission, AHRC, Commonwealth Ombudsman, Victoria Police Police Conduct Unit, IBAC, Mental Health Tribunal, Independent Mental Health Advocacy, Victorian BDM / Department of Justice, Office of the Public Advocate, NDIS PID, Monash Health, PM&C PID, AFCA, ASIC, National Security Hotline and Victorian parliamentary correspondence.
- Full bodies retrieved for threads 189063e6440a13b6, 188c7af84c3ed00f and 1889ff8a35e9c523. The first contains a provider-registration explanation but does not determine the separate incident concerns. The second contains sender correspondence and a third-party clarification, but no Ombudsman reply in that thread. The third is a one-message complaint to Victoria Police and Ombudsman with IBAC copied; no reply in that thread.
- Other visible responses include an MHT hearing cancellation / new-date process, BDM application instructions, and an AFCA response candidate requiring full-thread retrieval. Delivery failures must be distinguished from refusals.

## Interpretation and safeguards

1. All row totals above are raw Gmail query results unless explicitly stated otherwise. They must not be summed as unique institutional threads.
2. Deduplicate by Gmail thread ID across date windows, recipient searches and previous batches.
3. Gmail may return a thread because one message matches the date query while other messages in that thread fall outside the interval.
4. A sent message or a one-message thread supports only “no reply located in this retrieved thread”; it does not prove no response exists elsewhere.
5. Distinguish substantive response, acknowledgement only, partial response, delivery failure, no reply located in the retrieved thread, and unresolved follow-up.
6. Preserve source wording in full source records. Redact passwords, credentials, financial account identifiers, residential addresses, phone numbers and unnecessary sensitive third-party information from public copies.
7. Attachment identifiers are not attachment bytes. Download and inspect relevant attachments before describing their contents.
8. Gmail filters spam, confidential, encrypted and suspicious content; some filtered items may not be visible or enumerated.

## Remaining work

- Continue 2023 Q2 from the page-4 continuation token.
- Continue 2022 Q4 from its page-1 continuation token.
- Complete 2023 Q1, remaining 2022 quarters, 2021, 2020 and the full 2026 annual search.
- Search all available dates before 2016.
- Retrieve full bodies for the remaining candidate agency threads, and attachment bytes for relevant decisions.
- Search later conversations for subsequent decisions and outcomes.
- Reconcile all Gmail thread IDs against every earlier batch and update exact unique totals only after reconciliation.
- Record every surfaced security-filter omission and the limits of what can be recovered.

**Coverage status: incomplete.** No annual or whole-mailbox completeness claim is made.

PRESERVATION FIRST. EXAMINATION SECOND. CONCLUSION LAST.


## 31 December 2026 — 2023 Q2 and 2022 Q4 continuation

- 2023 Q2 query `in:sent after:2023/04/01 before:2023/07/01`: pages 1–4 returned 200 raw thread-summary rows; page 4 returned a continuation token. Page 1 reported one SUSPICIOUS_CONTENT omission. Full threads retrieved for NDIS Commission (3 messages; provider-registration explanation, separate reportable-incident issue not determined), Commonwealth Ombudsman (2; no Ombudsman reply in that thread, includes third-party clarification), and Victoria Police Police Conduct Unit / Ombudsman / IBAC complaint (1 sent message; no reply in thread). Batch: `2026/2026-12-31-gmail-continuation-2023-q2-pages-1-4.md`.
- 2022 Q4 query `in:sent after:2022/10/01 before:2023/01/01`: fresh page 1 returned 50 rows against estimate 201+ and a continuation token. Candidate recipients include PM&C, NDIA, DSS, WorkSafe Victoria, Federal Circuit and Family Court, Victorian Attorney-General and parliamentary offices, IMHA, OPA and Pets of the Homeless. Full Pets of the Homeless thread (4 messages) shows a substantive response: no funding/housing assistance, offer to arrange temporary foster care for Crystal through social workers, then clarification that the organisation would close the submission without consent. PM&C thread is a duplicate of the previously examined thread. Batch: `2026/2026-12-31-gmail-continuation-2022-q4-page-1.md`.
- Both queries remain incomplete. 2023 Q2 page 5 onward and 2022 Q4 page 2 onward remain. Counts are raw query rows, not deduplicated unique cases. Cross-batch reconciliation, further full-body retrieval, attachments and subsequent-outcome searches remain outstanding. No completeness claim.


## 1 January 2027 — 2023 Q1 continuation

- Query: `in:sent after:2023/01/01 before:2023/04/01`; page size 50.
- Pages 1–4: 50 rows each, 200 raw thread-summary rows total. Page 4 returned a continuation token; page 5 onward remains outstanding. Estimate was 201 (lower bound). No omission count was returned in the captured page results for this run.
- Selected full threads retrieved: AAT 2021/7478 order correspondence (186b9a3c82d681ca, 4 messages; substantive procedural direction, clarification unresolved); Commonwealth Ombudsman PID assessment (186e88eea2d6e4e3, 2; acknowledgement/process update, outcome not present); Ombudsman supporting-evidence submission (186fcc1febcaee02, 2; delivery failed because message was 26 MB against a 20 MB limit); Federal Court general enquiries (1872ac9d04dc2d34, 5; procedural clarification and legal-advice referral); IBAC CASE-20231101 (18670ed9f8e308fd, 5; acknowledgement/assessment, outcome unresolved); NDIS Commission shared-material thread (18670c439158b27d, 3; response located, substantive outcome unclassified).
- Further candidates include VCAT, AFSA, IMHA, ASIC, AHRC, MHCC, NDIA, MPs and Governor-General's office. The dated batch contains the selected Gmail links and thread-level classifications.
- Raw rows may overlap other date partitions and contain messages outside the query window. Deduplication, remaining pages, attachment bytes and subsequent-outcome searches remain outstanding. No completeness claim.


## 1 January 2027 — 2023 Q1 page 5 continuation

- Query `in:sent after:2023/01/01 before:2023/04/01`; pages 1–5 returned 250 raw rows (50 per page). Page 5 has a continuation token; page 6 onward remains. Query estimate 201 (lower bound); no page-5 omission count returned.
- Additional full threads: National Justice Project 1862417270c3f4cd (4 messages; substantive response, outside scope/capacity and referral); Commonwealth Ombudsman PID 1861027aaf0d7b05 (3; sent submission/forwarding, no Ombudsman reply in thread); NDIA/NDIS Commission 1860a0741603de33 (1 sent message; no reply in thread). Candidate contacts include MP Michael Sukkar, Government House Victoria and Governor-General's office.
- Counts are raw and may overlap other date partitions. Further pages, deduplication, later-outcome searches and attachment review remain outstanding. No completeness claim.


## 2 January 2027 — additional retrieval

Fresh all-domain sent searches were restarted from page one and paginated as follows:

| Partition | Pages retrieved this run | Raw rows | Token after last retrieved page | Omission |
|---|---:|---:|---|---|
| 2023 Q1 | 3 | 150 | Yes | None reported |
| 2023 Q2 | 3 | 150 | Yes | 1 SUSPICIOUS_CONTENT on page 1 |
| 2022 Q4 | 2 | 100 | Yes | None reported |
| 2027-01-01 to 2027-01-02 | 1 | 7 | No | None reported |

Total: 407 raw thread-summary rows across four query partitions. Not a deduplicated total. Fresh restarts overlap prior work; conversation date leakage is visible in search results. Four selected historical threads were retrieved in full (AAT, Federal Court FOI, Federal Court general enquiries, DFFH housing advice). Current 1 January 2027 IBAC thread was retrieved in full (34 messages) and classified as automated acknowledgement with delivery failures/delays to other recipients; Disability Advocacy NSW has one sent message and no reply in that thread; Guardian automated receipt acknowledgement has no editorial outcome in the thread. The exact 2023 Q1/Q2 and 2022 Q4 page tokens remain active at page 4/page 4/page 3 respectively. Attachment bytes, subsequent decisions and global thread-ID reconciliation remain outstanding. No completeness claim.


## 3 January 2027 — fresh pagination continuation

| Partition | Pages retrieved in this run | Raw rows | Pagination after final page | Omission |
|---|---:|---:|---|---|
| 2023 Q1 | 7 | 348 | Exhausted; no next token | None returned in this replay |
| 2023 Q2 | 7 | 323 | Exhausted; no next token | One SUSPICIOUS_CONTENT omission previously reported on page 1; replay did not return an omission count |
| 2022 Q4 | 6 | 300 | Continuation token remains; page 7 outstanding | None returned in this run |

Total: 971 raw Gmail thread-summary rows. These are not unique thread counts and must not be added to earlier raw totals without deduplication. Search result conversations may include messages outside the query date range. Selected full threads retrieved and classified in batch file `2027/2027-01-03-gmail-continuation-2023-q1-q2-2022-q4-pages-5-7.md`, including Comcare/AAT conciliation, Victorian Justice FOI, NDIA PID, NDIA plan approval, IGIS, Comcare claim status, DSS disability advocacy, MHCC and NDIS Commission. The NDIS plan PDF and NDIA 2 May PID response attachment have not been downloaded/read. 2023 Q1 and Q2 exact queries are pagination-exhausted for visible results; 2022 Q4 remains open after page 6. Cross-batch ID reconciliation, later-outcome searches, attachment recovery and other years remain outstanding. No completeness claim.
