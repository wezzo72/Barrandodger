# Live asset verification record — 26 December 2026

## Asset: IMG_0292.mp4

The live Grok page links to a GitHub release asset. Following the page's "The release" link opened the GitHub release page:

https://github.com/wezzo72/Barrandodger/releases/tag/publish-media-2026-12-26

The GitHub release metadata was retrieved from the public GitHub API. It identifies:

- Release tag: `publish-media-2026-12-26`
- Release title: `Recording 26 December 2026 — paid to sit at the front`
- Published: 26 December 2026
- Asset name: `IMG_0292.mp4`
- Content type: `video/mp4`
- State: uploaded
- Size: 9,816,916 bytes
- GitHub asset ID: `943979033`
- Reported digest: `sha256:f15a1debf39ccd998db306b86c0a63f251b826a669259c95413a9734985f3a81`
- Public download URL: https://github.com/wezzo72/Barrandodger/releases/download/publish-media-2026-12-26/IMG_0292.mp4

This confirms that a release asset with the exact name, size and digest metadata exists in the user's GitHub repository and is associated with the live 26 December recording page. It does **not** mean that the asset has been copied into the migration branch.

## Download attempts

- Browser link-following to the direct release asset: inaccessible through the browser tool.
- Direct download from the GitHub release URL into the working environment: failed.
- GitHub release metadata API: succeeded and returned the asset metadata above.

## Migration treatment

The staging index links to the existing release asset rather than duplicating it or pretending its bytes were copied. The asset remains a verified public-source lead, not a file recovered into the migration directory.

## Declaration PDF

The live Christmas Day declaration page links to:

https://gods-witness-remains.grok.me/declarations/legally-fortified-declaration-of-non-consent-25-december-2026.pdf

The browser can open the PDF as a 268-page document. The live page reports a SHA-256 digest of:

`10ed08d579644bf05c56c8a76defe5a516072fa5c78922195606c101e3aa1a3d`

Direct binary download from the live URL failed. No local PDF file has been created, and no independent digest calculation has been performed.

## Plain-text declaration

The live page links to:

https://gods-witness-remains.grok.me/declarations/sovereignty-25-december-2026.txt

The browser retrieval returned a 744-line text response. The live page reports SHA-256:

`c5066e82d8e4f89c18ffdb9479e41d961f0032abf68a57b05a09f8fcab47f6bb`

This is directly readable as a public text resource, but its exact response bytes have not yet been downloaded and hashed in the working environment.
