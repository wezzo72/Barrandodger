# Gmail continuation — 2 January 2027

## Scope and retrieval method

Connected Gmail account; all-domain sent-mail searches, not restricted to `gov.au`. Search partitions were re-run from page one in this run and paginated using the returned Gmail page tokens. The page tokens are session-specific and were followed in sequence. Results are raw thread summaries; overlapping threads and conversations with messages outside the nominal date range are not treated as unique cases.

## Exact search coverage in this run

| Partition | Query | Pages retrieved | Raw thread rows | Further page token | Security omissions |
|---|---|---:|---:|---|---|
| 2023 Q1 | `in:sent after:2023/01/01 before:2023/04/01` | 3 | 150 | Yes | None reported in the three retrieved pages |
| 2023 Q2 | `in:sent after:2023/04/01 before:2023/07/01` | 3 | 150 | Yes | Page 1: 1 SUSPICIOUS_CONTENT |
| 2022 Q4 | `in:sent after:2022/10/01 before:2023/01/01` | 2 | 100 | Yes | None reported in the two retrieved pages |
| 2027 Jan 1–2 | `in:sent after:2027/01/01 before:2027/01/03` | 1 | 7 | No | None reported |

**Total retrieved this run: 407 raw thread rows across the four partitions.** This is not a unique-thread total. The annual/quarterly results contain conversations whose messages cross the query boundary. Page 3 was retrieved in each of the 2023 Q1, 2023 Q2 and 2022 Q4 partitions; the next token remains in each case. The earlier recorded 2023 Q1 page 5 is not evidence that the newly restarted pagination token sequence has been exhausted; this run's 150 rows are a fresh, reproducible page 1–3 retrieval.

## Selected institutional thread inventory

| Thread ID | Date(s) visible | Recipient / institution | Subject | Messages | Classification | Gmail |
|---|---|---|---|---:|---|---|
| `187253e14704183c` | 27 Mar–5 Apr 2023 | Administrative Appeals Tribunal; Comcare matter 2021/7478 | General correspondence | 3 | Substantive procedural direction; sender clarification; outcome not in thread | [Open](https://mail.google.com/mail/u/0/#all/187253e14704183c) |
| `187256eb551b5c1e` | 27–29 Mar 2023 | Federal Court of Australia — FOI | Foi [SEC=OFFICIAL] | 3 | FOI acknowledgement and processing update; decision due date stated; final decision not in thread | [Open](https://mail.google.com/mail/u/0/#all/187256eb551b5c1e) |
| `1872ac9d04dc2d34` | 29–30 Mar 2023 | Federal Court / Federal Circuit and Family Court general enquiries | ATT: sia.lagos@fedcourt.gov.au [SEC=OFFICIAL] | 5 | Substantive procedural guidance; independent legal advice referral; not legal advice | [Open](https://mail.google.com/mail/u/0/#all/1872ac9d04dc2d34) |
| `187264c188238589` | 28 Mar–14 Apr 2023 | Victorian Department of Families, Fairness and Housing | OFFICIAL: 7103064345 | 5 | Substantive housing reassessment advice and requested supporting material; later sender follow-up; ultimate housing outcome not shown | [Open](https://mail.google.com/mail/u/0/#all/187264c188238589) |
| `18732430a800e739` | 30–31 Mar 2023 | Comcare | ATT Elizabeth Albanis | 3 | Sent request and follow-up; no substantive Comcare reply identified in the visible thread summary; full classification pending | [Open](https://mail.google.com/mail/u/0/#all/18732430a800e739) |
| `18725f74e2bded50` | 27 Mar 2023 | Comcare | ATT Stephen Milne | 1 | Sent conciliation request; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/18725f74e2bded50) |
| `1872150079d61917` | 27 Mar 2023 | Comcare / AAT / legal and support recipients | Conciliation | 4 | Comcare declined pre-hearing conciliation; substantive response | [Open](https://mail.google.com/mail/u/0/#all/1872150079d61917) |
| `18720646952a12ff` | 27 Mar 2023 | AAT / Comcare | Response to requests | 2 | Agency response thread; full examination still required | [Open](https://mail.google.com/mail/u/0/#all/18720646952a12ff) |
| `1871ba3d731920c9` | 26 Mar 2023 | National Health Practitioner Ombudsman and Privacy Commissioner | Foi | 1 | Sent FOI request; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1871ba3d731920c9) |
| `1871ba37ec275e07` | 26 Mar 2023 | AHPRA | Foi | 1 | Sent FOI request; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1871ba37ec275e07) |
| `1871ba328ae71362` | 26 Mar 2023 | VCAT | Foi | 2 | Sent FOI request and one further message; response status requires full read | [Open](https://mail.google.com/mail/u/0/#all/1871ba328ae71362) |
| `1871ba2b9279ef92` | 26 Mar 2023 | Federal Court | Foi | 1 | Sent FOI request; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1871ba2b9279ef92) |
| `1871b9d6358f1aa0` | 26 Mar 2023 | AAT | Foi | 1 | Sent FOI request; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1871b9d6358f1aa0) |
| `1871b99fab5b4927` | 26 Mar 2023 | Victoria Police | Foi | 2 | Sent request and second message; reply status requires full read | [Open](https://mail.google.com/mail/u/0/#all/1871b99fab5b4927) |
| `1870f24ed4b4efac` | 23 Mar 2023 | Federal Court | From Richard Mclean please respond | 1 | Sent message; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1870f24ed4b4efac) |
| `1870f1cb99f0c224` | 23 Mar 2023 | Federal Court | Please respond to Dr Rich Mclean | 1 | Sent message; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1870f1cb99f0c224) |
| `1870e0770eb5e650` | 23 Mar 2023 | Commonwealth Ombudsman — PID | Help | 1 | Sent message; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1870e0770eb5e650) |
| `1870e043d046516e` | 23 Mar 2023 | Victorian courts / residential tenancies | Urgent hearing request | 1 | Sent request; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/1870e043d046516e) |
| `18701e6c278c9b2e` | 21–27 Mar 2023 | Independent Mental Health Advocacy | IMHA advocacy | 10 | Substantive advocacy correspondence; subsequent outcome needs reconciliation | [Open](https://mail.google.com/mail/u/0/#all/18701e6c278c9b2e) |
| `1870772d43732d48` | 23 Mar 2023 | Commonwealth Ombudsman PID / Mental Health Complaints Commissioner and support recipients | Public interest disclosure | 8 | Multi-party thread; requires full examination and response attribution | [Open](https://mail.google.com/mail/u/0/#all/1870772d43732d48) |
| `186de0aac89b43bd` | 14 Mar 2023 | Federal MP Andrew Wilkie | ATT Andrew Wilkie | 1 | Sent representation; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/186de0aac89b43bd) |
| `186c43b289cd2c52` | 9 Mar 2023 | Australian Financial Security Authority | Form submission: Send us a document | 1 | Sent document submission; no reply in thread | [Open](https://mail.google.com/mail/u/0/#all/186c43b289cd2c52) |
| `189063e6440a13b6` | 29 Jun 2023 | NDIS Quality and Safeguards Commission | Reportable incident | 3 | Substantive provider-registration explanation; separate reportable-incident issue not determined | [Open](https://mail.google.com/mail/u/0/#all/189063e6440a13b6) |
| `188f52f86d78d68e` | 26–29 Jun 2023 | IBAC | CASE-20231101 — request for further clarification | 4 | Request for particulars and under-assessment update; no final outcome in thread | [Open](https://mail.google.com/mail/u/0/#all/188f52f86d78d68e) |
| `188c7af84c3ed00f` | 17 Jun 2023 | Commonwealth Ombudsman | Urgent issue pending great harm happening to Rich McLean | 2 | Sent complaint and third-party clarification; no Ombudsman-originating reply in thread | [Open](https://mail.google.com/mail/u/0/#all/188c7af84c3ed00f) |
| `1a2ce8d5789ebe98` | 1 Jan 2027 | IBAC and broad multi-recipient distribution | Formal notice of urgent safeguarding failure… | 34 | IBAC automated receipt acknowledgement; 12+ delivery failures recorded in thread; not a merits decision | [Open](https://mail.google.com/mail/u/0/#all/1a2ce8d5789ebe98) |
| `1a2d015f53c5e516` | 1 Jan 2027 | Disability Advocacy NSW | Urgent — Independent disability advocacy requested… | 1 | Sent request; no reply in thread at retrieval | [Open](https://mail.google.com/mail/u/0/#all/1a2d015f53c5e516) |
| `1a2d017e2f21d029` | 1 Jan 2027 | Victorian Parliament recipient; delivery system | Delivery Status Notification (Failure) | 6 | Delivery failure thread; not an institutional refusal | [Open](https://mail.google.com/mail/u/0/#all/1a2d017e2f21d029) |
| `1a2cfc5186cdb666` | 1 Jan 2027 | Mixed recipients including an international news organisation | Delivery Status Notification (Delay) | 66 | Temporary delivery delays; final delivery outcomes not all known | [Open](https://mail.google.com/mail/u/0/#all/1a2cfc5186cdb666) |
| `1a2cfa4893940e52` | 1 Jan 2027 | Mixed recipients | Delivery Status Notification (Delay) | 48 | Temporary delivery delays; final delivery outcomes not all known | [Open](https://mail.google.com/mail/u/0/#all/1a2cfa4893940e52) |
| `1a2cf641603c56f0` | 1 Jan 2027 | The Guardian | Automated receipt acknowledgement | 9 | Automated acknowledgement; editorial decision not established | [Open](https://mail.google.com/mail/u/0/#all/1a2cf641603c56f0) |

## Full institutional message-body preservation — selected threads

The following agency-originating message bodies were retrieved in plain text. To reduce privacy exposure, the archive omits user-authored quoted personal details, home addresses, phone numbers, dates of birth, financial data and unnecessary third-party contact details. Gmail remains the source of record for each complete original thread.

### AAT — thread 187253e14704183c

**27 March 2023 — AAT Registry message**

> Dear Mr McLean,
>
> I refer to your email of 27 March 2023. The Respondent in this matter is Comcare.
>
> Further, I note that The Tribunal received an email on 23 March 2023, from barrandodger@gmail.com, with the subject line "Regarding Richard McLean and his art hearing" and with a document attached with the file name "lawyerpleasehelpcomplexissue.pdf". It is not clear to us whether the attached document is material that you wish to adduce at the preliminary hearing listed in this matter on 6 April 2023.
>
> Voluminous material (including video material) has been lodged by you in this proceeding, much of which, on a preliminary review, would not appear to be relevant to the question to be decided at the preliminary hearing. In this context, the Tribunal asks that, at the preliminary hearing, you draw specific attention to any particular document or aspect of a video on which you intend to rely in addressing that question.
>
> Kind regards,
>
> Eliza W  
> Associate - MST  
> Administrative Appeals Tribunal Registry

**27 March 2023 — sender follow-up**

> Eliza
>
> If my case fails on the 6th of April
>
> Would it then be referred to the federal circuit court of Australia?
>
> And if the federal circuit court of Australia confirmed that I am indeed an employee of department of social security, would this mean I win my work cover case?
>
> Rich

**5 April 2023 — sender clarification**

> It is information that is intended to be heard in the hearing
>
> Rich

Classification: substantive procedural direction; the sender clarified that the material was intended for the hearing. This thread does not establish the hearing outcome.

### Federal Court FOI — thread 187256eb551b5c1e

**27 March 2023 — FOI Officer**

> OFFICIAL  
> Dear Dr McLean
>
> I acknowledge receipt of your request dated 26 March 2023 and communicated by email to the Federal Court of Australia (the Court), for access to documents under the Freedom of Information Act 1982 (Cth) (FOI Act).
>
> Based on the Court's preliminary assessment of your FOI request, it has been determined that, at this stage, you are not liable to pay a charge. If that changes, the Court will inform you and will issue you with a notice of charge as required by the FOI Act.
>
> Kind regards  
> FOI Officer  
> Federal Court of Australia

**29 March 2023 — FOI Officer**

> OFFICIAL  
> Dear Dr McLean
>
> The Court continues to assess and work on your FOI request.
>
> A decision is due by 26 April 2023 (30 days from the date of your request). This will be sent to your nominated postal address.
>
> Kind regards  
> FOI Officer  
> Federal Court of Australia

Classification: acknowledgement and substantive processing update. The actual FOI decision is not contained in this thread and must be located separately.

### Federal Court general enquiries — thread 1872ac9d04dc2d34

**29 March 2023 — Court and Tribunal Services**

> OFFICIAL
>
> Good morning,
>
> We are unable to interpret the content of your email and whether there is a specific enquiry relating to the courts or general federal law. As you have not included a question in your email we are unable to respond with any information. If you do have a question please respond with your enquiry.
>
> It is important to obtain independent legal advice about your situation. A lawyer can help you understand your legal rights and responsibilities. They can also explain how the law applies to your case and assist you to complete forms. The court is unable to provide legal advice because to do so could seriously compromise the court’s ability to impartially determine a case. There are however several free legal assistance services available. For information on free services that may be able to assist you go to https://www.fedcourt.gov.au/going-to-court/i-am-a-party/help-with-legal-problem/list-of-organisations
>
> We hope that we have been of assistance. To ensure we can assist as many court users as efficiently as possible and help reduce email traffic we would request that you only respond to this email if you have any further questions.
>
> Regards  
> James  
> Court and Tribunal Services

**30 March 2023 — Court and Tribunal Services**

> OFFICIAL
>
> Good Afternoon,
>
> Please note that we can only provide procedural advice for Court users who are parties or prospective parties to 'Federal Court of Australia' and/or 'Federal Circuit and Family Court of Australia' matters.
>
> As stated in prior email correspondence, it is important to obtain independent legal advice about your situation. A lawyer can help you understand your legal rights and responsibilities. They can also explain how the law applies to your case and assist you to complete forms. The court is unable to provide legal advice because to do so could seriously compromise the court’s ability to impartially determine a case. There are however several free legal assistance services available. For information on free services that may be able to assist you go to https://www.fedcourt.gov.au/going-to-court/i-am-a-party/help-with-legal-problem/list-of-organisations
>
> Regards  
> James  
> Court and Tribunal Services

Classification: substantive procedural clarification and referral to independent legal assistance; expressly not legal advice.

### Victorian DFFH housing advice — thread 187264c188238589

**28 March 2023 — Department of Families, Fairness and Housing**

> Hi Richard,
>
> It was lovely to speak with you today and I do hope I was able to provide you with some further information around re-assessing your housing application.
>
> As discussed, based off your current situation I think that re-assessing your housing application under Family Violence reasons will assist in placing you higher on the waitlist then under the Insecure Housing category. All we will need is some information from a treating medical practitioner outlining your current family violence situation. The information will only need to include that there is a current risk in your property and that you have not been able to successfully secure an intervention order from the perpetrator. From there this should be sufficient in approving your application under Special Housing Needs - Family Violence.
>
> I understand that you currently don't drive and that it maybe best to be considered for properties that are close to public transport and essential services. I have attached a preference area list for you to review and to choose 5 preference areas that you would consider being housed. From there I will be able to update this on your application.
>
> We discussed the differences on public and community housing and for your reference I have included below two links that include additional information on both housing options. Presently you have opted to be housed in both options and I think that this will assist in housing you sooner.
>
> 1. Public Housing https://www.housing.vic.gov.au/public-housing  
> 2. Community Housing https://www.housing.vic.gov.au/community-housing
>
> I understand that you don't have much support at the moment so below I have included some additional services that you may wish to contact should you require any additional support. If you have contacted these services in the past and you don't wish to contact them again, I am happy to see what other options I can find that would be able to assist in providing you the essential support you need.
>
> 1. Cohealth https://www.cohealth.org.au/contact-us/  
> 2. Lifeline https://lifelinedirect.org.au/geelongswv/contact  
> 3. Beyond Blue https://www.beyondblue.org.au/about-us/contact-us  
> 4. National Disability Insurance Scheme https://www.ndis.gov.au/contact  
> 5. Men's Legal Service https://menslegalservice.org.au/  
> 6. The Salvation Army (Men's Services) https://www.salvationarmy.org.au/need-help/family-and-domestic-violence/mens-services/
>
> If you are ever in crisis and need emergency housing support, please contact the Victorian Housing Access Point and they will assist in linking you in with a designated service provider to assess your need on emergency or temporary accommodation. If your ever feel threated or unsafe please contact Victorian Police on 000.
>
> I understand that this is a lot of information and if you need to speak with me to run over this again or if you have any questions, please let me know.
>
> Thank you,  
> Adam Petkov-Rothapfel  
> Team Manager | Housing Advice and Assistance Team  
> Client Support and Housing Services | Western Melbourne | West Division  
> Department of Families, Fairness and Housing

Classification: substantive housing advice and proposed reassessment pathway; the sender's subsequent 14 April follow-up is present, but the final housing decision is not established by this thread. An attachment named `victorian-housing-register-areas-2018 (1).pdf` is listed in Gmail but its bytes have not been downloaded or preserved here.

## 1 January 2027 recent correspondence — response and delivery distinctions

- **IBAC, thread `1a2ce8d5789ebe98`, 34 messages:** IBAC's 1 January automated response confirms receipt and states its office reopens Monday 4 January 2027. It describes its general assessment process and says it will contact the sender if further information is needed or when a decision is made. This is an acknowledgement only, not a finding. The same thread contains numerous permanent delivery failures and temporary delays to other recipients. Those failures must not be described as IBAC refusing to act.
- **Disability Advocacy NSW, thread `1a2d015f53c5e516`, 1 message:** a sent request for independent disability advocacy; no reply in this thread at retrieval.
- **The Guardian, thread `1a2cf641603c56f0`, 9 messages:** automated editorial receipt acknowledgement; no editorial decision established.
- **Thread `1a2d017e2f21d029`, 6 messages:** delivery failure including an invalid Victorian Parliament recipient address; this is a delivery failure, not an institutional refusal.
- **Threads `1a2cfc5186cdb666` (66 messages) and `1a2cfa4893940e52` (48 messages):** temporary delivery-delay notifications. Gmail indicated retries were still pending for some recipients at retrieval; final outcomes are not known.

## Gaps and next work

1. Continue 2023 Q1 from page 4 using the latest returned token; this run retrieved pages 1–3 (150 rows) and still has a token.
2. Continue 2023 Q2 from page 4; this run retrieved pages 1–3 (150 rows), with one suspicious-content omission on page 1 and a token still present.
3. Continue 2022 Q4 from page 3; this run retrieved pages 1–2 (100 rows) and still has a token.
4. Reconcile thread IDs from these fresh searches against previous batch records before calculating unique totals.
5. Locate the Federal Court FOI decision promised for 26 April 2023.
6. Examine the AAT outcome, Comcare replies, DFFH final housing outcome and all listed attachments.
7. Search for later correspondence in separate threads before classifying any case as unanswered or unresolved.
8. Gmail filters spam, confidential, encrypted and suspicious content before search; this run recorded one suspicious-content omission in the 2023 Q2 first page. These filtered items cannot be reconstructed from ordinary search results.
9. Preserve source wording in controlled records while excluding passwords, credentials, account identifiers, residential addresses, phone numbers and unnecessary third-party personal information.

**No completeness claim.** This is a partial retrieval and examination batch.
