# Email archive continuation — 8 December 2026

## Scope and method

Connected Gmail account: `richarddrawsstuff@gmail.com`.

This batch searched sent mail in calendar-year partitions using 20 named institutional recipient domains spanning government, regulators, police, health, disability providers, legal services, elected representatives, education, insurers/financial complaints and other public services. Domains searched: `ndis.gov.au`, `ndiscommission.gov.au`, `police.nsw.gov.au`, `health.nsw.gov.au`, `justice.nsw.gov.au`, `legalaid.nsw.gov.au`, `ombo.nsw.gov.au`, `ombudsman.gov.au`, `humanrights.gov.au`, `tag.nsw.gov.au`, `ablepointaustralia.com.au`, `diversitaswa.com`, `bsl.org.au`, `afca.org.au`, `parliament.vic.gov.au`, `vu.edu.au`, `rch.org.au`, `comcare.gov.au`, `servicesaustralia.gov.au`, and `icac.nsw.gov.au`.

Each year was split into four grouped-domain Gmail searches, with page size 50 per query. Thread IDs were deduplicated within each year. Search estimates are lower-bound estimates returned by Gmail and overlap across recipient domains; they must not be added as unique correspondence counts.

## Search results

| Year | Domain-group queries | Results returned across query pages | Unique thread IDs after deduplication | Gmail estimates by query |
|---|---:|---:|---:|---|
| 2026 | 4 | 200 | 55 | 749; 691; 758; 395 |
| 2025 | 4 | 200 | 94 | 258; 296; 159; 62 |
| 2024 | 4 | 98 | 62 | 62; 25; 7; 16 |
| **Total unique across these three disjoint years** | **12** | **498** | **211** | Not additive |

These are a targeted domain sample, not the complete historical sent-mail corpus. In 2026 and 2025, all four queries reached the 50-thread page-size ceiling. The search tool did not return continuation tokens in those responses, despite estimates substantially exceeding returned results. This means older or less-relevant matches in those year/domain groups remain uncollected. The 2024 groups returned fewer than 50 results each, but this batch did not independently verify all recipient domains or all other years.

## Full threads retrieved and preserved in this batch

1. [2024/7082 ART — Listing Notice correspondence](FULL-THREADS/1956f3cbb0a28b6d-2026-12-08-preserved.md) — Gmail thread ID `1956f3cbb0a28b6d`; 21 messages retrieved in the full thread response. Includes an incoming ART listing notice, the user's subsequent correspondence, delivery failures, an Ombudsman NSW postmaster failure, and an IBAC response. The user's attachments are inventoried by filename in the preserved transcript; the attachments themselves are not stored as binary files by this commit.
2. [2024/7082 ART — General Correspondence](FULL-THREADS/194cf622471888d4-2026-12-08-preserved.md) — Gmail thread ID `194cf622471888d4`; 5 messages retrieved. Includes an incoming ART correspondence, two sent follow-ups, and a delivery failure. A PDF attachment is inventoried by filename; its binary is not included in this commit.
3. [Evidence — multi-institutional distribution](FULL-THREADS/19aaed4708bef7e4-2026-12-08-preserved.md) — Gmail thread ID `19aaed4708bef7e4`; 50 messages retrieved. The thread includes a sent evidence package, many automated delivery-status notices, an NDIS Commission complaints response, and brief media acknowledgements. This is not a 50-message substantive response count.

Earlier preserved thread files and inventories remain in the [CC multi-agency archive](https://github.com/wezzo72/Barrandodger/tree/main/OFFICIAL-CORRESPONDENCE/CC-MULTI-AGENCY).

## Response-status interpretation

- **Substantive reply located:** The Evidence thread includes a response from `complaints@ndiscommission.gov.au` dated 23 November 2025. It is a substantive institutional response and should not be described as unanswered.
- **Acknowledgement / media receipt:** The same thread includes brief media acknowledgements; these are not substantive determinations.
- **Delivery failures:** Several threads contain DSNs and postmaster notices. A message sent to an address is not proof of delivery where a failure notice exists.
- **Unresolved follow-up:** ART correspondence in the 2024/7082 threads contains sent follow-ups and mixed delivery outcomes. These records require message-by-message examination before any definitive unanswered classification.
- **Official incoming correspondence:** The ART listing notice and ART general correspondence are incoming official tribunal correspondence. They are not findings about the underlying allegations.

## Privacy and preservation notes

Message bodies were preserved as returned by Gmail, with automated replies and delivery notices retained because they form part of the delivery and response history. Public headers list institutional recipients only; personal/non-institutional recipient addresses are omitted. Obvious bank/payment identifiers and long numeric identifiers were masked in message bodies. Attachment filenames are listed where returned, but the actual attachment bytes are not embedded in these Markdown records. Original Gmail messages remain the source of record.

## Coverage limitations and outstanding work

- This batch covers only 2024–2026 for the 20 listed domains.
- The 2026 and 2025 domain searches hit the 50-result page ceiling. No continuation token was returned, so those query results are incomplete.
- 2024 results were below the page ceiling, but domain coverage is limited to the listed 20 domains.
- 2023 and earlier years were not completed in this batch.
- Recipient-domain coverage is not exhaustive: other `.gov.au`, `.org.au`, `.edu.au`, `.com.au`, international public bodies, law firms, insurers, health providers, local councils, parliamentary offices, and individual public officials may remain.
- No claim is made that the historical mailbox has been completely searched.
- Further work should use narrower date windows (month or quarter) for the high-volume years, search additional recipient domains and named institutions, retrieve all matching thread IDs, deduplicate globally, and classify each message chronologically.

Preservation principle: **PRESERVATION FIRST. EXAMINATION SECOND. CONCLUSION LAST.**
