# Execution update — alternative retrieval and incremental recovery

Date: 26 December 2026  
Branch: `live-grok-mirror-2026-12-26`

## New successful route: follow links from the live homepage

The live homepage was opened directly through the public browser. Its navigation and recent-publication links were then followed. This route succeeded where opening some deep URLs directly had failed.

Successfully opened from the homepage:

- Homepage: https://gods-witness-remains.grok.me/
- Paid to sit at the front: https://gods-witness-remains.grok.me/paid-to-sit-at-the-front.html
- Christmas Day declaration: https://gods-witness-remains.grok.me/declaration-of-non-consent-25-december-2026.html
- Humanitarian SOS / How Much More: https://gods-witness-remains.grok.me/books/how-much-more.html
- The Great Reversal: https://gods-witness-remains.grok.me/books/the-great-reversal.html
- The Great Reckoning: https://gods-witness-remains.grok.me/the-great-reckoning.html
- The Complete Record: https://gods-witness-remains.grok.me/the-complete-record
- The Government Record: https://gods-witness-remains.grok.me/the-government-record.html

The browser returned rendered page responses ranging from 37 to 4,770 lines. The Paid to sit at the front page's complete 54-line response has been saved as a labelled rendered recovery.

## Directly linked declaration resources

Following the Christmas Day declaration page links succeeded:

- Plain text: https://gods-witness-remains.grok.me/declarations/sovereignty-25-december-2026.txt — browser returned a 744-line text response.
- Legally fortified PDF: https://gods-witness-remains.grok.me/declarations/legally-fortified-declaration-of-non-consent-25-december-2026.pdf — browser opened a 268-page PDF.
- OpenTimestamps receipt: https://gods-witness-remains.grok.me/declarations/sovereignty-25-december-2026.txt.ots — browser route returned inaccessible.

The live page reports the text SHA-256 as `c5066e82d8e4f89c18ffdb9479e41d961f0032abf68a57b05a09f8fcab47f6bb` and the PDF SHA-256 as `10ed08d579644bf05c56c8a76defe5a516072fa5c78922195606c101e3aa1a3d`. These remain source-reported hashes, not independently recalculated in this migration.

## 26 December recording — release metadata verification

The live recording page links to the GitHub release `publish-media-2026-12-26`. The GitHub release API confirms that it contains `IMG_0292.mp4`, content type `video/mp4`, size 9,816,916 bytes, asset ID `943979033`, and digest `sha256:f15a1debf39ccd998db306b86c0a63f251b826a669259c95413a9734985f3a81`.

The release metadata is confirmed. The video bytes have not been copied into the migration directory.

## Files committed to the migration branch

1. `site/rendered-recoveries/paid-to-sit-at-the-front.rendered.md` — complete 54-line browser-rendered textual recovery. Its links were corrected to the exact Drive and GitHub release URLs.
2. `site/rendered-recoveries/sovereignty-25-december-2026.source-record.md` — records the live plain-text resource and 268-page PDF, with retrieval limitations.
3. `site/index.html` — staging index that links the recovered page, live source pages and known asset locations. It expressly states that it is not yet the completed mirror.
4. `ASSET-VERIFICATION-2026-12-26.md` — release metadata and declaration asset verification.
5. `INCREMENTAL-RECOVERY-LOG.md` — records the successful page-by-page retrieval route.

Most recent confirmed branch head at the time of this update: `d37e8742f1bc57b1dbae3e9d12624aa0d4547054`.

## Current status

- Alternative browser link-following route: successful.
- One complete rendered page saved and committed: yes.
- Staging index committed: yes.
- Current release asset metadata verified: yes.
- Plain-text declaration response opened: yes, but not byte-downloaded.
- 268-page PDF opened in browser: yes, but not byte-downloaded.
- Actual source HTML/CSS/JavaScript: not recovered.
- Binary assets copied into migration directory: none.
- All site pages captured: no.
- Functional full mirror verified: no.

## Next work

Continue using the successful homepage link-following route to recover more page content and linked resources. For every resource, distinguish between the browser-visible content, source-reported metadata and actual downloaded bytes. Do not represent the migration as complete until the actual files and site structure have been recovered and tested.
