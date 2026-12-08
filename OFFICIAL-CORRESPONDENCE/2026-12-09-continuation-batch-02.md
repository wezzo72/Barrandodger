# Gmail correspondence continuation — 9 December 2026

Repository: `wezzo72/Barrandodger`
Source mailbox: connected Gmail account
Search type: broad sent-mail date partitions, followed by focused full-thread retrieval.

## Search coverage in this run

Executed seven disjoint calendar-year searches:

- `in:sent after:2020/01/01 before:2021/01/01`
- `in:sent after:2021/01/01 before:2022/01/01`
- `in:sent after:2022/01/01 before:2023/01/01`
- `in:sent after:2023/01/01 before:2024/01/01`
- `in:sent after:2024/01/01 before:2025/01/01`
- `in:sent after:2025/01/01 before:2026/01/01`
- `in:sent after:2026/01/01 before:2027/01/01`

Each request used page size 50. The search tool returned up to 50 threads for each year but did not supply a continuation token in these responses. Therefore the returned records are only first-page samples, not exhaustive annual inventories. Visible lower-bound estimates included 76 for 2020, 941 for 2021 and 1,679 for 2022; the remaining estimates were present in the tool response but not retained in this batch note. Broad sent-mail results also include personal, commercial and automated mail, so recipient screening is still required.

## Additional threads examined

### 1. Comcare reconsideration correspondence
- Thread ID: `17b9f97cbd98aeca`
- Date: 1 September 2021
- Subject: `ATT BERNADETTE WHITE & ATT OF PAUL FOWLER- RESPONSE BY 11.30am TOMORROW`
- To: Comcare reconsiderations team
- Messages: 1
- Gmail: https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1709671847715974858
- Classification: sent complaint / request for response; no reply is present in this thread as retrieved. This is not proof that Comcare never replied elsewhere.
- Content review: body retrieved. It includes the sender's challenge to the 13 August 2021 reconsideration outcome, questions about the employment/coverage basis, requests for records and a response deadline. It also contains extensive allegations and sensitive personal material; full public reproduction requires careful removal of private third-party details and direct identifiers.

### 2. NDIS Commission ministerial escalation
- Thread ID: `17eb9b50eaea87e7`
- Date: 2 February 2022
- Subject: `ATT MINISTER REYNOLDS NDIS/A`
- To: NDIA feedback/enquiries and NDIS Commission engagement/contact centre; disability-sector recipient also included
- Messages: 2
- Gmail: https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1723642054240274407
- Classification: outgoing escalation followed by automated NDIS Commission acknowledgement. The acknowledgement confirms receipt by the Engagement inbox, not a substantive resolution.
- Content review: both bodies retrieved. The outgoing message contains sensitive personal information and allegations about named third parties; it is not reproduced in this batch record.

### 3. Attorney-General multi-agency escalation
- Thread ID: `18421be179e05b58`
- Date: 29 October 2022
- Subject: `Urgent`
- To: Australian Government Solicitor
- CC: senior hospital contact, AHPRA, ASIC, IBAC, AAT registry, WorkSafe Victoria and Victorian Premier's office
- Messages: Gmail reports 6 messages; metadata retrieval exposed 5 message headers.
- Gmail: https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1747990260599511896
- Classification: multi-agency sent escalation with several same-day follow-ups. No external substantive reply is visible in the retrieved headers; this cannot be called unanswered without checking all six messages and later related threads.
- Content review: body retrieval performed. The correspondence contains highly sensitive personal and health information and allegations about identifiable individuals. It is not reproduced here.

## Status distinctions applied

- **Automated acknowledgement:** NDIS Commission message in thread 2.
- **Substantive response:** none established in these three threads.
- **Unanswered in-thread:** thread 1 has only the outgoing message; thread 3's returned headers show sender follow-ups but do not establish whether a reply exists in the sixth message.
- **Unresolved elsewhere:** all three require cross-thread follow-up searches before a mailbox-wide status can be assigned.

## Counts for this run

- Calendar-year broad sent searches: 7.
- First-page results requested: up to 50 per year (maximum 350 result slots; duplicates across years are not expected because the date ranges are disjoint).
- New unique threads fully opened for review: 3.
- Messages in those threads: 1 + 2 + 6 reported by Gmail = 9.
- Full body retrievals performed: 3 threads.
- New full-body public transcripts committed in this batch: 0. This is deliberate: the retrieved bodies include sensitive personal and third-party material, and this run did not complete a safe, line-by-line redaction pass. The original messages remain in Gmail at the links above.

## Gaps and next work

1. Search each year in smaller monthly or quarterly partitions and continue with every returned page token. If Gmail supplies no token despite a high estimate, split the date interval further.
2. Filter broad sent results for institutional recipients across government, regulator, health, disability, police, legal, insurance, advocacy, university, ombudsman and elected-office domains.
3. Deduplicate by Gmail thread ID across all query families and previous batches.
4. Open each relevant thread and classify every message as outgoing, acknowledgement, substantive response, delivery failure or follow-up.
5. Preserve complete bodies only after removing credentials, financial identifiers and unnecessary third-party personal information; retain an omission log.
6. Search incoming mail for related replies so “unanswered” is not inferred from sent-mail results alone.

**Completeness statement:** this batch is a partial search sample. No claim is made that all historical sent correspondence has been collected.
