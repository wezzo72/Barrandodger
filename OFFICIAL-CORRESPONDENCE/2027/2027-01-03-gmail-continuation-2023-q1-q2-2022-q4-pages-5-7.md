# Gmail historical correspondence continuation — 3 January 2027

Mailbox: connected Gmail account. Searches were unrestricted by recipient domain and used `in:sent` with the date partitions below. Each partition was replayed from page 1 in this run, and pages were followed sequentially.

## 1. Pagination and observed coverage

| Query partition | Pages retrieved in this run | Raw thread rows | Final page | Continuation after final page | Omission reported |
|---|---:|---:|---:|---|---|
| 2023 Q1: `in:sent after:2023/01/01 before:2023/04/01` | 7 | 348 | Page 7: 48 | No; exact query exhausted | None reported in this run |
| 2023 Q2: `in:sent after:2023/04/01 before:2023/07/01` | 7 | 323 | Page 7: 23 | No; exact query exhausted | One SUSPICIOUS_CONTENT omission was reported on page 1 in an earlier retrieval; not returned on the replay |
| 2022 Q4: `in:sent after:2022/10/01 before:2023/01/01` | 6 | 300 | Page 6: 50 | Yes; page 7 remains | None reported in this run |

Total: **971 raw thread-summary rows** across the three partition queries in this run. This is not a deduplicated unique-thread total. The 2023 Q1 and Q2 exact queries are now pagination-exhausted for the visible search results. The 2022 Q4 query remains open.

Gmail can return a whole conversation when one message matches the date filter. Some returned threads contain messages dated outside the partition, so rows must not be treated as messages wholly within that quarter. Replayed page counts can overlap earlier batches.

## 2. Selected institutional thread inventory

| Thread ID | Date(s) visible | Subject / institution | Messages | Classification |
|---|---|---|---:|---|
| `1872150079d61917` | 27 Mar 2023 | Conciliation — Comcare / AAT / insurer representative | 4 | Substantive response: Comcare declined pre-hearing conciliation and stated its position that the applicant was not an employee for SRC Act purposes; Tribunal determination was required. |
| `1871ba328ae71362` | 26 Mar 2023 | FOI — Victorian Department of Justice and Community Safety | 2 | Substantive routing response: FOI unit said most requested records appeared to be held by Victoria Police; provided Victoria Police FOI and Working With Children Check status links. |
| `187e8f21388d2470` | 4–5 May 2023 | Urgent follow-up on NDIS Public Interest Disclosure | 3 | NDIA PID team said a response had been sent directly to Dr McLean on 2 May and attached a copy to its reply to the support worker. The 2 May attachment itself has not yet been downloaded/read; final PID outcome is therefore unverified. |
| `187919e33eb2d42a` | 18 Apr–4 May 2023 | PID for Rich Mclean — NDIA | 5 | Sent PID and subsequent forwarding/administrative follow-up. No NDIA-originating substantive response appears in this thread; separate NDIA response is referenced in thread `187e8f21388d2470`. |
| `187a13ff8e5b2a7d` | 21–26 Apr 2023 | Plan Approved — NDIA | 5 | Substantive plan notification: NDIA planner said the plan was approved on 20 April 2023 and attached a copy. Plan PDF not downloaded or examined. |
| `1843b9366f521669` | 2–3 Nov 2022 | IGIS contact | 2 | Substantive jurisdictional response: IGIS said it could not look into the concerns raised and explained its remit. This is a jurisdiction decision, not a finding on the underlying allegations. |
| `1843aa8869453c3b` | 2 Nov 2022 | Comcare claim 1326583/1 — response to query | 2 | Substantive administrative update: Comcare said the claim was declined and before the AAT, and that it had transferred the claim to the responding Assistant Director pending the AAT outcome. |
| `1842bf2ee9483c14` | 30 Oct–4 Nov 2022 | Help — DSS Disability Advocacy Inbox | 6 | Substantive response: DSS said it could not directly intervene, described the National Disability Advocacy Program and supplied the Disability Advocacy Finder and Disability Gateway. |
| `18528b2b2a10d6b9` | Dec 2022–25 Jan 2023 | MHCC complaint 2022/02237 | 9 | Substantive complaint-handling correspondence: MHCC asked for particulars, consent and desired outcomes; explained it could not alter clinical decisions or determine compensation; offered referral/support information. Later follow-up asked whether there were current Mercy Health concerns and sought outcomes. |
| `185c3ca858e9b157` | 18 Jan 2023 onward | PID 2023-100002 — Commonwealth Ombudsman | 5 | Substantive notification: Ombudsman issued a section 44(3) notification not to allocate. Full reasons and later follow-up require separate examination. |
| `185718d4e743995` | 18–19 Jan 2023 | NDIA acknowledgement of representation from Bill Shorten MP | 3 | Acknowledgement / representation processing; full thread requires further classification and later outcome check. |
| `1874fc10d0537873` | 5 Apr 2023 | AAT FOI 2023-0072 | 3 | AAT FOI correspondence; full thread and decision attachment require examination. |
| `187358b9aa22c072` | 31 Mar 2023 | Office of the Victorian Minister for Health | 2 | Ministerial office response located; full body and any referral/outcome require further examination. |
| `187f96eea463528e` | 8 May 2023 | IMHA assistance | 2 | Advocacy response candidate; follow-up/outcome requires examination. |
| `188508548425c753` | 25 May 2023 | AFCA meeting | 1 | Sent message to AFCA with another recipient; no AFCA reply in this retrieved thread. This does not establish no reply elsewhere. |

Gmail links:
- [Comcare/AAT conciliation](https://mail.google.com/mail/u/0/#all/1872150079d61917)
- [Victorian Justice FOI](https://mail.google.com/mail/u/0/#all/1871ba328ae71362)
- [NDIA PID follow-up](https://mail.google.com/mail/u/0/#all/187e8f21388d2470)
- [NDIA PID submission thread](https://mail.google.com/mail/u/0/#all/187919e33eb2d42a)
- [NDIA plan approval](https://mail.google.com/mail/u/0/#all/187a13ff8e5b2a7d)
- [IGIS](https://mail.google.com/mail/u/0/#all/1843b9366f521669)
- [Comcare claim 1326583/1](https://mail.google.com/mail/u/0/#all/1843aa8869453c3b)
- [DSS disability advocacy](https://mail.google.com/mail/u/0/#all/1842bf2ee9483c14)
- [MHCC complaint 2022/02237](https://mail.google.com/mail/u/0/#all/18528b2b2a10d6b9)
- [Ombudsman PID 2023-100002](https://mail.google.com/mail/u/0/#all/185c3ca858e9b157)
- [NDIA ministerial representation acknowledgement](https://mail.google.com/mail/u/0/#all/185718d4e743995)
- [AAT FOI 2023-0072](https://mail.google.com/mail/u/0/#all/1874fc10d0537873)
- [Victorian Health Minister office](https://mail.google.com/mail/u/0/#all/187358b9aa22c072)
- [IMHA assistance](https://mail.google.com/mail/u/0/#all/187f96eea463528e)
- [AFCA meeting](https://mail.google.com/mail/u/0/#all/188508548425c753)

## 3. Selected institutional-originating source wording preserved

The following is the institutional-originating text retrieved from the full Gmail threads. Personal phone numbers, residential addresses, third-party personal details and unrelated quoted allegations are omitted. The source wording of the institutional response is otherwise retained.

### 3.1 Comcare / AAT conciliation — 27 March 2023

Thread `1872150079d61917`, message from the respondent's legal representative:

> Dear Dr McLean
>
> Comcare does not agree to attending a conciliation with you prior to the hearing on 6 April 2023.
>
> Comcare’s position is that you are not an employee for the purposes of the SRC Act. In these circumstances, Comcare does not consider that there is any scope for resolution of your application other than by way of the Tribunal determining this question.
>
> Kind regards

Classification: substantive response declining conciliation and stating the respondent's position. It is not itself an AAT decision.

### 3.2 Victorian Department of Justice and Community Safety FOI — 26 March 2023

Thread `1871ba328ae71362`, message from the FOI Team Leader:

> Dear Richard,
>
> You have contacted the Department of Justice and Community Safety. Our FOI unit deals primarily with prison records. The majority of the records sought below appear to be documents which would instead be held by Victoria Police. Information about how to contact their FOI unit is on the following page: https://www.police.vic.gov.au/freedom-information
>
> Regarding your enquiry about your Working With Children status, if you have applied for a check, you are able to check the status of your application here: https://online.justice.vic.gov.au/wwccu/checkstatus.doj
>
> Should you require anything else from our Department please feel free to respond by return email.

Classification: substantive FOI routing response. No actual Victoria Police FOI request or disclosure is established by this reply.

### 3.3 IGIS — 2 November 2022

Thread `1843b9366f521669`, message from the Disclosures and Complaints office:

> OFFICIAL: Sensitive
>
> Personal Privacy
>
> Dear Dr McLean
>
> Thank you for contacting the Office of the Inspector-General of Intelligence and Security (IGIS) about your concerns.
>
> This Office has carefully considered your matter and determined that we cannot look into the concerns you have raised. IGIS’s role is to review the conduct of Australian intelligence agencies to ensure that they act legally and properly, and consistently with human rights. Information about the roles and responsibilities of the IGIS is available at https://www.igis.gov.au/what-we-do/complaints.
>
> If you are concerned for your safety, or the safety of others, or believe someone has committed a crime you should make a report to your local police.
>
> Please note that although this Office will continue to review future correspondence from you, we may choose not to respond.
>
> Sincerely,
>
> Disclosures and Complaints
>
> Office of the Inspector-General of Intelligence and Security

Classification: substantive jurisdictional response. The office's inability to look into the matter is not a finding that the underlying allegations are true or false.

### 3.4 Comcare claim 1326583/1 — 2 November 2022

Thread `1843aa8869453c3b`, message from Comcare:

> OFFICIAL
>
> Good morning Richard,
>
> I understand you have contacted us over the past few days and queried the status of your AAT application.
>
> I cannot see the AAT have allocated a hearing date at this time; however, you are welcome to telephone the AAT on 1800 228 333 and request an update from them.
>
> As your claim was declined by Comcare and the matter is currently before the AAT, I have transferred your claim to myself. If Comcare's decision is set aside by the AAT, I will then reallocate your claim to a Claims Manager for future management.
>
> Regards
>
> Stephen Milne
>
> Assistant Director
>
> Claims Operations | Claims Management Group
>
> Comcare

Classification: substantive administrative status update. The later AAT outcome and any subsequent Comcare reallocation need to be traced.

### 3.5 DSS Disability Advocacy Inbox — 31 October 2022

Thread `1842bf2ee9483c14`, message from the Department of Social Services:

> Good Afternoon Rich,
>
> Thank you for your email.
>
> I am sorry to hear of your situation. Unfortunately, the Department of Social Services is unable to directly intervene in these circumstances.
>
> The Department does funds 59 disability advocacy agencies across Australia, however, to deliver support to people with disability through the National Disability Advocacy Program (NDAP).
>
> An advocate can help you:
>
> · Sort out problems
>
> · Make decisions
>
> · Make a complaint
>
> · Understand information
>
> · Uphold your human rights
>
> Relevant services in your area can be found using the Disability Advocacy Finder at https://askizzy.org.au/disability-advocacy-finder. When using the Finder, you can filter by postcode, town or suburb to find your nearest provider.
>
> You may also find the Disability Gateway helpful. The Disability Gateway website provides information and services to help people with disability, their family, friends and carers, to find the support they need. You can find resources local to your area by visiting www.disabilitygateway.gov.au or by calling the dedicated Disability Gateway phone line on 1800 643 787 (Monday to Friday, 8 am to 8pm Australian Eastern Daylight Time).
>
> I hope this information is of assistance.
>
> Regards,
>
> Disability Advocacy Inbox
>
> Disability Advocacy and Counselling supports
>
> Advocacy and Inclusion Branch
>
> Department of Social Services

Classification: substantive response and referral information; not direct intervention.

### 3.6 NDIA plan approval — 21 April 2023

Thread `187a13ff8e5b2a7d`, message from the NDIA planner:

> Hi Richard,
>
> Hope you are well.
>
> Please find attached a copy of you NDIS plan approved yesterday 20/04/23.
>
> As mentioned previously, both Miranda and Rabia will be supporting you to implement your plan and to access NDIS and Mainstream supports as required.
>
> Are you able to provide your new address, so I can update your file accordingly?
>
> In the meantime, please reachout if you have any questions or concerns.
>
> Thanks,
>
> Ashling
>
> Planner
>
> Complex Support Needs Branch
>
> National Disability Insurance Agency

Classification: substantive plan approval notification. The attached plan is not preserved here because its PDF bytes and contents have not yet been downloaded and checked. Do not infer plan contents from the email alone.

### 3.7 NDIS Commission complaint routing — 17 November 2022

Thread `1848324f3646c3e3`, message from the NDIS Quality and Safeguards Commission:

> Hi Rich,
>
> Thank you for your email
>
> I will forward this complaint to Victoria team
>
> I’ve attached a copy of our brochure, ‘‘How we deal with Complaints’ for your information.
>
> Thank you for bringing this matter to our attention.
>
> Yours sincerely
>
> Mohini Chand
>
> Complaints Officer
>
> NDIS Quality and Safeguards Commission

Classification: substantive complaint-routing response. It does not establish investigation or final determination.

### 3.8 NDIS PID follow-up — 4 May 2023

Thread `187e8f21388d2470`, message from the NDIA Public Interest Disclosure Team:

> Dear Mr Stewart,
>
> Thank you for your email.
>
> Please be advised that a response was provided to Dr McLean on 2 May 2023 at 3:46 pm.
>
> We understand from your below email that Dr McLean has advised you and Ms Green of his correspondence to PID@ndis.gov.au dated 18 April 2023. We further understand from your below email that Dr McLean has given his consent for you and Ms Green to contact PID@ndis.gov.au on his behalf about the matters raised in his correspondence dated 18 April 2023. On this basis, we attach a copy of the correspondence sent to Dr McLean on 2 May 2023.
>
> Please let us know if Dr McLean requires further time to respond to this correspondence or if there is anything further we can do to assist.
>
> Kind regards
>
> Public Interest Disclosure Team
>
> National Disability Insurance Agency

Classification: substantive confirmation that a response had been sent and copy supplied to the support worker. The actual 2 May response attachment has not yet been read; the substantive outcome remains unverified.

## 4. Privacy and source handling

- Full thread bodies were retrieved for the selected threads above.
- Public record excerpts contain the institution-originating response text, with personal contact details and unrelated sensitive material excluded.
- The NDIS plan, the 2 May PID response and other listed attachments are only recorded as attachment metadata until their bytes have been downloaded and examined.
- The long personal complaint narratives and allegations in the original sent messages have not been republished in this batch.
- No credentials, passwords, bank account identifiers or unnecessary third-party personal information are included.

## 5. Remaining work

1. Continue 2022 Q4 from page 7; pages 1–6 returned 300 raw rows.
2. Reconcile the 348 Q1 and 323 Q2 rows against earlier batches by Gmail thread ID.
3. Retrieve and inspect the NDIA 2 May 2023 PID response attachment and the approved NDIS plan PDF.
4. Examine the full MHCC, Ombudsman PID, AAT FOI, ministerial health, WorkSafe and AFP police-check threads and trace later outcomes.
5. Continue the remaining 2022 quarters, 2021, 2020, 2024–2026 and all earlier available years.
6. Record any filtered-content omissions; the prior 2023 Q2 page-1 suspicious-content omission remains a known limitation.
7. Update exact unique-thread totals only after cross-batch reconciliation.

**Coverage status: incomplete.** The exact 2023 Q1 and Q2 queries reached their final pages in this run. The 2022 Q4 query remains open after page 6. No complete-mailbox claim is made.

PRESERVATION FIRST. EXAMINATION SECOND. CONCLUSION LAST.
