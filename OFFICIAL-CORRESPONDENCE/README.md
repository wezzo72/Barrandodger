# Official Correspondence — Institutional Response Record

**Project status:** Initial inventory and methodology record  
**Mailbox searched:** `richarddrawsstuff@gmail.com`  
**Coverage requested:** All agencies and relevant institutions across the available Gmail history  
**Search date:** 7 December 2026

## Important status statement

This is an initial, incomplete inventory. It is **not** a complete mailbox export, a final count of unique complaints, or proof that every message went unanswered.

The initial Gmail search `in:sent to:gov.au` returned an estimated **2,779+ matching threads**. The estimate is a lower-bound search estimate, not a verified message count. Annual searches returned the following estimates:

| Year | Gmail search estimate | Threads returned in first page |
|---|---:|---:|
| 2026 | 829 | 50 |
| 2025 | 357 | 50 |
| 2024 | 106 | 50 |
| 2023 | 517 | 50 |
| 2022 | 504 | 50 |
| 2021 | 297 | 50 |
| 2020 | 9 | 9 |

These annual estimates sum to 2,619; they are not additive proof of a unique total because Gmail search results can overlap across messages and threads, and the connector returned only the first 50 threads for years with larger result sets. A separate broad query estimated 2,779+.

## Agencies and institutions already visible in the initial search sample

The search results include correspondence addressed to or involving:
- National Disability Insurance Agency (NDIA) and NDIS Quality and Safeguards Commission
- Comcare and the Administrative Appeals Tribunal (AAT)
- Commonwealth and state Ombudsman offices
- Independent Broad-based Anti-corruption Commission (IBAC)
- Victorian Inspectorate and Victorian equal opportunity / human-rights bodies
- Australian Securities and Investments Commission (ASIC)
- Australian Prudential Regulation Authority (APRA)
- Australian Financial Security Authority (AFSA)
- Australian Taxation Office (ATO)
- Fair Work Commission
- Victorian Civil and Administrative Tribunal (VCAT)
- NSW Trustee and Guardian / Public Guardian
- NSW and Victorian police and government departments
- Legal aid and other legal-support organisations
- WorkSafe Victoria and health oversight bodies

This list is preliminary, based on visible recipient addresses and subject lines. It is not an exhaustive agency register.

## Classification rules

Every thread must be examined before assigning a response status:

1. **Substantive response located** — a reply addresses the issue or provides a decision, action, referral or explanation.
2. **Acknowledgement only** — automated or human acknowledgement without substantive resolution.
3. **Partial response** — some questions or requested actions are addressed, others remain open.
4. **No response located in searched material** — no reply was found in the material examined; this does not prove no response exists elsewhere.
5. **Unclear / requires review** — forwarded chains, mixed recipients, missing attachments or ambiguous thread structure prevent a reliable classification.

A sent message or a thread with one visible message is not, by itself, proof of institutional non-response. Search results can match one message while the conversation thread contains replies; quoted material can also contain earlier correspondence.

## Preservation standard

For each examined thread, preserve the original Gmail date, sender, recipients, CC, subject, body, attachment names/identifiers where available, and Gmail thread reference. Keep the original correspondence separate from analytical commentary. Do not silently rewrite, paraphrase, or remove content from the preservation copy.

## Retrieval limitations encountered

The Gmail search connector exposes a maximum of 50 threads per query. For several annual searches with hundreds of estimated matches, it returned 50 threads and did not expose a continuation token in the response. This means the complete history cannot be claimed from those results alone. Narrower date partitions and additional searches across non-government domains are required.

Attachments are not yet fully downloaded or preserved. A message's attachment identifier is not the attachment file itself.

## Initial examples reviewed

- A 2020 email titled **“Medical malpractice and professional misconduct by a GP”** was retrieved as a single-message sent thread addressed to the Victorian Mental Health Complaints Commissioner. The retrieved thread contains no reply. Its status is therefore **“no reply located in this retrieved thread”**, not a definitive finding that the agency never responded.
- A 2020 **“Artist support”** correspondence thread with Creative Victoria contains substantive replies offering grant-program guidance and further funding information. It must not be classified as unanswered.
- A 2015 thread returned by a broad search contains multiple replies from personal and professional contacts. This demonstrates why the thread body must be inspected and why search matching alone cannot establish an unanswered agency complaint.

## Next stages

1. Partition each year into smaller date ranges so the 50-thread ceiling does not conceal results.
2. Expand beyond `.gov.au` to statutory authorities, regulators, service providers, legal organisations, advocacy bodies, media and other relevant institutions.
3. Retrieve complete message threads and available attachment files.
4. Cross-check each sent contact against received replies and subsequent follow-ups.
5. Produce agency-by-agency chronologies, response classifications and PDF preservation volumes.
6. Publish the resulting index and preservation files here only after each batch has actually been retrieved and checked.

**Principle:** PRESERVATION FIRST. EXAMINATION SECOND. CONCLUSION LAST.


## Records actually preserved in this repository

The following correspondence has now been retrieved from Gmail and committed as separate UTF-8 Markdown records:

- [NSW Ministry of Health GIPA — original 5 March 2026 sent request](NSW-HEALTH-GIPA/2026-03-05-FOI-request-and-correspondence.md). The retrieved thread contains one sent message; the corresponding automatic reply and follow-up are preserved separately.
- [NSW Ministry of Health GIPA — 5 March 2026 automatic reply and follow-up](NSW-HEALTH-GIPA/2026-03-05-GIPA-automatic-reply-and-follow-up.md). This thread contains a Ministry of Health GIPA inbox automatic response and the sender's follow-up. It is an acknowledgement/routing response, not a decision on the information request.
- [NSW Ombudsman — 2–3 January 2026 acknowledgement thread](OMBUDSMAN-NSW/2026-01-02-to-2026-01-03-acknowledgement-thread.md). Five messages were retrieved: the initial acknowledgement, the sender's follow-up and repeated acknowledgements. No substantive decision or outcome appears in this retrieved thread. This does not prove that no later response exists elsewhere.

### Additional cross-agency thread located

A separate 42-message Gmail thread beginning 24 December 2025 was retrieved. It records a multi-agency email sent to NDIS, Queensland Public Guardian, Queensland Human Rights Commission, Queensland Ombudsman, Legal Aid Queensland, Queensland Advocacy Inc, Queensland Police, Australian Human Rights Commission and media recipients. The thread includes delivery-failure notices for some addresses, an automated Guardian Australia acknowledgement, an NDIS Commission response, Queensland Human Rights Commission correspondence, Public Guardian correspondence and Queensland Advocacy Inc correspondence. It therefore cannot accurately be described as “no response”. Its detailed message-by-message preservation and classification remains outstanding.

### Method and format

This batch was transferred directly from Gmail retrieval to GitHub as UTF-8 Markdown using the connected Gmail and GitHub services. No spreadsheet, data-analysis runtime or PDF-generation tool was used. These are text preservation records, not PDF exports. Attachment identifiers are recorded when returned by Gmail, but attachment bytes have not yet been downloaded or archived. The full mailbox remains unprocessed.


## Expanded historical audit batches

- [November 2026 government correspondence audit — batch 01](2026/2026-11-government-correspondence-audit-batch-01.md): ten opened Gmail threads, 303 total messages, including agency acknowledgements, referrals, closure decisions, delivery failures and unresolved attachment review. This is a first inspected batch, not a complete archive.

- [November 2026 government correspondence audit — batch 02](2026/2026-11-government-correspondence-audit-batch-02.md): ten further opened threads, 463 messages, distinguishing automated acknowledgements, jurisdiction notices and delivery failures. Combined batches 01–02: 20 opened threads and 766 messages.

- [November 2026 government correspondence audit — batch 03](2026/2026-11-government-correspondence-audit-batch-03.md): ten further opened threads, 198 messages. Combined batches 01–03: 30 distinct opened threads and 964 messages.

- [November 2026 government correspondence audit — batch 04](2026/2026-11-government-correspondence-audit-batch-04.md): ten further opened threads, 181 messages, including the substantive VDWC 104383 jurisdictional response and IPC intake acknowledgement. Combined batches 01–04: 40 distinct opened threads and 1,145 messages.

- [November 2026 government correspondence audit — batch 05](2026/2026-11-government-correspondence-audit-batch-05.md): ten further opened threads, 325 messages. Combined batches 01–05: 50 distinct opened threads and 1,470 messages.

- [November 2026 government correspondence audit — batch 06](2026/2026-11-government-correspondence-audit-batch-06.md): ten further opened threads, 484 messages. Combined batches 01–06: 60 distinct opened threads and 1,954 messages.

- [November 2026 government correspondence audit — batch 07](2026/2026-11-government-correspondence-audit-batch-07.md): ten further opened threads, 378 messages. Combined batches 01–07: 70 distinct opened threads and 2,332 messages; 56 retrieved November thread IDs remain unopened.

- [November 2026 government correspondence audit — batch 08](2026/2026-11-government-correspondence-audit-batch-08.md): ten further opened threads, 227 messages. Combined batches 01–08: 80 distinct opened threads and 2,559 messages; 46 retrieved November thread IDs remain unopened.

- [November 2026 government correspondence audit — batch 09](2026/2026-11-government-correspondence-audit-batch-09.md): ten further opened threads, 342 messages. Combined batches 01–09: 90 distinct opened threads and 2,901 messages; 36 retrieved November thread IDs remain unopened.

- [November 2026 government correspondence audit — batch 10](2026/2026-11-government-correspondence-audit-batch-10.md): ten further opened threads, 191 messages. Combined batches 01–10: 100 distinct opened threads and 3,092 messages; 26 retrieved November thread IDs remain unopened.

- [November 2026 government correspondence audit — batch 11](2026/2026-11-government-correspondence-audit-batch-11.md): ten further opened threads, 357 messages. Combined batches 01–11: 110 distinct opened threads and 3,449 messages; 16 retrieved November thread IDs remain unopened.

- [November 2026 government correspondence audit — batch 12 (final retrieved November set)](2026/2026-11-government-correspondence-audit-batch-12.md): final 16 retrieved threads, 421 messages. Batches 01–12 cover all 126 distinct thread IDs returned by the November date-window search and 3,870 messages; earlier years and non-government recipients remain outstanding.

## 2025 correspondence audit
- [2025 government correspondence audit — batch 01](2025/2025-government-correspondence-audit-batch-01.md): first ten distinct January–February search threads, 47 messages; includes Administrative Review Tribunal procedural correspondence and NDIS Commission complaint intake reference 4-44418923357.

- [2025 government correspondence audit — batch 02](2025/2025-government-correspondence-audit-batch-02.md): ten further threads, 50 messages; includes Attorney-General correspondence, NDIA Payments Integrity review, NSW Trustee & Guardian funding response and Legal Aid NSW service response.

- [2025 government correspondence audit — batch 03](2025/2025-government-correspondence-audit-batch-03.md): ten further threads, 46 messages; includes NSW Trustee & Guardian funding/accommodation and compensation correspondence, ART listing, Legal Aid appointment, and AFCA intake response.

- [2025 government correspondence audit — batch 04](2025/2025-government-correspondence-audit-batch-04.md): ten further threads, 184 messages; includes NDIA contact restrictions, ART hearing directions, NDIS Commission intake and IMHA advocacy offer. 2025 batches 01–04: 40 threads and 327 messages.

- [2025 government correspondence audit — batch 05](2025/2025-government-correspondence-audit-batch-05.md): ten further threads, 203 messages; includes ART proposal for a hearing on the papers and delivery-barrier evidence. 2025 batches 01–05: 50 threads and 530 messages.

- [2025 government correspondence audit — batch 06](2025/2025-government-correspondence-audit-batch-06.md): ten further September threads, 628 messages; includes NSW Trustee & Guardian payment response, NDIS Commission intake acknowledgements and extensive delivery failures. 2025 batches 01–06: 60 threads and 1,158 messages.

- [2025 government correspondence audit — batch 07](2025/2025-government-correspondence-audit-batch-07.md): ten further threads, 526 messages; includes PM&C revised FOI decision FOI/2022/045IC and OAIC review MR22/00677. 2025 batches 01–07: 70 threads and 1,684 messages.

- [2025 government correspondence audit — batch 08](2025/2025-government-correspondence-audit-batch-08.md): ten further threads, 159 messages; includes SAPOL Internal Investigation Section responses (including C2025-2272), SAPOL Media acknowledgement and OPA jurisdiction response. 2025 batches 01–08: 80 threads and 1,843 messages.

- [2025 government correspondence audit — batch 09](2025/2025-government-correspondence-audit-batch-09.md): ten further threads, 362 messages; includes NDIS Commission FOI guidance / invalid-request notice and complaints intake, plus Wisr and media replies. 2025 batches 01–09: 90 threads and 2,205 messages.

- [2025 government correspondence audit — batch 10](2025/2025-government-correspondence-audit-batch-10.md): final two threads from the first 50-result September month-level search, 45 messages. 2025 batches 01–10: 92 distinct threads and 2,250 messages; smaller September date-window searches are still required to find results beyond the 50-result cap.

- [2025 government correspondence audit — batch 11](2025/2025-government-correspondence-audit-batch-11.md): ten further threads, 316 messages; includes IBAC acknowledgements, delivery failures and superannuation-service correspondence. 2025 batches 01–11: 102 threads and 2,566 messages.

- [2025 government correspondence audit — batch 12](2025/2025-government-correspondence-audit-batch-12.md): ten further threads, 364 messages; includes NDIS Commission intake, Aged Care Quality and Safety Commission guidance, GAP whistleblower intake and Anglicare acknowledgement. 2025 batches 01–12: 112 threads and 2,930 messages; 70 retrieved thread IDs remain unopened.

- [2025 government correspondence audit — batch 13](2025/2025-government-correspondence-audit-batch-13.md): ten further threads, 539 messages; includes Public Guardian accommodation planning, NDIS Commission complaint intake, and provider service-agreement proposal. 2025 batches 01–13: 122 threads and 3,469 messages; 60 retrieved thread IDs remain unopened.

- [2025 government correspondence audit — batch 14](2025/2025-government-correspondence-audit-batch-14.md): ten further threads, 551 messages; includes the completed NSW Trustee & Guardian internal review that set aside the original vehicle-disposal decision.
- [NSW Trustee & Guardian internal review outcome — extracted text, 4 December 2025](2025/NSW-TRUSTEE-GUARDIAN/2025-12-04-IROD-internal-review-outcome-extracted.md): transcription and analysis of the three PDF attachments, including the set-aside decision, reasons, evidence requested and NCAT external-review pathway.

- [2025 government correspondence audit — batch 15](2025/2025-government-correspondence-audit-batch-15.md): ten further threads, 521 messages; includes NSW Trustee & Guardian accommodation-funding conditions, NDIS Commission intake, IBAC acknowledgements and media routing. 2025 batches 01–15: 142 threads and 4,541 messages.

- [2025 government correspondence audit — batch 16](2025/2025-government-correspondence-audit-batch-16.md): ten further threads, 541 messages; includes the original NSW Trustee & Guardian Ford Territory disposal decision and $150 allowance / $100 accommodation payment response.
- [NSW Trustee & Guardian initial vehicle-disposal decision — extracted text, 11 November 2025](2025/NSW-TRUSTEE-GUARDIAN/2025-11-11-initial-vehicle-disposal-decision-extracted.md): OCR transcription of the original decision letter, review deadline and cross-reference to the later decision being set aside.

- [2025 government correspondence audit — batch 17](2025/2025-government-correspondence-audit-batch-17.md): ten further threads, 458 messages; includes NDIS Commission intake acknowledgements and repeated Ombudsman / NDIA / Federal Court / Transparency International delivery failures. 2025 batches 01–17: 162 threads and 5,539 messages; 20 retrieved thread IDs remain unopened.


## Expanded historical Gmail inventory — 8 December 2026

The following year-partitioned searches were run across sent mail. Each query returned at most 50 thread summaries and did not provide a continuation token, so these are **partial annual inventories**, not complete year exports. Counts below are search estimates, not verified unique agency threads.

| Year | Gmail sent-thread estimate | Threads returned | Agency/public-institution recipient matches |
|---|---:|---:|---:|
| 2026 | 1,302+ | 50 | 41 |
| 2025 | 510+ | 50 | 34 |
| 2024 | 401+ | 50 | 29 |
| 2023 | 1,947+ | 50 | 23 |
| 2022 | 1,679+ | 50 | 20 |
| 2021 | 941+ | 50 | 24 |
| 2020 | 76+ | 50 | 10 |

**181 filtered agency/public-institution thread summaries** were added to the year inventories. The annual searches returned 350 thread summaries in total (50 per year); the recipient filter was applied to the returned subset. These inventories may overlap earlier audit batches and must be deduplicated by Gmail thread ID before totals are combined.

### Year inventories
- [2026 sent agency inventory](INVENTORY/2026-sent-agency-inventory.md)
- [2025 sent agency inventory](INVENTORY/2025-sent-agency-inventory.md)
- [2024 sent agency inventory](INVENTORY/2024-sent-agency-inventory.md)
- [2023 sent agency inventory](INVENTORY/2023-sent-agency-inventory.md)
- [2022 sent agency inventory](INVENTORY/2022-sent-agency-inventory.md)
- [2021 sent agency inventory](INVENTORY/2021-sent-agency-inventory.md)
- [2020 sent agency inventory](INVENTORY/2020-sent-agency-inventory.md)
- [2026 recent agency threads — full-text review](2026/2026-recent-agency-threads-full-text-review.md)

A further 12 recent 2026 threads were retrieved in plain-text format for full-message review, containing 360 messages according to Gmail thread metadata. This sample has not yet been deduplicated against the earlier 80-thread audit. Personal email addresses in the inventory are represented as recipient domains where possible.


## 21 December 2026 continuation — all-domain sent search

- [Sent correspondence continuation — 21 December 2026](2026/2026-12-21-sent-correspondence-continuation.md): searched all sent mail for 1 January–31 December 2026 without restricting recipient domains. Retrieved 250 rows across 5 pages, deduplicated to 250 thread IDs; first-page estimate 201+. A first-pass recipient screen identified 85 institutional/public-service candidates. Two full threads were preserved and classified (NSW Ageing and Disability Commission referral/closure; YouTube Legal acknowledgement and procedural guidance). **Pagination remained open after page 5; this is not a complete 2026 export or complete historical archive.**


## All-domain continuation — 22 December 2026

- [All-domain sent correspondence continuation — 22 December 2026](2026/2026-12-22-all-domain-sent-correspondence-continuation.md): re-opened the 2026 all-sent-mail search without recipient-domain restriction; retrieved pages 1–2 (50 threads each) with pagination token still present after page 2. Reviewed six selected threads, including IBAC automated acknowledgements, a YouTube Legal acknowledgement/procedural response, delivery failures, and a Gmail sending-limit notice. This is a continuation record, not an exhaustive 2026 or historical export.

- [All-domain historical sent-mail coverage ledger — 22 December 2026](ALL-DOMAIN-HISTORICAL-COVERAGE-LEDGER-2026-12-22.md): first-page discovery checks for every year 2020–2026, with 50 rows and a continuation token in each year. None of the annual all-domain searches is complete.


## 23 December 2026 — date-partition continuation

- [Gmail date-partition continuation — 23 December 2026](2026/2026-12-23-gmail-date-partition-continuation.md): fresh domain-neutral search for 21–22 December returned 6 thread summaries (estimate 6; continuation absent). Retrieved and preserved full plain-text bodies for the four-message YouTube Legal thread and the one-message xAI support thread, with contact-address redactions. Also checked 1–15 December 2026 (first 50, continuation present), 2020 Q1 (first 15; continuation absent) and pre-2020 (first 50; continuation present). The pre-2020 first page includes 2019 correspondence, confirming the archive must extend earlier than 2020. Attachments and remaining institutional candidates are not yet fully preserved. No completeness claim.


- [Pagination page 02 — December 2026 and pre-2020 sent mail](INVENTORY/2026-12-23-pagination-page-02.md): re-ran first-page searches and used each returned continuation token to retrieve page 2. December 1–15 2026: 50 further thread rows; pre-2020: 50 further thread rows. Further tokens: December present, pre-2020 present. Rows require thread-ID deduplication; bodies not retrieved in this discovery-only batch.


- [Historical 2019–2020 AHPRA, NDIS and OVIC threads](HISTORICAL/2019-2020-AHPRA-NDIS-OVIC-threads.md): three selected full-thread body captures retrieved 23 December 2026 (AHPRA 3 messages; NDIS 1; OVIC 1). AHPRA includes an agency response; NDIS and OVIC have no reply located in the retrieved thread only. Not a complete historical export.


## 24 December 2026 Gmail continuation

- [Gmail continuation batch — 24 December 2026](2026/2026-12-24-gmail-continuation-batch.md): domain-neutral sent search for 22–24 December returned 5 thread summaries against an estimate of 6, with no continuation token. Five distinct thread IDs / 201 Gmail messages were inventoried; three full threads opened. Full IBAC automated acknowledgement and YouTube Legal procedural response texts were preserved. Multiple delivery failures/delays were separated from institutional replies. One estimated result remains unaccounted for; attachments and wider historical coverage remain outstanding. No completeness claim.


## 25 December 2026 Gmail continuation

- [Gmail continuation batch — 25 December 2026](2026/2026-12-25-gmail-continuation-batch.md): domain-neutral sent search for 24–25 December returned 2 threads (estimate 2; no continuation token). Two distinct thread IDs / 46 Gmail messages represented. Opened both full threads. One is a 44-message multi-recipient appeal with temporary delivery failures reported for some recipients; final delivery outcome remains unknown. The other is a two-message xAI collaboration proposal followed by an automated unmonitored-mailbox notice and sales contact route, not a substantive response. Attachments were not downloaded. Cross-batch deduplication and all earlier historical coverage remain outstanding. No completeness claim.


## 26 December 2026 continuation

- [26 December all-domain Gmail continuation](2026/2026-12-26-gmail-continuation.md): fresh 24–26 December query returned four threads (119 total thread messages), with no continuation token. The threads include multi-recipient appeals and delivery notices, an xAI support acknowledgement/referral, and an automated unmonitored-mailbox response. This is a thread-level retrieval count, not a count of unique complaints.
- [AHPRA notification 00415796 — full 2019 thread](HISTORICAL/2019-AHPRA-notification-00415796-full-thread.md): three messages preserved with contact details redacted. AHPRA confirmed Board consideration and arranged a meeting; the written Board outcome is not in this thread.
- The 2019 annual sent query returned 50 threads on page one and one on page two; the second page had no continuation token. This exhausts pagination for that exact query, not classification of all 51 threads.

- [2019 NDIS and NHPOPC correspondence](HISTORICAL/2019-NDIS-and-NHPOPC-correspondence.md): three threads opened (one-message NDIS emergency address-removal request; NHPOPC quoted request for further information followed by sender's extension request; NDIS Commission provider-details update). Personal address, phone, provider registration identifier and email addresses redacted. Thread-level response classifications are limited to the retrieved material.


## 27 December 2026 — historical all-domain continuation

- [27 December Gmail continuation batch](2026/2026-12-27-historical-gmail-continuation.md): fresh domain-neutral sent search for 26–27 December returned 13 thread summaries (397 messages across those threads), with a lower-bound estimate of 15 and two SPAM-filtered omissions. No further page token was returned. The 2025 annual all-domain query was continued through pages 2–4 (150 rows); the query still had more pages after page 4. The 2018 annual query returned 22 rows with no continuation token; the 2017 annual query returned 50 rows from a 201+ estimate and has further pages. Thread dates can cross query-window boundaries; no unique-total or completeness claim is made.
- [Selected institutional replies — full-thread captures](HISTORICAL/2025-2026-selected-agency-replies-2026-12-27.md): institutional-originating bodies preserved from full reads of NSW Trustee & Guardian / Public Guardian, NSW Health Community Intake, NDIS Commission, Commonwealth Bank, International Criminal Court Office of the Prosecutor, and Inspector of NSW ICAC threads. Personal user-authored material containing sensitive information was not republished; the original Gmail threads are linked.


## 27 December 2026 — pagination pages 5–6 and 2017 exhaustion

- [2025 pages 5–6 and 2017 annual search exhaustion](INVENTORY/2026-12-27-pagination-pages-05-06-and-2017-exhaustion.md): continued the 2025 all-domain annual query through pages 5 and 6. The exact 2025 query now has 266 thread-summary rows across six pages, with page 6 returning no further token. The 2017 all-domain query was paginated through six pages (268 rows / 281 messages by thread metadata), with no obvious government, police, court, Ombudsman, NDIS, health or human-rights recipient matches in the returned summaries; the final page had no continuation token. 2018 returned 22 rows with no continuation. Thread-level date leakage, cross-batch deduplication, pre-2017 history, 2026 coverage, attachments and Gmail security-filter omissions remain outstanding.


## 28 December 2026 — Gmail historical continuation

- [28 December Gmail historical continuation](2026/2026-12-28-gmail-historical-continuation.md): 27–28 December sent-mail date window returned 20 thread summaries against estimate 22, with two SPAM-filtered omissions and no continuation token. The 2024 annual all-domain query was advanced through pages 1–4 (200 rows) and still has a continuation token. The 2016 annual query was paginated through pages 1–3 (113 rows) with no further token; academic-contact candidates remain to be classified. Full threads examined include AAT/NCAT matter 2024/7082 and a multi-recipient NDIS support request with two NDIA-address delivery failures. The 2024 query has cross-year thread leakage. Deduplication, remaining pages, attachments and full classification remain outstanding; no completeness claim.


- [28 December Gmail historical continuation — addendum](2026/2026-12-28-gmail-historical-continuation.md): further pagination replay exhausted the 2024 annual query at six pages / 288 thread-summary rows (page 6: 38; no further token). Three more institutional candidates were opened: IBAC automated acknowledgement (no decision in thread), multi-recipient correspondence with delivery failures/no substantive institutional response in thread, and a one-message multi-recipient legal/oversight letter with no reply in thread. 2024 search rows include cross-year thread leakage and need deduplication; 2016 annual query was exhausted at 113 rows, with no full classification. The recent 2026 query returned 20 rows against estimate 22 with two spam omissions. No completeness claim.


## 29 December 2026 — Gmail continuation and 2023 quarter pagination

- [29 December Gmail continuation — 2023 Q3/Q4 and current police/NDIS correspondence](2026/2026-12-29-gmail-continuation-2023-q3-q4.md): recent 27–29 December sent search returned 9 threads with no continuation token. 2023 Q3 query (`after:2023/07/01 before:2023/10/01`) was paginated through 11 pages / 506 thread rows; 2023 Q4 (`after:2023/10/01 before:2024/01/01`) through 4 pages / 178 thread rows. One suspicious-content omission was reported for each historical quarter query. Full threads retrieved include NSW Police subpoena correspondence (6 messages; delivery outcomes distinguished), a multi-recipient message blocked by Gmail sending limit (2 messages; not sent), NDIA s100 internal-review notification (3 messages; decision PDF not yet examined), Victoria Police assistance/attendance correspondence (6 messages), NDIA ministerial representation acknowledgement (3 messages), and IBAC automated receipt (2 messages). Additional WIC/WorkSafe, LSBC, National Redress and Thorne Harbour threads are indexed as candidates, not fully examined. Quarter totals are raw query rows, not deduplicated unique institutional threads; cross-year thread leakage, suspicious-content filtering, attachments, and prior-batch reconciliation remain open. No completeness claim.


## 30 December 2026 — Gmail continuation (2023 Q2, 2022 Q4 and current mail)

- [30 December Gmail continuation — 2023 Q2, 2022 Q4 and 29–30 December 2026](2026/2026-12-30-gmail-continuation-2023-q2-2022-q4.md): 2023 Q2 sent search pages 1–2 returned 100 thread rows, with a continuation token still present; page 1 reported one suspicious-content omission. 2022 Q4 returned 50 first-page rows with continuation still present. The 29–30 December 2026 date window returned two threads / 34 messages and no continuation token. Six selected full threads were opened: NDIS Commission provider-registration/reportable-incident thread (3 messages; substantive provider-registration explanation, separate incident issue not determined), PWDA Redress advocacy (10; advocacy offer and referral), IBAC CASE-20231101 (4; request for particulars and under-assessment update), IBAC CASE-20233846 (2; acknowledgement), PM&C FOI thread (3; substantive search explanation and invitation to submit a more targeted request), and IMHA advocacy (6; advocacy update and SPOS explanation). The NDIS decision attachment remains unexamined. Search results are raw thread rows and may overlap other batches; cross-batch deduplication and later-outcome searches remain outstanding. No completeness claim.


## 31 December 2026 — 2023 Q2 Gmail continuation

- [31 December 2026 Gmail continuation — 2023 Q2 pages 1–4](2026/2026-12-31-gmail-continuation-2023-q2-pages-1-4.md): all-domain sent query `in:sent after:2023/04/01 before:2023/07/01`; pages 1–4 returned 200 raw thread-summary rows, page 4 still has a continuation token, and page 1 reported one SUSPICIOUS_CONTENT omission. Selected full threads examined: NDIS Commission (3 messages; provider-registration explanation, separate reportable-incident concerns not determined), Commonwealth Ombudsman (2; no Ombudsman reply in retrieved thread; includes third-party clarification), and Victoria Police Police Conduct Unit / Ombudsman / IBAC complaint (1 sent message; no reply in thread). Other candidates include MHT, IMHA, Victorian BDM, OPA, NDIS PID, Monash Health, PM&C PID, AFCA, ASIC and National Security Hotline. No unique total is claimed; deduplication, further pages, full bodies and attachment recovery remain outstanding.


## 31 December 2026 — further historical Gmail continuation

- [2023 Q2 pages 1–4](2026/2026-12-31-gmail-continuation-2023-q2-pages-1-4.md): 200 raw thread-summary rows, continuation remains after page 4; one suspicious-content omission on page 1. Selected NDIS Commission, Commonwealth Ombudsman and Victoria Police/IBAC/Ombudsman threads retrieved in full and classified.
- [2022 Q4 page 1](2026/2026-12-31-gmail-continuation-2022-q4-page-1.md): 50 raw rows, continuation remains; institutional candidates include PM&C, NDIA, DSS, WorkSafe Victoria, courts, Attorney-General, MPs and IMHA. Pets of the Homeless full 4-message thread records a substantive response, an offer of temporary foster-care assistance for Crystal, and closure without consent. PM&C thread is a previously indexed duplicate.
- These are partial date-partition batches, not a complete historical archive. Deduplication, further pages, full bodies, attachment bytes and later outcome searches remain outstanding.


## 1 January 2027 — 2023 Q1 Gmail continuation

- [2023 Q1 pages 1–4](2027/2027-01-01-gmail-continuation-2023-q1-pages-1-4.md): the all-domain sent query `in:sent after:2023/01/01 before:2023/04/01` returned 200 raw thread-summary rows across four pages (50 each); page 4 still had a continuation token. Six selected full threads were retrieved and classified: AAT case 2021/7478 order correspondence (4 messages; substantive procedural direction, clarification unresolved); Commonwealth Ombudsman PID assessment (2; acknowledgement and assessment process update, promised outcome not present); Commonwealth Ombudsman evidence email (2; delivery failed due to 26 MB size exceeding 20 MB limit); Federal Court general enquiries (5; procedural clarification and referral to independent legal advice); IBAC CASE-20231101 (5; acknowledgement/assessment, outcome unresolved); NDIS Commission shared-material thread (3; response located, merits not yet classified). Other institutional candidates include VCAT, AFSA, IMHA, ASIC, AHRC, MHCC, NDIA, MPs and Governor-General's office. Thread counts are raw, not unique. No completeness claim.


## 1 January 2027 — 2023 Q1 page 5

- [2023 Q1 page 5](2027/2027-01-01-gmail-continuation-2023-q1-page-5.md): cumulative pages 1–5 returned 250 raw thread-summary rows; page 5 still returned a continuation token. Three full threads were examined: National Justice Project (4 messages; substantive response, scope/capacity decline and referral), Commonwealth Ombudsman PID submission (3 messages; sent submission and later forwarding, no Ombudsman reply in this thread), and NDIA/NDIS Commission provider-registration reasons request (1 sent message; no reply located in this thread). Additional candidates include MP Michael Sukkar, Government House Victoria and Governor-General's office. No completeness claim.


## 2 January 2027 — all-domain Gmail continuation

- [2 January Gmail continuation — 2023 Q1, 2023 Q2, 2022 Q4 and 2027 recent mail](2027/2027-01-02-gmail-continuation-2023-q1-q2-2022-q4-and-2027-recent.md): fresh sent-mail queries retrieved 150 rows across pages 1–3 of 2023 Q1 (continuation remains), 150 rows across pages 1–3 of 2023 Q2 (continuation remains; one SUSPICIOUS_CONTENT omission on page 1), 100 rows across pages 1–2 of 2022 Q4 (continuation remains), and 7 rows for 1–2 January 2027 (no continuation token). Selected full threads include AAT 2021/7478 procedural direction, Federal Court FOI acknowledgement and processing update, Federal Court general procedural guidance, and Victorian DFFH housing reassessment advice. Current 1 January correspondence includes an IBAC automated acknowledgement, Disability Advocacy NSW request with no reply in that thread, The Guardian automated acknowledgement, and multiple separate delivery failures/delays. 407 is the total raw row count for these four partitions in this run, not a deduplicated unique-thread count. Cross-batch reconciliation, remaining pagination, attachment recovery and later-outcome searches remain outstanding. No completeness claim.


## 3 January 2027 — Gmail continuation: 2023 Q1/Q2 and 2022 Q4

- [3 January batch — 2023 Q1 pages 1–7, 2023 Q2 pages 1–7, 2022 Q4 pages 1–6](2027/2027-01-03-gmail-continuation-2023-q1-q2-2022-q4-pages-5-7.md): 348 raw rows for 2023 Q1 (7 pages, exact query exhausted); 323 raw rows for 2023 Q2 (7 pages, exact query exhausted; one suspicious-content omission remains recorded from page 1 in an earlier run); 300 raw rows for 2022 Q4 (6 pages, continuation token remains). Total 971 raw rows, not deduplicated unique threads. Selected full institutional threads include Comcare/AAT conciliation response, Victorian Justice FOI routing, NDIA PID response confirmation, NDIA plan approval notice, IGIS jurisdiction response, Comcare claim-status update, DSS disability advocacy response and NDIS Commission complaint-routing response. Source wording and Gmail links are in the batch file. NDIA plan and PID response attachment contents remain unexamined. Cross-batch deduplication and later-outcome searches remain outstanding. No completeness claim.
