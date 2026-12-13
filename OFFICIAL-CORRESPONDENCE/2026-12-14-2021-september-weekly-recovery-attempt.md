# 14 December 2026 — 2021 September weekly recovery attempt

## Purpose
Continue recovery of capped 2021 sent-mail searches by replacing monthly partitions with weekly date ranges. The 2021 monthly inventory identified September–December as capped at 50 results despite larger Gmail result estimates.

## Attempted coverage
Planned disjoint Gmail queries:
- `in:sent after:2021/09/01 before:2021/09/08`
- `in:sent after:2021/09/08 before:2021/09/15`
- `in:sent after:2021/09/15 before:2021/09/22`
- `in:sent after:2021/09/22 before:2021/09/29`
- `in:sent after:2021/09/29 before:2021/10/06`

## Execution result
The connected Gmail search service returned HTTP 429 (rate limited) on the initial weekly search and again on one retry. No query returned usable results in this run.

| Measure | Result |
|---|---:|
| Date partitions planned | 5 |
| Partitions successfully searched | 0 |
| Thread records retrieved | 0 |
| Unique thread IDs added | 0 |
| Full threads retrieved | 0 |
| New response classifications | 0 |

## Determination and limitations
This is a documented blocked attempt, **not a completed collection batch**. No correspondence has been added from these date ranges, and no conclusion about delivery, acknowledgement, substantive response or non-response can be drawn. The previously recorded September 2021 estimate and monthly cap remain unresolved. The same applies to October–December 2021.

The Gmail rate limit appears transient; the historical recovery should resume with these exact non-overlapping weekly partitions when the service accepts requests. Continue to paginate every partition whenever a `nextPageToken` is returned, and deduplicate thread IDs across date ranges before updating totals.

No message body or private data was published in this run.
