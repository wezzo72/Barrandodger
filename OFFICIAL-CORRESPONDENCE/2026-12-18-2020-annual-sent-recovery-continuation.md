# 2020 annual sent-mail recovery — continuation record

Date prepared: 18 December 2026  
Repository: `wezzo72/Barrandodger`  
Search: Gmail `in:sent after:2020/01/01 before:2021/01/01`  
Coverage window: 1 January–31 December 2020 (Gmail date operators; UTC message dates displayed by connector).

## Search and pagination

- Page size: 50.
- Page 1: 50 thread records; Gmail supplied continuation token `04285853906893481251`.
- Page 2: 26 thread records; no further continuation token.
- Total returned across the two pages: 76 thread records.
- Distinct IDs were not independently exported as a complete 76-row machine-readable inventory in this run. Earlier quarterly 2020 batch separately reported 76 unique IDs; these counts are not added together because the annual and quarterly searches overlap.
- Search estimate reported 201 on the first page and 26 on the continuation response. This inconsistency is retained as a connector/search-estimate limitation, not resolved by assuming 201 results or treating the 76 returned records as exhaustive.
- No omission-reason counts were returned in the captured responses.
- The query is a mailbox-wide sent-folder search, not limited to government domains. A thread can include incoming replies because a sent message exists somewhere in the conversation.

## Institutional/public-service leads visible in the retrieved pages

| Thread ID | Date (UTC) | Recipient | Subject | Gmail thread |
|---|---|---|---|---|
| `175fcd0af4eab98c` | 2020-11-25 | admin@vocat.vic.gov.au | Re: 2017/2691 - VOCAT Enquiry | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1684290232602245516) |
| `175582dc1c3ba276` | 2020-10-24 | info@afca.org.au | Re: Complaint with Bendigo and Adelaide Bank Limited, case number 758027 | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1681393917770834550) |
| `171fb95c9476e9d6` | 2020-05-09 | help@mhcc.vic.gov.au | Medical malpractice and professional misconduct by a GP | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r-3786920526351618753) |
| `170b1f6266d86b0d` | 2020-03-06 | enquiries@ovic.vic.gov.au | From Richard William Mclean | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r821358366197632808) |
| `17369442b90a75a5` | 2020-07-19 | chloe.turner@creative.vic.gov.au | Artist support | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r2354584898586206832) |
| `1762abac5799c29f` | 2020-12-03 | familylaw@rctlaw.com.au | Your Enquiry | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1685097967282406047) |
| `175fcd0af4eab98c` | 2020-11-25 | admin@vocat.vic.gov.au | Re: 2017/2691 - VOCAT Enquiry | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1684290232602245516) |

The candidate table is deliberately selective; it is not the complete 76-thread inventory. No unnecessary personal contact, date-of-birth, financial account, or third-party personal data is reproduced here.

## Full-thread inspection performed

Five selected threads were requested from Gmail using the full plain-text thread retrieval operation:

- `1762abac5799c29f` — Ryan Carlisle Thomas family-law enquiry, 3–4 December 2020, 3 messages. Incoming enquiry response and acknowledgement; the retrieved conversation does not establish whether a legal appointment occurred.
- `175fcd0af4eab98c` — VOCAT enquiry, 25 November 2020, 1 message in the returned thread object. It contains the sender's follow-up and quoted prior VOCAT advice. This is not evidence of a later VOCAT response to that follow-up.
- `175582dc1c3ba276` — AFCA complaint correspondence, 24 October 2020, 1 message in the returned thread object. Sender asks for the original complaint; no incoming answer appears in this returned thread.
- `171fb95c9476e9d6` — Mental Health Complaints Commissioner, 9 May 2020, 1 message. Sender's initial enquiry; no reply appears in this returned thread.
- `17369442b90a75a5` — Creative Victoria arts support, 19–23 July 2020, 5 messages. Multiple substantive guidance messages from Creative Victoria and sender follow-ups; guidance about VicArts and other grant opportunities is not a grant approval or determination.

The complete body payloads were retrieved in this run, but a complete, privacy-screened transcript export for these five threads has **not** yet been committed as a separate full-thread transcript file. The summaries above are status notes, not substitutes for the source messages.

## Classification rules

- **Acknowledgement:** confirms receipt or indicates that a response/call is awaited.
- **Substantive response:** addresses the issue or provides procedural guidance; not necessarily a final determination.
- **Unanswered in retrieved thread:** no incoming response is present in the retrieved conversation. This does not prove no response exists elsewhere or in a later separate thread.
- **Unresolved follow-up:** a sender follow-up appears without a subsequent substantive answer in the retrieved thread.
- **Delivery failure:** must be recorded separately and must not be called institutional non-response.

## Gaps and next actions

1. Export all 76 thread IDs with per-thread dates, all To/Cc/Bcc recipients, subject, message count and Gmail link; deduplicate against the quarterly records.
2. Retry full-thread preservation for every institutional/public-service candidate, preserving exact source wording while removing credentials, financial account identifiers and unnecessary third-party personal data.
3. Search 2020 in narrower monthly/weekly partitions and recipient domains because the search estimate (201 versus 76 returned) remains inconsistent. Do not infer exhaustive coverage from the absence of a continuation token alone.
4. Continue the same date-partitioned, paginated recovery for 2021–2024 and reconcile overlaps with existing batch inventories.
5. Download and hash relevant attachments only after confirming their relevance and applying the same privacy screening.

**Status: partial recovery. 2020 is not certified complete.**
