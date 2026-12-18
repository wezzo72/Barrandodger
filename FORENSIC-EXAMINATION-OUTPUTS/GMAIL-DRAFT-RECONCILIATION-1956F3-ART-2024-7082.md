# Draft-message reconciliation — ART thread 1956f3cbb0a28b6d

**Additional Gmail examination record — read-only.** This file resolves the apparent three-message gap in the live thread count. No original email or archive file was changed.

## Reconciliation

The live Gmail thread `1956f3cbb0a28b6d` reports `messageCount=24`. Its `get_thread` result contains 21 sent/received message objects. The preserved Markdown transcript also contains 21 message sections.

A separate Gmail `list_drafts` query for subject `2024/7082` and the relevant date range returned **three draft messages** whose `threadId` is `1956f3cbb0a28b6d`.

Therefore:

- 21 sent/received messages
- 3 unsent drafts
- 24 total Gmail messages/draft-associated records reported by the thread metadata

**The 3-message difference is now reconciled.** These drafts were omitted from the preserved transcript because it contains sent/received messages only. They are not additional sent communications and must not be counted as agency notifications.

## Drafts read in full

### Draft 1

- Draft resource ID: `r294086699340514387`
- Message ID: `196d6525ab3828a5`
- Date: 15 May 2025 23:40:42 UTC
- Thread ID: `1956f3cbb0a28b6d`
- Sender: `richarddrawsstuff@gmail.com`
- To: `sydney.registry@art.gov.au`
- CC/BCC: none returned
- Subject: `Re: 2024/7082 - RE Mclean and National Disability Insurance Agency - Listing Notice [SEC=OFFICIAL: Sensitive, ACCESS=Personal-Privacy]`

The full draft body consists of the sender's signature/biographical footer and a quoted copy of the 7 March ART listing notice. It contains no new substantive request beyond the quoted listing notice. It was not sent.

### Draft 2

- Draft resource ID: `r7491023027029301585`
- Message ID: `196d67928cc0cfe1`
- Date: 16 May 2025 00:23:06 UTC
- Thread ID: `1956f3cbb0a28b6d`
- Sender: `richarddrawsstuff@gmail.com`
- To: `sydney.registry@art.gov.au`
- CC/BCC: none returned
- Subject: same ART 2024/7082 listing-notice subject

The full draft body consists of the sender's signature/biographical footer and a quoted copy of the 7 March ART listing notice. It contains no new substantive request beyond the quoted listing notice. It was not sent.

### Draft 3

- Draft resource ID: `r4824304884903782328`
- Message ID: `196d684669524c39`
- Date: 16 May 2025 00:35:22 UTC
- Thread ID: `1956f3cbb0a28b6d`
- Sender: `richarddrawsstuff@gmail.com`
- To: `sydney.registry@art.gov.au`
- CC/BCC: none returned
- Subject: same ART 2024/7082 listing-notice subject

The full draft body consists of the sender's signature/biographical footer and a quoted copy of the 7 March ART listing notice. It contains no new substantive request beyond the quoted listing notice. It was not sent.

## Corrected examination status

- The preserved transcript's 21 message sections correspond to the 21 sent/received messages returned by Gmail.
- The three additional records are drafts, separately retrieved and read in full.
- The declared count of 24 is reconciled as 21 actual messages plus 3 drafts.
- The thread's 21 sent/received message bodies were examined in the preserved transcript, but the original attachments listed in the thread remain outstanding.
- The recipient reconciliation in [Gmail metadata reconciliation](GMAIL-METADATA-RECONCILIATION-1956F3-ART-2024-7082.md) remains authoritative for the complete live To/CC headers.

**This resolves the message-count discrepancy, but it does not complete attachment examination.**
