# Initial Retrieval Status

**Recorded:** 24 December 2026  
**Period searched:** 24 June 2026 – 24 December 2026  
**Repository:** `wezzo72/Barrandodger`  
**Status:** Preliminary discovery only. Not a completed evidence collection.

## Connected Gmail accounts and initial search results

The connected Gmail service exposed these three accounts:

| Account | Sent-search estimated threads | CC-search estimated threads | BCC-search estimated threads |
|---|---:|---:|---:|
| richarddrawsstuff@gmail.com | 201+ | 9 | 1 |
| barrandodger@gmail.com | 201+ | 17 | 2 |
| wezbatiste@gmail.com | 18 | 0 returned | 0 returned |

These are Gmail thread search estimates/results, **not counts of unique individual emails**. The sent searches for the first two accounts returned a first page of 50 threads and indicated further pages were available. The third returned 17 threads. Some threads contain many messages, including automated delivery notices and replies. Searches overlap and must be deduplicated by account plus Gmail message ID before calculating totals.

The Gmail connector reported some filtered content in search results (including spam). Its search service excludes certain categories of content for security/policy reasons. Search results therefore cannot be represented as a complete mailbox export.

## Examples surfaced in initial discovery

The first search pages surfaced correspondence including:
- A 24 December 2026 proposal to xAI and an automated notice that the receiving mailbox was unmonitored.
- December 2026 correspondence involving IBAC, including automated receipt acknowledgements.
- A 22 December 2026 request concerning preservation of a YouTube documentary/whistleblower channel, with OAIC, ACCC and eSafety addresses in CC.
- Communications to community legal and disability organisations, together with delivery-delay and delivery-failure notices.
- A thread titled “URGENT: Disabled man and therapy dog need immediate practical assistance, safe accommodation and independent advocacy”, including a response stating the sender was outside that service's catchment area.
- Correspondence about DANSW, support and requests for assistance.

These are discovery examples only. They have not yet been individually retrieved, fully assessed, converted into PDFs, or independently classified in this archive.

## Important classification safeguards

- A delivery failure is not an unanswered communication by the intended recipient; delivery was not established.
- An automated acknowledgement confirms receipt only to the extent stated in that message. It is not a substantive response.
- A referral is not proof that assistance was delivered.
- A missing reply in the retrieved material is classified as **no identifiable response in the retrieved record**, not proof that no response exists elsewhere.
- An allegation remains an allegation unless corroborated by evidence.
- A documented omission requires comparison between the information supplied and the recipient's later response or action.

## Work still outstanding

1. Exhaust pagination for all search queries in all three accounts.
2. Run broader topic, organisation, sender, recipient, attachment and forwarded-message searches.
3. Retrieve every relevant thread in full and deduplicate all individual messages.
4. Retrieve and preserve each supported original attachment.
5. Generate and validate an individual PDF for each relevant message and a full thread record.
6. Build the chronological CSV and Markdown registers from retrieved messages.
7. Examine response status and issue coverage without inferring motive.
8. Generate the master chronology, report and SHA-256 manifest.
9. Conduct privacy/safety review before public release of third-party personal information.
10. Verify every uploaded file and publish exact GitHub paths.

No individual email PDFs, original attachments, completed register, master report or checksum manifest are claimed to have been created by this initial discovery step.


## Update — 24 December 2026, later retrieval pass

A further focused pass retrieved four additional threads (9 individual messages), including an urgent payment confirmation request with a delivery failure to the NSW Trustee and Guardian contact, an urgent funds-release request, four automatic acknowledgements/service-status notices in a copied escalation thread, and an NSW Ombudsman automatic receipt.

The selected retrieved subset now contains **16 threads and 73 individual messages**. Sixteen public-facing Markdown thread records are present in `email-archive/email-threads/`. The master CSV and Markdown register contain 16 thread-level entries. The master report includes the supplemental findings.

**Still not complete:** exhaustive pagination of all sent/CC/BCC searches; full retrieval of every relevant thread; one-PDF-per-message output; complete original attachment export; verified SHA-256 checksums; and a complete individual-message register. The repository is public. The published records are public-facing text derivatives with limited redactions, not raw EML/RFC822 originals. Do not treat the current subset as a complete six-month forensic export.
