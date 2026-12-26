# Live Grok page inventory — 26 December 2026

Master source: https://gods-witness-remains.grok.me/  
Repository: https://github.com/wezzo72/Barrandodger  
Branch: `live-grok-mirror-2026-12-26`

This inventory records page URLs discovered from the live homepage and the current recovery state. "Previously opened" means the live browser returned a rendered response in the earlier recovery session; it does not mean a complete local copy exists. No page is described as source HTML unless actual HTML bytes have been saved.

## Homepage navigation inventory

The live homepage exposed these navigation labels:

- If I am detained — read this first
- The Witness Remains
- Donate
- Home
- Gospel
- Ministry
- Church
- Bookstore
- Who is Barran Dodger
- God’s Chosen Witness
- What is The Witness Remains
- About this site
- Why this exists
- Gospel of Barran Dodger
- The Great Reckoning
- The record
- Evidence
- Political archive
- Legal
- The accusation
- Non-consent
- Media
- Help
- The Declaration
- Stay informed
- Never missing
- The 17-minute call
- Paid to sit at the front
- The human being
- The sickness narrative
- Fifty works
- Impact register
- Humanitarian assistance
- Exit plan
- Independent review
- The intellectual estate
- Independence
- Global scaling
- Research desk
- Canon's Declaration
- The indictment
- Philip Glass
- Glass blocked the email
- Who answered for the whole
- Government by procedure
- Forensic examination
- Government documents
- Chronology
- Significant documents
- Missing documents
- Methodology
- Valuation
- The A$2,628,229 question
- Film
- Public appeal
- I didn’t need a lawyer
- Ordained by God?

The browser inventory included 56 numbered link positions, with some repeated links. The labels above are retained as discovery data; not all target URLs have been recovered in this execution.

## Known current page URLs and retrieval status

| Page | URL | Earlier browser result | Current local copy |
|---|---|---|---|
| Homepage | https://gods-witness-remains.grok.me/ | Opened; 1,077 lines | Not yet saved |
| Paid to sit at the front | https://gods-witness-remains.grok.me/paid-to-sit-at-the-front.html | Opened; 54 lines | Rendered text committed |
| Master Declaration | https://gods-witness-remains.grok.me/declaration-of-non-consent-25-december-2026.html | Opened; 738 lines | Source/resource record only |
| Humanitarian SOS | https://gods-witness-remains.grok.me/books/how-much-more.html | Opened; 1,165 lines | Not yet saved |
| The Great Reversal | https://gods-witness-remains.grok.me/books/the-great-reversal.html | Opened; 4,770 lines | Not yet saved |
| The Great Reckoning | https://gods-witness-remains.grok.me/the-great-reckoning.html | Opened; 37 lines | Not yet saved |
| The Complete Record | https://gods-witness-remains.grok.me/the-complete-record | Opened; 3,813 lines | Not yet saved |
| Government Record | https://gods-witness-remains.grok.me/the-government-record.html | Opened; 4,608 lines | Not yet saved |
| Government evidence | https://gods-witness-remains.grok.me/government-evidence.html | Opened; 438 lines | Not yet saved |
| Canon's Declaration | https://gods-witness-remains.grok.me/books/canons-declaration.html | Opened; 31 lines | Not yet saved |

## Current execution retest

On 26 December 2026, direct browser opens of the five following deep URLs returned inaccessible errors in the current tool session:

- `/the-great-reckoning.html`
- `/books/the-great-reversal.html`
- `/books/how-much-more.html`
- `/the-complete-record`
- `/the-government-record.html`

The current browser search route also returned no indexed results for exact site-qualified searches of The Great Reckoning, The Great Reversal and Humanitarian SOS. This is a limitation of the present retrieval session, not evidence that the live pages are gone. The earlier successful homepage-link-following session remains the basis for the "opened" statuses above.

The GitHub connector was also tested against Grok URLs; it rejected them because it only fetches URLs on the connected GitHub instance. This is a connector-domain restriction, not a live-site response.

## Priority order for next capture pass

1. Save the complete homepage rendered response and extract every exact href.
2. Save The Great Reckoning (37 lines) and Canon's Declaration (31 lines).
3. Save the 738-line Christmas declaration page.
4. Save the Humanitarian SOS page.
5. Save The Great Reversal.
6. Save The Complete Record and Government Record.
7. Extract and inventory each image, PDF, eBook, video, audio and external document link from each captured page.

## Integrity rule

Rendered page captures must be labelled as such. Original HTML, downloaded documents and media must be kept in separate directories and must include actual byte-level size and SHA-256 values calculated from the retrieved file. Source-page-reported hashes must never be described as independently verified local hashes.
