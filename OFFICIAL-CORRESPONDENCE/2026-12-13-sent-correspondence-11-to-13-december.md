# Sent correspondence continuation — 11–13 December 2026

**Collected:** 13 December 2026  
**Mailbox search:** Connected Gmail account; date-partitioned `in:sent` searches.  
**Coverage:** 11, 12 and 13 December 2026, each searched separately using `after:` and exclusive next-day `before:` boundaries.  
**Pagination:** Each partition returned fewer than 50 threads and supplied no continuation token. No page was skipped in the returned result set. Gmail estimates were 2 for 11 December and 7 for 12 December; 13 December returned no threads and no estimate.

## Counts and deduplication

| Partition | Returned thread records | Unique IDs in partition | Gmail estimate | Continuation token |
|---|---:|---:|---:|---|
| 2026-12-11 | 2 | 2 | 2 | None |
| 2026-12-12 | 7 | 6 | 7 | None |
| 2026-12-13 | 0 | 0 | No result | None |
| **Total** | **9** | **8** | — | — |

One thread (`1a26787da37f78f6`) appeared in both the 11 and 12 December partitions because the conversation contains sent messages on both dates. It is counted once in the deduplicated inventory.

## Deduplicated thread inventory

| Thread ID | Message count | Date(s) visible in result | Subject / identifying description | Recipient / response indicators | Gmail |
|---|---:|---|---|---|---|
| `1a26787da37f78f6` | 2 | 11–12 Dec | URGENT: X and Grok App Failure, Publishing Access and Outstanding Credit Request | Sent to X/Grok support and security; both messages in retrieved thread are sent by user; no provider response established in this thread. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r3300304341081828836) |
| `1a26773eca0f4a8b` | 29 | 11–12 Dec | “Demand to leave entrapment torture…” | Broad multi-recipient distribution involving service providers, NDIS, police, health, courts, oversight bodies, legal services, elected representatives and media. Thread includes incoming IBAC automated acknowledgement and multiple delivery-status notifications. Full recipient-by-recipient classification remains outstanding. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r3078180610321945640) |
| `1a26a92310587be4` | 2 | 12 Dec | Subject not populated in search summary | Sent message to several personal/secondary addresses; one subsequent bounce reported a full recipient inbox. Not classified as a public-institution complaint on available metadata. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r3818654105253008645) |
| `1a26a90a457b9f53` | 31 | 12 Dec | “RE: Go on-KILL ME!!!” | Includes incoming automated acknowledgement from the Inspector of the NSW ICAC, plus delivery failures to other recipients. The acknowledgement confirms receipt by that office, not substantive assessment or a decision. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r6245409628402192642) |
| `1a26a8fbc06364e0` | 21 | 12 Dec | “Re: Go on-kill me!” | Includes Guardian Opinion acknowledgement/standard response and multiple delivery failures, including Legal Aid and media addresses. No substantive agency determination established from the search summary. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r-2442479079593515647) |
| `1a26a8588a88b3f6` | 31 | 12 Dec | “Re: Go on-kill me - THE ATTEMPTED ERASURE OF BARRAN DODGER” | Includes IBAC automated acknowledgement and Guardian letters-address notice that the inbox is no longer monitored; further delivery failures. IBAC acknowledgement is receipt only. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r4002517256569940081) |
| `1a267f10713c7439` | 2 | 12 Dec | “Several of you think we're drunk.” | Incoming message from a non-government service followed by a sent reply. Personal correspondence; not counted as an agency response. Sensitive payment/contact details in the sent body are deliberately not reproduced here. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r-2442479079593515647) |
| `1a267a75d41779f8` | 29 | 11–12 Dec | “To: Able Point Management… Formal complaint, disputed payment, cancellation of support services and immediate demand for safe exit” | Thread includes an IBAC automated acknowledgement, Guardian letters-address notice and multiple delivery failures. Also includes extensive third-party recipient details; those are not reproduced in this public index. | [Open thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r7009875152858296715) |

## Response and delivery findings

1. **IBAC receipt acknowledgements:** The retrieved correspondence contains automated acknowledgements from `info@ibac.vic.gov.au` in threads `1a26a90a457b9f53`, `1a26a8588a88b3f6` and `1a267a75d41779f8`. The standard acknowledgement says the inbox is monitored during business hours, that complaints are assessed, and that copying IBAC on an email not directed to it or relevant to its role may not receive a response. These are acknowledgements, not findings that a complaint was accepted for investigation, assessed on its merits or determined.
2. **NSW ICAC Inspector acknowledgement:** Thread `1a26a90a457b9f53` contains an automated acknowledgement from the Inspector of the NSW Independent Commission Against Corruption. It establishes receipt by that office of the email to which the acknowledgement relates. The underlying complaint's scope, registration and disposition require further examination.
3. **Delivery failures:** Several messages in the multi-recipient threads generated bounces or blocked-delivery notices. Examples visible in retrieved snippets include addresses at Legal Aid Victoria and Queensland, UN bodies, the NSW health district, media organisations and other recipients. Each bounce is a delivery failure for the specific address and message, not evidence that the institution received and ignored it.
4. **Guardian letters inbox:** The Guardian automated notice says its letters inbox is no longer monitored and supplies alternative addresses. This is a routing notice, not a substantive response to the underlying allegations.
5. **No global unanswered finding:** The 21-, 29- and 31-message threads contain many replies, delivery notifications and quoted messages. Their message counts are not counts of agency responses. A complete message-by-message audit is still required before assigning unanswered status to individual requests.

## Full-thread preservation and privacy

The full-thread retrieval endpoint was used for eight candidate threads. The response was too large to safely publish as raw transcripts in this batch, and a subsequent metadata retrieval was rate-limited. Accordingly, this batch preserves the deduplicated inventory and the response/delivery findings observable in retrieved thread content, but **does not claim that eight complete message bodies have been committed as public transcripts**.

The source emails contain highly sensitive personal material, financial identifiers and extensive third-party contact information. Those details are intentionally excluded from this public batch. Original wording must be retained in a controlled private preservation copy before any redacted public transcript is prepared. No bank details, payment identifiers, personal phone numbers or unnecessary third-party addresses are reproduced here.

## Coverage gaps and next work

- The 11–13 December date partitions are complete for the Gmail results returned in this run; no continuation token was supplied.
- The 13 December search returned no matching sent thread at the time searched.
- Eight unique threads are inventoried; full body-by-body preservation and recipient-level classification remain incomplete.
- Broad multi-recipient threads require extraction of the original sent message separately from quoted content, automated replies and bounces.
- Earlier historical years and recipient domains remain under collection. This batch does not establish all-years coverage or mailbox completeness.
- Continue with the next unexamined historical date partitions, prioritising capped 2021 months and then progressing through the remaining years. Reconcile IDs against existing inventories before adding totals.
