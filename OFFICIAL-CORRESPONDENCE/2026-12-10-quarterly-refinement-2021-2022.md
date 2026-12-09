# Quarterly refinement search — 10 December 2026

To reduce the broad annual search windows, eight quarterly sent-mail searches were run for 2021 and 2022. Each query searched recipient domains gov.au, org.au, edu.au and com.au in To or Cc. Each returned at most 50 threads. Gmail supplied no continuation token in any of these responses, even where the result estimate was higher than 50.

| Period | Gmail estimate | Returned | Pages | Continuation token |
|---|---:|---:|---:|---|
| 2021 Q1 | 1 | 1 | 1 | No |
| 2021 Q2 | 61 | 50 | 1 | No |
| 2021 Q3 | 225 | 50 | 1 | No |
| 2021 Q4 | 285 | 50 | 1 | No |
| 2022 Q1 | 195 | 50 | 1 | No |
| 2022 Q2 | 167 | 50 | 1 | No |
| 2022 Q3 | 205 | 50 | 1 | No |
| 2022 Q4 | 506 | 50 | 1 | No |

Total records returned across these eight quarterly queries: **351**. This is not a deduplicated total across all historical searches, and quarter-boundary threads may be returned in more than one partition if different messages in a thread fall in different periods. The connector did not provide continuation tokens; the 50-result ceiling therefore remains a material omission. Further subdivision into months or weeks is required for periods with estimates above 50.

No full-thread body retrieval or response-status classification was performed in this refinement pass. Do not infer that unreturned threads are absent, or that a sampled thread is unanswered.
