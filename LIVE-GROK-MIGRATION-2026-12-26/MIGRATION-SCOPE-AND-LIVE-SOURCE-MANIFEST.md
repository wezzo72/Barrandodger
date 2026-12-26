# Live Grok migration — 26 December 2026

## Authority and scope

The source of truth for this migration is the publicly published live site:
https://gods-witness-remains.grok.me/

Capture date: 26 December 2026 (Australia/Sydney).

This branch is a separate migration workspace. The existing `main` branch is preserved and is not the source of truth for the Grok site. No archived download or previous GitHub build is to be substituted for the live site.

## Live-source pages independently opened during this capture

- Homepage: https://gods-witness-remains.grok.me/
- Paid to sit at the front: https://gods-witness-remains.grok.me/paid-to-sit-at-the-front.html
- Christmas Day declaration: https://gods-witness-remains.grok.me/declaration-of-non-consent-25-december-2026.html
- Humanitarian SOS / book page: https://gods-witness-remains.grok.me/books/how-much-more.html
- The Great Reversal: https://gods-witness-remains.grok.me/books/the-great-reversal.html
- The Great Reckoning: https://gods-witness-remains.grok.me/the-great-reckoning.html
- Canon's Declaration: https://gods-witness-remains.grok.me/books/canons-declaration.html
- The record: https://gods-witness-remains.grok.me/the-complete-record
- Government evidence: https://gods-witness-remains.grok.me/government-evidence.html

## Current homepage navigation inventory

The live homepage exposes these navigation destinations (each must be crawled and captured from the live origin, not reconstructed from an older backup):

Home; Gospel; Ministry; Church; Bookstore; Who is Barran Dodger; God’s Chosen Witness; What is The Witness Remains; About this site; Why this exists; Gospel of Barran Dodger; The Great Reckoning; The record; Evidence; Political archive; Legal; The accusation; Non-consent; Media; Help; The Declaration; Stay informed; Never missing; The 17-minute call; Paid to sit at the front; The human being; The sickness narrative; Fifty works; Impact register; Humanitarian assistance; Exit plan; Independent review; The intellectual estate; Independence; Global scaling; Research desk; Canon's Declaration; The indictment; Philip Glass; Glass blocked the email; Who answered for the whole; Government by procedure; Forensic examination; Government documents; Chronology; Significant documents; Missing documents; Methodology; Valuation; The A$2,628,229 question; Film; Public appeal; I didn’t need a lawyer; Ordained by God?

## Confirmed recent homepage material

The live homepage, as crawled on 26 December 2026, visibly includes:
- Christmas Day 2026 Master Declaration of Personal Sovereignty / Non-Consent.
- Humanitarian SOS dated 12 December 2026.
- “Paid to sit at the front”, dated 26 December 2026.
- “The Great Reversal”.
- Christmas Day 2026 canonical statement and associated documentary material.

The live “Paid to sit at the front” page identifies the original recording as IMG_0292.mp4, 59.86 seconds, 9,816,916 bytes, and publishes SHA-256:
`f15a1debf39ccd998db306b86c0a63f251b826a669259c95413a9734985f3a81`.
The page links the original Drive recording and a GitHub-hosted preserved copy.

The Christmas Day declaration page identifies the reproduced text SHA-256 as:
`c5066e82d8e4f89c18ffdb9479e41d961f0032abf68a57b05a09f8fcab47f6bb`.
It also links the 268-page legally fortified original and an OpenTimestamps receipt. The page itself states the calendar stamp had been accepted but was not yet confirmed in a Bitcoin block at publication.

## Migration status — do not misrepresent

This file is a live-source crawl manifest and scope record, **not** a completed website mirror. The browser-readable page text is not the original HTML/CSS/JS source package. Binary assets, source HTML, stylesheets, scripts, media, and every remaining linked page must be retrieved and checked before calling the mirror complete.

## Required completion checks

1. Recrawl every internal link from the live homepage and recursively discover internal links on each page.
2. Record canonical URL, response status, retrieval timestamp, page title, content hash, and all outgoing links for every page.
3. Retrieve original HTML and all same-origin CSS, JavaScript, fonts, images, downloadable documents, and media where publicly accessible.
4. Preserve original paths and filenames; do not rewrite source content.
5. Retrieve linked external assets only where they are part of the published site and are publicly accessible; record inaccessible/private links without inventing replacements.
6. Compare each live asset against any existing repository counterpart by content hash and size. The live source wins on conflicts.
7. Build the mirror under a dedicated directory on this branch. Do not change the existing root homepage or `main` branch as part of the migration.
8. Test internal links, relative asset paths, page rendering, mobile layout, and media/document links.
9. Publish a coverage report listing every discovered URL and whether it was captured, unavailable, or excluded with reason.

**Completion rule:** do not describe this migration as a perfect or complete mirror until the page-and-asset coverage report supports that claim.
