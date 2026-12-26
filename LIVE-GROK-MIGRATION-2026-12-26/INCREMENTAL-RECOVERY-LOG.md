# Live-source recovery log — incremental page retrieval

Snapshot target: 26 December 2026  
Live master: https://gods-witness-remains.grok.me/  
Repository: https://github.com/wezzo72/Barrandodger  
Branch: `live-grok-mirror-2026-12-26`

## Alternative method tested: browser link-following and page-by-page retrieval

The earlier direct-download attempt failed. In this execution, the browser's homepage link map was used as an alternative discovery route. Following links from the live homepage succeeded and returned full rendered page responses for several current pages.

### Pages opened successfully

| Live page | Result | Browser-rendered response |
|---|---|---|
| Homepage | Opened directly | 1,076 lines available |
| Paid to sit at the front | Followed homepage link | 54 lines; complete response captured |
| Christmas Day declaration | Followed homepage link | 738 lines available |
| Humanitarian SOS / How Much More | Followed homepage link | 1,165 lines available |
| The Great Reversal | Followed homepage link | 4,770 lines available |
| The Great Reckoning | Followed homepage link | 37 lines available |
| The Complete Record | Followed homepage link | 3,813 lines available |
| The Government Record | Followed homepage link | 4,608 lines available |

### File committed in this execution

`site/rendered-recoveries/paid-to-sit-at-the-front.rendered.md`

Commit: `c297421fd369dd610252fac3c03e6af11874eb0d`

This file is a clearly labelled browser-rendered textual recovery of the complete 54-line page response. It is not original HTML. It retains the live page's stated recording metadata and explicitly says that the MP4 bytes have not been retrieved or independently hash-verified.

## Additional retrieval attempts and results

- Direct GitHub connector fetch against Grok-hosted page URLs: rejected because that connector only accepts GitHub-hosted URLs. This is a connector restriction, not evidence that the Grok pages are unavailable.
- Direct browser open of individual deep URLs: failed for some pages, but following their links from the live homepage succeeded.
- `robots.txt` and `sitemap.xml`: not accessible through the browser retrieval route in this execution.
- The live homepage link-following route works and provides a usable way to continue recovering pages independently.

## Still outstanding

- Complete rendered-text captures for the 1,076-line homepage and the other opened pages.
- Discovery and retrieval of all linked assets.
- Actual HTML/CSS/JavaScript source bytes.
- Actual binary files, including `IMG_0292.mp4`.
- Independent file hashes and a functional deployed mirror.

The source-reported MP4 size and SHA-256 are not represented as independently verified.

## Next recovery action

Continue opening each live homepage link and capturing the rendered page response in manageable sections. Follow asset links individually, using their exact destinations from the page response. Preserve successful text recoveries as labelled rendered copies and actual downloads as original files, never mixing the two categories.
