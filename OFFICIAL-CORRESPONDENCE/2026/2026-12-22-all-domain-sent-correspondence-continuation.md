# All-domain sent correspondence continuation — 22 December 2026

## Search coverage in this run

Mailbox: connected Gmail account. Search operator: `in:sent`; no recipient-domain restriction.

Date partition searched: 1 January–31 December 2026 (`after:2026/01/01 before:2027/01/01`).

- Page 1: 50 thread rows; continuation token present.
- Page 2: 50 thread rows; continuation token present.
- Page 2 was retrieved using the exact continuation token returned by page 1.
- The search estimate shown by Gmail was 201; this is a lower-bound estimate, not a verified total.
- Page 1 and page 2 are distinct chronological result slices; this run did not retrieve pages 3 onward.
- A prior batch record reports five pages / 250 threads for this same 2026 query. This run independently re-opened pages 1–2; it does not claim the remaining continuation was exhausted again in this run.
- Page 1 contains 50 distinct thread IDs. Page 2 contains 50 distinct thread IDs. The returned samples include a large number of mail-delivery notification threads; those must be linked back to their originating sent threads before counting underlying correspondence events.
- Candidate screening was performed using recipient addresses and subjects. This is a screening list, not a definitive institutional classification.

## Selected thread inventory and review

| Date (UTC) | Thread ID | Gmail message count | Subject | Recipients / institutional scope | Status at review | Gmail |
|---|---|---:|---|---|---|---|
| 2026-12-19 to 2026-12-21 | `1a28d3f2039b39de` | 64 | How fucking dare you? | Broad distribution including IBAC, NDIS Commission, NSW Police, NSW Health, NSW courts, NSW Ombudsman, NSW Trustee and Guardian, Legal Aid, Victorian Ombudsman, ADC and media | Mixed thread: IBAC automated receipt acknowledgement; Guardian Letters address-maintenance notice; multiple hard delivery failures; later delay notices. No substantive IBAC decision was located in the messages reviewed. | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r-3409286636663645394) |
| 2026-12-16 to 2026-12-17 | `1a27c51158f0bd3b` | 4 | Formal request for immediate human investigation, reinstatement, apology, preservation of evidence and full data recovery | YouTube Legal Support | Acknowledgement with complaint reference BXBXVNXNMHWRRX2FHBCZI4BNFA; subsequent procedural guidance; sender reports inability to access account to complete prescribed appeal/data request. Unresolved access/recovery issue; procedural response is not a substantive merits decision. | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r-4916412503896436458) |
| 2026-12-10 | `1a25eade3392457e` | 2 | Sukhi imprisoned for murder | Multi-recipient distribution including NSW Police, NSW Ombudsman, IBAC, NDIS Commission, NSW Trustee and Guardian, Legal Aid, NACC Inspector and international organisations | One sent message plus a Gmail sending-limit failure notice. The second message says the message was not sent. Do not count it as successful delivery or as an institutional acknowledgement. | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r7095010611468067309) |
| 2026-12-20 | `1a291b2fe18e4fbc` | 2 | Hello beautiful things | Diversitas WA, Able Point, NDIS Commission, NSW Trustee and Guardian | Sent message followed by a delivery-status failure notification. Delivery to each intended recipient requires recipient-level examination; thread subject is not a reliable description of the underlying correspondence. | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r-5353528185136674550) |
| 2026-12-13 | `1a26d4371691bfef` | 4 | Rachel-send John back NOW | Able Point, NDIS Commission, NDIS Agency, NDIS Review, NSW Ombudsman and media | Sent message with subsequent delivery-failure notices for some addresses. Full recipient-by-recipient delivery and response reconciliation remains open. | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r8895429979739261132) |
| 2026-12-21 | `1a299b380faad197` | 1 | Grok sabotaged my testimony and internationally significant online archives please HELP | xAI support, legal and safety | One sent message; no reply in this thread at retrieval time. This is a private-platform legal/support contact, not a government agency. | [Open Gmail thread](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-a:r460237246613856944) |

## Preserved response wording — IBAC

The 64-message thread above includes two messages from `info@ibac.vic.gov.au`. The relevant response text states:

> Thank you for your email. This is an automated response to confirm its receipt.

It says the inbox is monitored during business hours, describes how new complaints are assessed, and indicates that IBAC will contact the sender if further information is needed or when a decision is made. A second automated response on 21 December repeats the receipt wording. These are acknowledgements only. They are not findings, decisions, or confirmation that the allegations have been substantiated.

The same thread includes a Guardian Letters Editor notice that the address used is no longer monitored and gives replacement addresses. It also contains multiple mailer-daemon notices reporting invalid, rejected, blocked or unresolvable recipient addresses. Those failures are preserved as delivery evidence, not agency responses.

## Classification safeguards

- An automated receipt is an acknowledgement, not a substantive response.
- A delivery failure is not an agency refusal or silence.
- A sending-limit notice means the message was not sent; it must not be treated as delivered.
- A thread with many messages can aggregate many delivery notices around one original message. Message count is not the number of independent complaints.
- A reply from one recipient in a multi-recipient distribution does not establish that all recipients received or answered the message.
- The absence of a reply in one retrieved thread is not proof that no later response exists elsewhere in Gmail.

## Omissions and remaining work

- 2026 page 3 onward remains outstanding in this run; page 2 returned another continuation token.
- The full 2026 query is not complete.
- Earlier annual date partitions and non-government recipient domains across all years still require exhaustive retrieval and pagination.
- Full message bodies for the selected threads were retrieved from Gmail for review, but this batch preserves selected response wording and a structured audit rather than publishing every full body. Long multi-recipient material requires careful privacy review before full publication.
- Attachments were not downloaded or archived in this batch.
- Existing repository batch records may overlap with these same threads; the thread IDs above must be deduplicated against the master inventory before aggregate totals are updated.

**Status: incomplete. No claim of complete historical coverage is made.**
