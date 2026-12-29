# Gmail correspondence continuation — 30 December 2026

## Scope and method

Connected Gmail sent-mail searches were run without recipient-domain restrictions. Searches were partitioned by date and paginated at Gmail's 50-thread page limit. Thread IDs are the deduplication key. Counts below are raw search rows unless explicitly stated otherwise; the same conversation can cross date boundaries because Gmail returns a thread when any message matches.

## Search coverage

| Query | Page | Rows | Estimated results | Further page token | Omission |
|---|---:|---:|---:|---|---|
| `in:sent after:2023/04/01 before:2023/07/01` | 1 | 50 | 201+ | Present | 1 suspicious-content item |
| Same 2023 Q2 query | 2 | 50 | 201+ | Present | No omission reported on page 2 |
| `in:sent after:2022/10/01 before:2023/01/01` | 1 | 50 | 201+ | Present | Not reported |
| `in:sent after:2026/12/29 before:2026/12/31` | 1 | 2 | 2 | Absent | Not reported |

The 2023 Q2 search has yielded 100 thread-summary rows across two pages and still has a continuation token. It is not exhausted. The 2022 Q4 query has yielded its first 50 rows and still has a continuation token. The 29–30 December 2026 query returned two threads and no continuation token.

The 2023 Q2 result set includes threads whose latest message dates extend beyond 30 June because Gmail returns a whole thread when a matching message is in the requested window. This is cross-boundary thread leakage, not evidence that the query covered only the listed dates.

## Institutional candidates from the 2023 Q2 pages

The following candidates were visible in the first two pages and require cross-batch deduplication and further follow-up checks:

| Date | Institution / recipient | Subject | Thread ID | Messages | Gmail |
|---|---|---|---|---:|---|
| 29 Jun 2023 | NDIS Quality and Safeguards Commission | RE: Reportable incident [SEC=OFFICIAL] | `189063e6440a13b6` | 3 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1770024494191743926) |
| 29 Jun–3 Jul 2023 | People with Disability Australia; Monash Health | Fwd: Redress Scheme | `18904daa5ea190ad` | 10 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1770000047684030637) |
| 26–29 Jun 2023 | IBAC | CASE-20231101 — request for further clarification | `188f52f86d78d68e` | 4 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769724405521897102) |
| 26 Jun 2023 | APRA | Whistleblower protections now — please acknowledge | `188f6e7fe7b4841c` | 3 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769754674207163420) |
| 17 Jun 2023 | Commonwealth Ombudsman | URGENT issue pending great harm happening to Rich McLean | `188c7af84c3ed00f` | 2 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768923960499425295) |
| 17 Jun 2023 | Australian Human Rights Commission | From Suellen green and Rich McLean | `188c7a7348087c3c` | 2 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768923389198105660) |
| 16 Jun 2023 | IBAC | HCF income assist | `188c2d676993c63d` | 4 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768838675825935933) |
| 13 Jun 2023 | IBAC | Richard McLean — Acknowledgement of Complaint — CASE-20233846 | `188b2b10bac0e2e2` | 2 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768554629525725922) |
| 11 Jun 2023 | Mental Health Tribunal; Monash Health; IMHA | Delay Tribunal Hearing this Wednesday | `188a8ea48d440ed3` | 5 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768382641092169427) |
| 11 Jun 2023 | Mental Health Legal Centre | Urgent legal help please | `188a8ed219034ef6` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768382836710264566) |
| 11 Jun 2023 | Star Victoria | I need your help urgently | `188a8efd0decab6f` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768383021207825263) |
| 9 Jun 2023 | Victoria Police; Commonwealth Ombudsman | Complaint | `1889ff8a35e9c523` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768225297794712867) |
| 8 Jun 2023 | Department of Finance | Please help me | `1889cec3c5566fa1` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1768171668944351137) |
| 29 Jun 2023 | ASIC and DSS PID addresses | I run great risk of whistleblowing please grant it | `189081a034fb6fe2` | 3 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1770057178640248802) |
| 29 Jun 2023 | Australian Human Rights Commission | Whistleblower protections for victimised scapegoat | `18907c01cd309d21` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1770051000735931681) |
| 27 Jun 2023 | NDIS Commission / NDIA | Reportable incident | `188fa432f0576f08` | 3 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769813717267476232) |
| 26 Jun 2023 | Attorney-General's Department | Urgent please | `188f634229d2cb2a` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769742314400566058) |
| 26 Jun 2023 | Victoria Legal Aid | Rich mclean | `188f5df1ceb8abf6` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769736471716604918) |
| 23 Jun 2023 | Monash Health | THIS statement DAVE G MST | `188e62d954092cd7` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769460389160496343) |
| 23 Jun 2023 | Monash Health | ATT Dave G peer support — A rant from 04/08/2022 | `188e5f2b0c969058` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769456342102610008) |
| 22 Jun 2023 | Independent Mental Health Advocacy | Hi christie from rich | `188e5814e02b6124` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769448550286713124) |
| 18 Jun 2023 | National Security Hotline | Death threat | `188cd168476c7e9d` | 1 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1769018999454858909) |
| 30 Dec 2022 | PM&C FOI and Privacy Section | RE: Support [SEC=OFFICIAL] | `18567107d38fb764` | 3 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1753713383335507812) |
| 30 Dec 2022 | Victorian Independent Mental Health Advocacy | IMHA advocacy | `1855b2f8241741ef` | 6 | [Open](https://mail.google.com/mail/?authuser=richarddrawsstuff@gmail.com#all/thread-f:1753504408757813743) |

This is a screened candidate list from returned summaries, not a complete institutional subset of the 100 rows. No personal non-institutional recipient addresses are reproduced in the table.

## Full-thread review and preserved source wording

Six selected full threads were retrieved from Gmail in plain-text format. Relevant institutional wording is preserved below; user-authored messages containing unnecessary sensitive details are not republished here.

### NDIS Quality and Safeguards Commission — 29 June 2023

Thread `189063e6440a13b6`, 3 messages.

The Commission's Provider Registration response stated:

> “I have attached an email sent to you on 28 October 2022 advising that a decision was made to refuse your application for registration, with the reasons outlined in Attachment A of the letter. The effect of refusing the application for registration was that your registration as a registered NDIS provider ended, as at 28 October 2022.”

It also stated that a future application could be made through the NDIS Commission Portal. The sender replied that the response did not address the reported incident and raised support/accommodation concerns. The sender then forwarded the response to additional recipients.

**Classification:** Substantive response about the provider-registration decision; not a determination of the separate reportable-incident allegations. The attached 28 October 2022 decision PDF is listed in Gmail metadata but has not yet been downloaded or independently examined.

### People with Disability Australia — Redress Scheme, 29 June–3 July 2023

Thread `18904daa5ea190ad`, 10 messages.

PWDA advocate Carrie Egan wrote:

> “I am an advocate from PWDA who supports people to apply to the Redress Scheme. I would be happy to speak to your support staff around the issues with your Redress application, if that is what you would like.”

Later, after consent was provided, the advocate wrote:

> “I will complete the referral to this service today then now that I have your consent. Hopefully, they will be in contact with you in the coming days…”

**Classification:** Human acknowledgement, offer of advocacy and referral action. Whether the receiving service subsequently contacted the sender is not established by this thread alone.

### IBAC — CASE-20231101, 26–29 June 2023

Thread `188f52f86d78d68e`, 4 messages.

IBAC requested specific information about incidents, public officers, dates and locations, and asked whether the HCF and WorkCover matters related to Victorian public bodies. Its message stated:

> “Once the information is received, your complaint will go through an assessment process to determine the next step.”

On 29 June IBAC wrote:

> “Thank you for your email. It has been filed and will be considered as part of your complaint submission. Your complaint is currently under assessment to determine the next step.”

**Classification:** Request for further particulars followed by confirmation that additional material was filed and the complaint remained under assessment. No final investigate/refer/dismiss decision is contained in this thread.

### IBAC — CASE-20233846, 13 June 2023

Thread `188b2b10bac0e2e2`, 2 messages.

The subject line identifies an acknowledgement of complaint and case reference CASE-20233846. It is classified as an acknowledgement, not an outcome. Full body and later follow-up still require examination.

### PM&C FOI — 31 December 2022–2 January 2023

Thread `18567107d38fb764`, 3 messages.

PM&C's Senior Adviser stated:

> “PM&C did initiate broad searches and we had difficulty making any positive match on the returned records.”

PM&C explained that it could not confirm the located material as records about the sender and invited a new FOI request with further identifying information, a timeframe, search terms and the relevant system.

**Classification:** Substantive FOI explanation and invitation to lodge a more targeted request. This thread does not establish the outcome of a subsequent request.

### Independent Mental Health Advocacy — 29 December 2022–3 January 2023

Thread `1855b2f8241741ef`, 6 messages.

IMHA advocate Belinda Brady relayed that a Second Psychiatrist Opinion Service report had been received and described by the treating clinician as favourable. The advocate said she would follow up with the treating team about possible outpatient care. When asked what SPOS meant, she replied:

> “SPOS is short for Second Psychiatrist Opinion Service - an independent 2nd opinion about the treatment being provided and if they recommend different treatment to what is being provided and they also look at if the person is meeting the 4 treatment criteria for compulsory treatment.”

**Classification:** Substantive advocacy update and explanation; discharge and follow-up outcome not established by this thread alone.

### Attachment and privacy handling

The six full-thread reads exposed attachment names and MIME metadata. Attachments have not been downloaded in this batch. A decision PDF in the NDIS Commission thread and other medical/advocacy attachments remain to be separately retrieved and assessed. Phone numbers, personal account details and unnecessary third-party personal details are not reproduced in this public record.

## Current 29–30 December threads

| Date | Subject | Thread ID | Messages | Classification |
|---|---|---|---:|---|
| 29 Dec 2026 | Link | `1a2c12f37172860d` | 3 | Sent correspondence; institutional status not yet established from summary |
| 29 Dec 2026 | Delivery Status Notification (Failure) | `1a2bf81bcdabf346` | 31 | Delivery-failure thread; recipient-level reconciliation required |

The exact date-window search returned two thread summaries and no continuation token. The 31-message delivery-notice thread must not be counted as 31 separate institutional submissions.

## Limitations and next steps

1. Continue 2023 Q2 from the page-two continuation token; 100 rows are retrieved but more pages remain.
2. Continue 2022 Q4 from its first-page token; the annual-quarter query is not exhausted.
3. Reconcile all listed IDs against earlier 2023, 2022 and 2026 batches before calculating unique totals.
4. Retrieve the NDIS Commission 28 October 2022 decision attachment and relevant remaining agency attachments.
5. Check later messages in separate threads for outcomes of the IBAC, AHRC, Ombudsman, Redress, police and legal-service contacts.
6. Record the two 29 December threads after examining the complete bodies and delivery recipients.

**No completeness claim.** The exact search coverage, page counts, continuation status, one suspicious-content omission and outstanding attachment/reconciliation work are recorded above.
