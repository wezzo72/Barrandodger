# Email-correspondence examination — batch 07

**Date:** 18 December 2026  
**Status:** PARTIAL EXAMINATION. This file is an additional forensic work product. It does not alter or replace any original archive file.

## 1. Live Gmail search — dedicated CC distribution

A live Gmail search was executed using the query `in:sent cc:gov.au`, with pagination at 50 results per page. The connector returned six pages of 50 threads and a final page of 29 threads: **329 unique thread IDs were returned**. The search's initial `resultCountEstimate` was 201 and the final page reported 29, so the estimate metadata does not reconcile with the actual paginated return count. The returned set spans 2020–2026.

This is a materially different live mailbox result from the earlier repository inventory of 235 distinct thread IDs. The figures must not be added together. The 329 result is a fresh, paginated mailbox search for sent threads with a `.gov.au` CC match; it is not yet a proven complete population of every government or institutional CC because:
- it is limited to `.gov.au` in the CC field;
- it does not include all non-government CC recipients unless they share a thread with a government CC;
- Gmail returns the conversation when any message in the thread matches, so individual message-level headers must be inspected;
- the returned thread IDs must be reconciled against the earlier 235-thread inventory and the audit batches;
- all 329 threads still require full retrieval and message-by-message examination.

The first page includes threads from December 2026, November 2026, October 2026, June 2026, May 2026, and earlier. The 2020 AHPRA thread `17505d0c8668336c` is included in the live search results, confirming that the search reaches back to the older correspondence.

## 2. Actual Gmail thread retrieved and read in full

### NDIS Quality and Safeguards Commission — complaint 4-44418923357

Gmail thread ID: `1946282c5b87501c`  
Subject: `Thank You for Your Complaint # 4-44418923357 [SEC=OFFICIAL]`  
Messages: 3  
Source mailbox: connected Gmail account

The complete three-message thread was retrieved in plain text and read.

**Message 1 — 14 January 2025, 01:51:57 UTC**
- Sender: `complaints@ndiscommission.gov.au`
- Direct recipient: the account holder.
- The Commission confirmed receipt of a quality-of-care complaint lodged on 14 January 2025 and allocated it to its system under reference **4-44418923357**.
- The Commission explained that its Complaints Intake and Administration team is the first point of contact, takes complaint information and refers it to the relevant Complaints team for assessment and allocation to a Complaints Handling Officer.
- The Commission expressly stated that the intake team itself is unable to assess or resolve the complaint.
- Classification: formal receipt and system allocation / intake acknowledgement. It is not proof that a substantive investigation was commenced or completed.

**Message 2 — 14 January 2025, 05:46:14 UTC**
- Sender: the account holder.
- Direct recipients included the Commission complaints address and several other recipients; BCC included the sender's own account.
- The sender acknowledged the intake reply, asked for prompt allocation to a Complaint Handling Officer, and requested confirmation and a timeframe.
- Classification: outgoing follow-up. It does not itself establish a further agency response.

**Message 3 — 30 January 2025, 12:57:02 UTC**
- Sender: the account holder.
- Direct recipient: a non-government publishing address; BCC included the sender's own account.
- The message forwarded the earlier exchange.
- Classification: later forwarding copy, not an agency response.

**Finding:** The thread establishes receipt and allocation of complaint 4-44418923357 to the Commission's system. It does not establish the subsequent allocation to a Complaint Handling Officer, investigation, findings or final outcome. Those require cross-thread and reference-based searches.

## 3. Additional actual thread retrieved — ART matter 2024/7082

Gmail thread ID: `194630402d8fe776`  
Subject: `2024/7082 — RE McLean and National Disability Insurance Agency — General Correspondence`  
Messages: 4

The full thread retrieval returned four messages. The first two were read in full:
- **14 January 2025, 04:13:11 UTC:** ART Hobart Registry confirmed Member Williams had approved the applicant's requested in-person attendance at the Sydney Registry for a video directions hearing on 15 January 2025 at 10:00 AEDT. The Member and respondent were to attend remotely.
- **14 January 2025, 21:46:25 UTC:** the account holder sent a lengthy statement about SILS accommodation, disability support, housing, alleged institutional conduct and requested action. The message was addressed to the ART Registry and copied to NCAT Guardianship, NSW Trustee & Guardian and the Commonwealth Ombudsman. Assertions in the sender's statement are testimony/allegations, not findings by the Tribunal.
- The remaining two messages were present in the full-thread retrieval but the tool output was truncated before their complete bodies could be independently reviewed in this batch. Thread status: **PARTIAL**, not complete.

## 4. Additional live mailbox thread IDs requiring priority examination

The live paginated search includes these exact Gmail thread IDs, which are not to be confused with the older Gmail URL fragment IDs:
- `1a194ab94dc2f59b` — 1 November 2026, “URGENT SOS — 1 NOVEMBER 2026”, 4 messages; a multi-agency outgoing distribution with extensive To/CC fields.
- `1a259537ab30cc90` — 9 December 2026, “RE: Emergency”, 10 messages; includes an incoming message from `reconsideration@ndiscommission.gov.au`. The full 10-message thread output was truncated and requires message-by-message retrieval.
- `1a1a3cbb79123c7b` — 3–4 November 2026, “Re: Acknowledgement of Correspondence”, 8 messages; includes NSW Health Patient Safety & Quality correspondence and a secure PDF response whose contents remain to be retrieved and read.

The search result also exposed other multi-recipient threads, delivery-notification conversations, and messages dating back to 2020–2023. They remain in the 329-thread work queue.

## 5. Audit-file examination completed in this batch

The complete text of the 2025 audit files `2025-government-correspondence-audit-batch-01.md` through `batch-17.md` was retrieved in sequential groups and reviewed. The audit files record 162 opened threads and 5,539 messages across those batches, with 20 of the earlier 182 retrieved thread IDs still unopened. The 20 IDs are not enumerated in batch 17 itself and remain to be recovered from the source search records. The recorded message totals include sender copies, delivery notices, automated replies and follow-ups.

The complete text of the November 2026 audit files `2026-11-government-correspondence-audit-batch-01.md` through `batch-12.md` was retrieved and reviewed. The 12 batches record 126 distinct thread IDs and 3,870 messages. The final batch states that all 126 retrieved thread IDs were opened. This completes that retrieved subset only, not all November correspondence or the whole account.

### Defects and reconciliation items found in the existing audit files

1. November 2026 batch 12 lists Gmail thread links as `undefined` for all 16 entries. The corresponding source thread IDs must be recovered from Gmail, not guessed.
2. November 2026 batch numbering overlaps: batch 09 includes thread numbers 81–90, batch 10 restarts at 82–91, and batch 11 uses 91–100. The 126 thread IDs are stated as distinct, but the narrative thread numbers are not a reliable unique key.
3. The November 2026 monthly estimate (166) does not reconcile to the 126 distinct IDs returned by the five date windows.
4. The 2025 month-partitioned search records 182 distinct IDs, but only 162 were opened in batches 01–17; 20 remain unopened.
5. The 2025 audit search is limited to `in:sent to:gov.au`; it is not a complete all-recipient search.
6. The CC search's live Gmail result count (329) exceeds the earlier 235-thread repository inventory. The difference must be reconciled by exact thread ID and search scope.

## 6. Material agency response findings preserved from the 2025/2026 audit files

The audit files identify responses that must not be collapsed into “ignored” or “no response”:
- **NDIS Commission:** complaint intake acknowledgements, including formal reference 4-44418923357, which expressly distinguish intake from assessment/resolution.
- **Administrative Review Tribunal:** hearing listings, directions, legal-aid appointment arrangements and procedural inquiries in matter 2024/7082.
- **NSW Trustee & Guardian:** substantive communications about allowances, accommodation funding conditions, vehicle disposal and the internal review that set aside the original disposal decision.
- **Victorian Disability Worker Commission:** VDWC 104383 written jurisdictional response and recorded referral pathway.
- **South Australia Police Internal Investigation Section:** written responses that correspondence did not fall within its public-interest disclosure remit and would not be progressed under that pathway; the records also identify earlier reference C2025-2272.
- **Central Coast Local Health District:** a complaint closure / treating-team referral, and a separate secure-message notification containing a PDF response that still requires examination.
- **NSW Ageing and Disability Commission:** referral information and closure of its matter after noting that concerns had also been sent to other agencies.
- **NDIS Provider Registration, IBAC and NACC Inspector:** multiple automated receipt or jurisdiction notices. These are not merits findings.
- **NSW Ombudsman, NDIA and other recipients:** repeated sender-not-authorised, recipient-not-found, mailbox-full, message-size and security-policy failures. These are delivery or routing outcomes, not proof that the intended agency considered the substance.

## 7. Read-only assurance

No original source file, original email, original attachment, repository directory or existing evidentiary record was edited, renamed, moved or deleted in this batch. This file is a new, separate examination work product.

## 8. Continuation marker

Next actions:
1. Resume live Gmail CC query results by exact thread ID and capture every page's full thread metadata.
2. Retrieve each thread in full, then examine every message body and every To/CC/BCC occurrence.
3. Retrieve each attachment from its parent message and examine its complete content.
4. Recover the 20 unopened 2025 thread IDs and the 16 undefined November 2026 thread links from Gmail.
5. Reconcile the 329 live CC-search thread IDs with the prior 235 repository inventory and all year-based audit inventories.
6. Continue the 24-repository content examination using the default-branch tree snapshots in batch 06.

**Batch 07 status: PARTIAL. No completion certificate.**
