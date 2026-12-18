# Gmail metadata reconciliation — ART thread 1956f3cbb0a28b6d

**Additional record — read-only.** This reconciliation uses the live connected Gmail thread metadata, not just the preserved Markdown transcript. No original archive file was changed.

## Thread-level count discrepancy

- Gmail thread ID: `1956f3cbb0a28b6d`
- Gmail `messageCount`: **24**
- Messages actually returned in the connector's `messages` array: **21**
- Message sections in preserved transcript: **21**
- Result: 3 messages remain unaccounted for by both the preserved transcript headings and the connector-returned message array. This is an unresolved retrieval discrepancy. Do not certify the 24-message thread complete.

## Live Gmail message IDs returned

| # | Message ID | Date (UTC) | Sender |
|---:|---|---|---|
| 1 | `1956f3cbb0a28b6d` | 2025-03-07 06:13:19 | `sydney.registry@art.gov.au` |
| 2 | `1956f82ff48bb9db` | 2025-03-07 07:30:09 | `richarddrawsstuff@gmail.com` |
| 3 | `1956f8370ec4dab4` | 2025-03-07 07:30:40 | `mailer-daemon@googlemail.com` |
| 4 | `1956f8376bd162d9` | 2025-03-07 07:30:41 | `mailer-daemon@googlemail.com` |
| 5 | `1956f8391a97692e` | 2025-03-07 07:30:48 | `mailer-daemon@googlemail.com` |
| 6 | `1956f85a54fc6313` | 2025-03-07 07:32:59 | `postmaster@ombo.nsw.gov.au` |
| 7 | `1956f85f472cf991` | 2025-03-07 07:33:19 | `info@ibac.vic.gov.au` |
| 8 | `1957d7c7746844ff` | 2025-03-10 00:37:36 | `tyoung@millsoakley.com.au` |
| 9 | `196d64ecacf00390` | 2025-05-15 23:36:49 | `richarddrawsstuff@gmail.com` |
| 10 | `196d64f2ba4628d5` | 2025-05-15 23:37:11 | `postmaster@ombo.nsw.gov.au` |
| 11 | `196d653c7312007c` | 2025-05-15 23:42:15 | `richarddrawsstuff@gmail.com` |
| 12 | `196d6550eb92c6b8` | 2025-05-15 23:43:36 | `postmaster@ombo.nsw.gov.au` |
| 13 | `196d67e22caf29f1` | 2025-05-16 00:28:32 | `richarddrawsstuff@gmail.com` |
| 14 | `196d67e4ee6ee526` | 2025-05-16 00:28:43 | `mailer-daemon@googlemail.com` |
| 15 | `196d67e596fc93e2` | 2025-05-16 00:28:46 | `mailer-daemon@googlemail.com` |
| 16 | `196d6816617bc3d7` | 2025-05-16 00:32:02 | `postmaster@ombo.nsw.gov.au` |
| 17 | `196d68659c6e3923` | 2025-05-16 00:37:30 | `richarddrawsstuff@gmail.com` |
| 18 | `196d686dac40d6ac` | 2025-05-16 00:37:58 | `postmaster@ombo.nsw.gov.au` |
| 19 | `196d68c9e638710a` | 2025-05-16 00:28:46 | `mailer-daemon@googlemail.com` |
| 20 | `196d696480432992` | 2025-05-16 00:37:45 | `mailer-daemon@googlemail.com` |
| 21 | `196d697a90ce1fcd` | 2025-05-16 00:37:43 | `mailer-daemon@googlemail.com` |

## Corrected message-level recipient counts and lists

The live Gmail metadata shows that the preserved transcript's single-line To/CC headers were incomplete in several outgoing messages. Use these live metadata fields as the current recipient source of truth; preserve the transcript as a separate historical copy.

### Message 1 — ART listing notice, 7 March 2025 06:13:19 UTC

To:
- `tyoung@millsoakley.com.au`
- `richarddrawsstuff@gmail.com`
- `ART.CORRESPONDENCE@ndis.gov.au`

No CC field returned in metadata.

### Message 2 — sender distribution, 7 March 2025 07:30:09 UTC

**16 To recipients:**
- `sydney.registry@art.gov.au`
- `ombudsman@ombo.nsw.gov.au`
- `info@ombo.nsw.gov.au`
- `ag@ag.gov.au`
- `police.nsw@police.nsw.gov.au`
- `info@ibac.vic.gov.au`
- `icac@icac.nsw.gov.au`
- `icac@icac.gov.au`
- `legal@ombudsman.vic.gov.au`
- `legalaid@legalaid.nsw.gov.au`
- `legal@amnesty.org`
- `legal@justiceconnect.org.au`
- `aedlegal@aed.org.au`
- `brian@sgmlegal.com.au`
- `Legal.Documents.Service@asic.gov.au`
- `admin@sgmlegal.com.au`

**2 CC recipients:**
- `tyoung@millsoakley.com.au`
- `ART.CORRESPONDENCE@ndis.gov.au`

The preserved transcript's To line omitted `legal@amnesty.org`; the live metadata includes it.

### Message 9 — sender distribution, 15 May 2025 23:36:49 UTC

**10 To recipients:**
- `tyoung@millsoakley.com.au`
- `letters@theage.com.au`
- `ART.CORRESPONDENCE@ndis.gov.au`
- `dandamclean@bigpond.com`
- `ombudsman@ombo.nsw.gov.au`
- `letters@smh.com.au`
- `sydney.registry@art.gov.au`
- `sukhi@diversitaswa.org.au`
- `info@ombo.nsw.gov.au`
- `letters@nypost.com`

No CC field returned. The preserved transcript omitted `dandamclean@bigpond.com` and `letters@nypost.com`.

### Message 11 — sender distribution, 15 May 2025 23:42:15 UTC

**8 To recipients:**
- `sydney.registry@art.gov.au`
- `ombudsman@ombo.nsw.gov.au`
- `info@ombo.nsw.gov.au`
- `dandamclean@bigpond.com`
- `letters@smh.com.au`
- `letters@nypost.com`
- `sukhi@diversitaswa.org.au`
- `letters@theage.com.au`

**2 CC recipients:**
- `tyoung@millsoakley.com.au`
- `ART.CORRESPONDENCE@ndis.gov.au`

The preserved transcript omitted `dandamclean@bigpond.com` and `letters@nypost.com` from the To line.

### Message 13 — sender distribution, 16 May 2025 00:28:32 UTC

**17 To recipients:**
- `sydney.registry@art.gov.au`
- `ombudsman@ombo.nsw.gov.au`
- `info@ombo.nsw.gov.au`
- `dandamclean@bigpond.com`
- `letters@smh.com.au`
- `letters@nypost.com`
- `sukhi@diversitaswa.org.au`
- `letters@theage.com.au`
- `hobart.registry@art.gov.au`
- `ag@ag.gov.au`
- `enquiry@courts.sa.gov.au`
- `enquiries@ndis.gov.au`
- `enquiries@naccinspector.gov.au`
- `enquiries@disabilitytrust.org.au`
- `enquiries@scss.org.au`
- `enquiries@sunnyfield.org.au`
- `enquiries@achieveaustralia.org.au`

**11 CC recipients:**
- `tyoung@millsoakley.com.au`
- `ART.CORRESPONDENCE@ndis.gov.au`
- `letters@theage.com.au`
- `letters@nypost.com`
- `letters@independent.co.uk`
- `letters@smh.com.au`
- `letters@theaustralian.com.au`
- `letters@theage.vom.au`
- `letters@nytimes.com`
- `ombudsman@ombo.nsw.gov.au`
- `ombudsman@ombudsman.gov.au`

The preserved transcript omitted `dandamclean@bigpond.com` and `letters@nypost.com` from To, and omitted four media recipients from CC: `letters@nypost.com`, `letters@independent.co.uk`, `letters@theage.vom.au`, `letters@nytimes.com`.

### Message 17 — sender distribution, 16 May 2025 00:37:30 UTC

**22 To recipients:**
- `sydney.registry@art.gov.au`
- `ombudsman@ombo.nsw.gov.au`
- `info@ombo.nsw.gov.au`
- `dandamclean@bigpond.com`
- `letters@smh.com.au`
- `letters@nypost.com`
- `sukhi@diversitaswa.org.au`
- `letters@theage.com.au`
- `letters@independent.co.uk`
- `letters@theaustralian.com.au`
- `letters@nytimes.com`
- `letters@theage.vom.au`
- `ombudsman@ombudsman.gov.au`
- `ombudsmansurvey@au.ey.com`
- `Legal.Documents.Service@asic.gov.au`
- `legal@amnesty.org`
- `legal@ombudsman.vic.gov.au`
- `aedlegal@aed.org.au`
- `legalaid@legalaid.nsw.gov.au`
- `legal@justiceconnect.org.au`
- `admin@sgmlegal.com.au`
- `brian@sgmlegal.com.au`

**2 CC recipients:**
- `tyoung@millsoakley.com.au`
- `ART.CORRESPONDENCE@ndis.gov.au`

The preserved transcript omitted seven To recipients: `dandamclean@bigpond.com`, `letters@nypost.com`, `letters@independent.co.uk`, `letters@nytimes.com`, `letters@theage.vom.au`, `ombudsmansurvey@au.ey.com`, and `letters@theage.vom.au` is recorded as a malformed domain in the actual Gmail header.

## Correction to batch 08

Batch 08's transcript-only recipient counts are superseded by this live Gmail metadata:
- 7 March 07:30:09: 16 To / 2 CC, not 15 / 2.
- 15 May 23:36:49: 10 To / 0 CC, not 8 / 0.
- 15 May 23:42:15: 8 To / 2 CC, not 6 / 2.
- 16 May 00:28:32: 17 To / 11 CC, not 15 / 7.
- 16 May 00:37:30: 22 To / 2 CC, not 15 / 2.

The correct Sukhi address in the 15–16 May messages is `sukhi@diversitaswa.org.au`. The previous batch 08 transcription typo `sukhi@diversitaswa.com.au` is corrected by its separate errata file.

## Important remaining exception

The connector returned 21 message objects while reporting `messageCount=24`. The three unreturned messages and their message IDs must be recovered by a further Gmail search or another message-listing route. Do not claim that all 24 message bodies or attachments have been read. The 21 returned metadata records are a live extraction, but the three-message gap remains unresolved.

**This is a separate additional register. Original archive files remain unchanged.**
