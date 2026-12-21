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
