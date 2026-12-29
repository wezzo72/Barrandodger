# All-domain historical sent-mail coverage ledger — 22 December 2026

Mailbox searched: connected Gmail account. Each query used `in:sent` without a recipient-domain restriction and a year-bounded date interval.

| Year | Query date interval | First page returned | Gmail lower-bound estimate | Continuation token |
|---|---|---:|---:|---|
| 2026 | 2026-01-01 to 2026-12-31 | 50 | 201+ | Present |
| 2025 | 2025-01-01 to 2025-12-31 | 50 | 201+ | Present |
| 2024 | 2024-01-01 to 2024-12-31 | 50 | 201+ | Present |
| 2023 | 2023-01-01 to 2023-12-31 | 50 | 201+ | Present |
| 2022 | 2022-01-01 to 2022-12-31 | 50 | 201+ | Present |
| 2021 | 2021-01-01 to 2021-12-31 | 50 | 201+ | Present |
| 2020 | 2020-01-01 to 2020-12-31 | 50 | 201+ | Present |

## Interpretation

These are search-page retrieval counts, not complete annual thread counts. Gmail's reported estimate was 201 for each query in this connector response and must be treated as a lower bound, not as an exact count. Every annual query returned a continuation token. No year in this ledger is complete.

For 2026, page 1 and page 2 were retrieved in the 22 December continuation batch. Page 2 also returned a continuation token. For 2025–2020, only page 1 was retrieved in this cross-year coverage check; all later pages remain outstanding.

## Why domain-neutral searching matters

The archive must not assume that relevant correspondence ends at `.gov.au`. The scope includes statutory authorities, private disability and health providers, legal services, insurers, ombudsmen, police, tribunals, elected representatives, advocacy bodies, media organisations and other institutions. Recipient-address screening is only a discovery aid. Every candidate thread must be opened and classified.

## Current limits and gaps

- The all-domain history has not been exhausted for any year.
- Search-page rows must be deduplicated by Gmail thread ID across overlapping query strategies.
- A thread can include multiple messages, automated delivery reports, replies from recipients, or forwarded/quoted content. Thread message count is not equivalent to complaint count.
- The prior 2026 five-page batch record and the 22 December page 1–2 retrieval may overlap. Reconcile by thread ID; do not sum these as separate unique inventories.
- Full bodies and attachments have not been preserved for every candidate.
- No statement that a message was unanswered should be made until the relevant thread and subsequent mailbox searches have been checked.

**Coverage status: partial discovery only.**


## 23 December 2026 date-partition checks

| Query | Returned | Estimate | Continuation | Status |
|---|---:|---:|---|---|
| `in:sent after:2026/12/21 before:2026/12/24` | 6 | 6 | Absent | Retrieved date window |
| `in:sent after:2026/12/01 before:2026/12/16` | 50 | 201+ | Present | First page only |
| `in:sent after:2020/01/01 before:2020/04/01` | 15 | 15 | Absent | First page only |
| `in:sent before:2020/01/01` | 50 | 201 | Present | First page only; includes 2019 records |

The 2019 results establish that a 2020–2026-only scope would omit earlier correspondence. All these inventories require pagination and deduplication by Gmail thread ID. The new 21–22 December batch preserves complete text bodies for two selected threads; remaining messages and attachments are outstanding. Search results are not proof of institutional response status until full threads are reviewed.


## Pagination advanced on 23 December 2026

A fresh first-page query was followed by the returned `nextPageToken` for each of these partitions: `in:sent after:2026/12/01 before:2026/12/16` (page 2: 50 rows; another token present) and `in:sent before:2020/01/01` (page 2: 50 rows; another token present). Page 2 is recorded in `INVENTORY/2026-12-23-pagination-page-02.md`. These are additional discovery rows, not deduplicated totals or full-body records.


## 25 December 2026 date-partition check

Query: `in:sent after:2026/12/24 before:2026/12/26`. Gmail returned 2 thread summaries (estimate 2), no continuation token. Two distinct IDs were opened: a 44-message multi-recipient appeal/delivery-status thread and a two-message xAI proposal thread. The latter received only an automated unmonitored-mailbox notice. This date window's returned set was retrieved, but the wider 2026 and historical searches remain incomplete. Attachment bytes and cross-batch deduplication remain outstanding.


## 26 December 2026 continuation

| Query | Page 1 | Page 2 | Estimate | Continuation after final page | Status |
|---|---:|---:|---:|---|---|
| `in:sent after:2026/12/24 before:2026/12/27` | 4 | — | 4 | No | Exact date-window result set retrieved; 4 thread IDs, 119 thread messages total |
| `in:sent after:2019/01/01 before:2020/01/01` | 50 | 1 | 51 | No | Exact 2019 annual result set paginated to exhaustion; 51 rows, screening and deduplication against existing records remain |

The 2026 date-window result includes entire threads that matched messages within the period, including one thread whose first message dates to 21 December. Thread IDs: `1a2ad25c17f83c7f`, `1a2ac144f38b47e8`, `1a29a94d685c1de0`, `1a2a59966c3394ef`. Their Gmail messageCount values sum to 119. This is not a unique correspondence count.

The 2019 annual search's page two contained one additional thread (`169569ff8f89869c`), one message dated 7 March 2019. No further token was returned. AHPRA thread `16e0ed2516f23ae9` (3 messages) was reopened and preserved in `HISTORICAL/2019-AHPRA-notification-00415796-full-thread.md`; it may overlap existing historical entries and must be deduplicated by thread ID.

**Current status:** 2019 exact annual query paginated to exhaustion, but its 51 rows are not all classified. 2026 exact recent date window paginated to exhaustion, but the annual 2026 history remains incomplete. Other years and attachment recovery remain outstanding.


## Additional 2019 historical threads opened — 26 December 2026

Three 2019 candidate threads from the annual paginated search were opened and preserved in `HISTORICAL/2019-NDIS-and-NHPOPC-correspondence.md`:
- `16d61fa2b8eca63c`: NDIS emergency request to remove a residential address from a public provider listing; one sent message, no reply in this thread.
- `16eb985f16749273`: NHPOPC complaint follow-up; thread includes the office's request for further information and sender's request for an extension. Partial procedural response, no final disposition in this thread.
- `16d041edaef13367`: NDIS Commission provider details update; one sent message, no reply in this thread.

Public copy redacts the residential address, phone numbers, provider registration identifier and email addresses. The raw Gmail records remain the source. These IDs should be reconciled against prior batches; they are not assumed to be new unique threads.


## 27 December 2026 pagination continuation

- 2025 annual all-domain sent query: pages 2–6 retrieved in the 27 December continuation (216 rows); with page 1 previously recorded (50 rows), the exact query's six pages returned 266 thread-summary rows. Page 6 returned 16 rows / 80 thread messages and no next-page token. This exhausts pagination for that exact Gmail query only. Cross-batch ID deduplication and full-body classification remain outstanding.
- 2017 annual all-domain sent query: six pages retrieved, 268 thread-summary rows and 281 thread messages by Gmail metadata. Page 6 returned 18 rows and no next-page token. A recipient screen found no obvious government, police, court, Ombudsman, NDIS, health, AFCA, ICC or human-rights institutional addresses in the six returned page summaries. The search included private correspondence and may include thread messages outside 2017.
- 2018 annual all-domain sent query: 22 thread summaries, no next-page token. No clear formal public-institution case correspondence identified in the visible summaries.
- 26 December 2026 recent partition: 13 thread summaries / 397 messages; estimate 15 with two spam-filtered omissions; no next-page token.
- Outstanding: pre-2017 date ranges; complete 2026 pagination; cross-batch deduplication; full message/attachment preservation; and security-filtered Gmail omissions. No completeness claim.


## 28 December 2026 — continuation

| Query | Pages retrieved this run | Rows returned | Estimate | Further token | Status |
|---|---:|---:|---:|---|---|
| `in:sent after:2026/12/26 before:2026/12/29` | 1 | 20 | 22 | No | Two SPAM-filtered omissions; no token |
| `in:sent after:2023/12/31 before:2025/01/01` | 1–4 | 200 | 201+ | Yes after page 4 | Continue page 5 onward; thread dates can cross year boundaries |
| `in:sent after:2015/12/31 before:2017/01/01` | 1–3 | 113 (50 + 50 + 13) | page 3 showed 13 | No after page 3 | Exact query pagination exhausted; thread screening and deduplication outstanding |

Selected full-thread review: AAT/NCAT thread `192707f86b5b3746` (4 messages; AAT further-material request and NCAT procedural/legal-help response); NDIS multi-recipient thread `1916dd4f38bd680e` (3 messages; sent request and two NDIA recipient failures). Additional opened candidates: NDIS Commission FOI thread `179ee34862cbf61f` (9 messages; includes substantive FOI validity guidance); NCAT/NDIS escalation thread `19246bd80d9b49e2` (3 messages; sensitive user-authored material withheld from public reproduction pending redaction and evidence classification).

The 2016 third page surfaced two academic-contact subjects concerning Professor Toby Walsh; these remain leads, not formal institutional complaints. A credential-like subject was excluded from the public inventory. Search-result omissions include two SPAM-filtered items in the recent date window; Gmail may also filter confidential, encrypted or suspicious messages. Attachments and global thread-ID deduplication remain outstanding. **Coverage remains partial.**


## 28 December 2026 — 2024 pagination completion and additional thread review

The exact 2024 annual all-domain sent query was replayed and paginated through six pages: 50, 50, 50, 50, 50 and 38 rows, total **288**; page 6 returned no further token. The query estimate appeared as 201+. Thread results can contain messages from outside 2024, so 288 is the number of thread-summary rows returned by this query, not a count of strictly 2024-dated conversations or deduplicated unique institutional cases.

Additional threads opened: IBAC acknowledgement `18efbb057a590b49` (4 messages; automated receipt and assessment-process guidance, no decision in thread); multi-recipient ICAC/IBAC-related thread `18efa73d99e04fc6` (5 messages; delivery failures and no substantive institutional reply in the retrieved thread); multi-recipient Legal Aid/Ombudsman/AGS/parliamentary letter `18eee9275f4ac9ea` (1 sent message; no reply in thread). Sensitive user-authored allegations and personal/legal details are not reproduced in the public archive.

The 2016 annual query was exhausted at 113 rows over three pages (50 + 50 + 13), with no further token; recipient screening remains incomplete and two academic-contact leads were noted. The recent 2026-12-27/28 query returned 20 thread rows against estimate 22; Gmail identified two SPAM-filtered omissions and returned no continuation token. Remaining gaps include cross-year deduplication, full thread classification, attachment retrieval, security-filtered content, and unfinished annual searches for other years. Coverage remains partial.


## 29 December 2026 continuation

- Recent sent query 27–29 December: 9 thread rows, no continuation token, no security omissions reported. Two institutional candidate threads were opened: NSW Police subpoena correspondence (6 messages) and a broad multi-agency message blocked by Gmail sending limit (2 messages; message was not sent).
- 2023 Q3 sent query: 11 pages, 506 thread rows, no further token; one suspicious-content omission reported.
- 2023 Q4 sent query: 4 pages, 178 thread rows, no further token; one suspicious-content omission reported.
- Full thread bodies retrieved for NDIA section 100 internal review notification (3 messages; decision PDF still not inspected), Victoria Police assistance correspondence (6 messages), NDIA ministerial representation acknowledgement (3 messages), and IBAC PID follow-up (2 messages). Full police-originating wording and institutional responses are transcribed in the dated batch; unnecessary sensitive user-authored content is excluded.
- Additional WIC/WorkSafe, Legal Services Board Victoria, National Redress Scheme and Thorne Harbour Health threads are candidates for full review. Gmail links and IDs are in the batch record.
- These page totals are query rows, not deduplicated unique institutional thread totals. Two suspicious-content omissions, cross-batch reconciliation, attachment recovery, and remaining years/quarters are outstanding. No completeness claim.


## 30 December 2026 continuation

- 2023 Q2 (`after:2023/04/01 before:2023/07/01`): page 1 = 50 thread rows; page 2 = 50 thread rows; continuation token remains after page 2. Page 1 reported one SUSPICIOUS_CONTENT omission. This exact query is not exhausted.
- 2022 Q4 (`after:2022/10/01 before:2023/01/01`): page 1 = 50 thread rows; continuation token remains. This exact query is not exhausted.
- 29–30 December 2026 (`after:2026/12/29 before:2026/12/31`): 2 thread rows / 34 messages by thread metadata; no continuation token.
- Six selected threads fully retrieved for review: NDIS Commission (3), PWDA (10), IBAC CASE-20231101 (4), IBAC CASE-20233846 (2), PM&C FOI (3), IMHA (6). Classification and Gmail links are in the 30 December batch record.
- The NDIS Commission thread lists the 28 October 2022 provider-registration decision PDF; the attachment is not yet downloaded or examined. Other attachments remain uncollected.
- No annual or whole-mailbox completeness claim. Cross-batch thread-ID reconciliation, later outcome searches, outstanding pages and security-filtered content remain open.
