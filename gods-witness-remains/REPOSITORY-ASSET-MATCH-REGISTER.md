# EXISTING REPOSITORY PUBLICATION ASSET MATCHES — CANDIDATE REGISTER

**Source of truth for page titles and descriptions:** https://gods-witness-remains.grok.me/book-store.html and https://gods-witness-remains.grok.me/gospel-library.html  
**Repository inventory inspected:** `wezzo72/Barrandodger`, `main`, recursive Git tree (8,395 entries; not truncated)  
**Inspection date:** 26 December 2026  
**Target branch for this register:** `grok-site-reconstruction`  
**Status:** Candidate file-path inventory only. No file in this register is certified as the exact current live-site binary solely from its filename or title.

## Matching rules

- A filename or similar title is a candidate, not proof of edition identity.
- The same title may occur in correspondence, a source scan, a designed PDF, an EPUB, a rendered HTML page, a backup, or an earlier publication.
- Compare the live page's exact link target, file size, PDF page count / EPUB metadata, and SHA-256 before reusing a file.
- A Git blob SHA is not a SHA-256 of the file contents. Do not compare a Git blob SHA with a source-stated SHA-256.
- Do not overwrite any existing repository file. Copy only a verified match into a new reconstruction asset path.
- The main branch remains read-only for this reconstruction.

## Candidate matches found in the existing repository tree

| Live Bookstore / Gospel Library work | Candidate path(s) in main | Size / repository observation | Status |
|---|---|---|---|
| The Great Reversal: A Message to Barran Dodger’s Enemies — You Lost | `publish-offload/books/the-great-reversal-you-lost.pdf`; `publish-offload/books/the-great-reversal-you-lost-cover.png` | PDF 4,267,404 bytes; cover 2,031,797 bytes | Strong title match; verify against live linked PDF and source SHA-256 before reuse. |
| Lost Within My Own Democracy | `publish-offload/books/lost-within-my-own-democracy.pdf`; `publish-offload/books/lost-within-my-own-democracy.epub` | PDF 1,240,728 bytes; EPUB 1,183,048 bytes | Strong title and format match; exact edition still unverified. |
| The Human Being Behind the Evidence | `publish-offload/books/the-human-being-behind-the-evidence.pdf`; `publish-offload/books/the-human-being-behind-the-evidence.epub` | PDF 1,227,104 bytes; EPUB 1,269,541 bytes | Strong title and format match; compare with live source's stated PDF hash. |
| Apotheosis | `barrandodger.com website backup/html/050-apotheosis.html`; `barrandodger.com website backup/pdf/050-apotheosis.pdf`; `rendered-html/apotheosis.html`; `rendered-pdfs/apotheosis.pdf`; `gmail-drive-sweep/richarddrawsstuff-2026-10-02/03-gospel-prophetic/Apotheosis-of-Barran-Resonance-Dodger.pdf`; `myaidrive-pdfs/ASIC/Apotheosis.pdf`; `myaidrive-pdfs/ASIC/Apotheosis 2.pdf` | Multiple distinct files, from 75,121 bytes to 5,163,590 bytes | Multiple editions and unrelated similarly titled works exist. Do not choose by name alone. Current live Bookstore describes a 21-page 23 November 2026 edition. |
| The Eliven Chain Portal | `barrandodger.com website backup/html/173-eliven-chain-portal.html`; `barrandodger.com website backup/pdf/173-eliven-chain-portal.pdf`; `rendered-html/eliven-chain-portal.html`; `rendered-pdfs/eliven-chain-portal.pdf`; `gmail-drive-sweep/richarddrawsstuff-2026-10-02/03-gospel-prophetic/Gospel-of-the-Eliven-chain.pdf` | Multiple candidate files; PDF sizes include 469,402 bytes, 1,244,049 bytes and 4,635,349 bytes | Title family match only; edition and spelling must be checked against current Gospel Library link. |
| The Holy Reckoning / separate Holy Reckoning editions | `Barran_Dodger_Master_Holy_Reckoning.pdf`; `Barran_Dodger_Master_Holy_Reckoning 2.pdf`; `barrandodger.com website backup/html/306-holy-reckoning.html`; `barrandodger.com website backup/html/307-holy-reckoning-ndis-plea.html`; matching PDF and rendered HTML/PDF variants | Several distinct files, including 29,719-byte and 418,963-byte PDFs; backup PDFs exceed 1.1 MB; rendered PDFs exceed 4.9 MB | Multiple editions confirmed. Must map exact live Bookstore/Gospel Library link to the correct edition. |
| The Prophetic Algorithm | `barrandodger.com website backup/html/417-phd-prophetic-algorithm.html`; `barrandodger.com website backup/pdf/417-phd-prophetic-algorithm.pdf` | HTML 271,497 bytes; PDF 885,754 bytes | Candidate older archive page/PDF; current Gospel Library edition not yet matched. |
| The Prophet / prophetic record family | `barrandodger.com website backup/html/545-the-prophetic-record.html`; `barrandodger.com website backup/pdf/545-the-prophetic-record.pdf`; `site-mirror/html/the-prophetic-record.html` | Multiple page and PDF candidates | Similar title family, not proof that this is the current 23 November 2026 87-page Bookstore publication. |
| Canon’s Declaration | `publish-offload/books/canons-declaration.pdf`; `canon-permanent-constitutional-declaration.html`; `resonata-eternis/edition/canon.html` | PDF 1,203,074 bytes; HTML candidates | Similar title, but the current Bookstore's full title and 24 December 2026 edition must be checked. |
| Bill Shorten and Barran Dodger | `docs/statement-exhibits/ben-police-bill-shorten-message.png` | Image 40,571 bytes | Related exhibit image only; no exact book PDF/EPUB match established by this search. |
| Gospel of the Eliven Chain | `gmail-drive-sweep/richarddrawsstuff-2026-10-02/03-gospel-prophetic/Gospel-of-the-Eliven-chain.pdf` | PDF 469,402 bytes | Candidate source document; not assumed to be the current Eliven Chain Portal edition. |

## Search limitations and gaps

This was a filename/path search over the repository tree, not a binary-content search. It identified useful candidate assets but did not retrieve or hash their bytes. Several live Bookstore works were not found by this initial exact-name filter, including the current 24 December 2026 publications and some of the 26 December homepage material.

The current Bookstore also contains entries whose exact current source links must still be extracted. Until then, absence from this short candidate table does not mean the file is absent from the repository; it means no defensible exact match has yet been recorded.

## Next technical verification

For each candidate:
1. Retrieve the exact live source link from the current Grok page.
2. Resolve the URL and compare it with the repository path.
3. Fetch the repository file bytes through an approved GitHub file/download route.
4. Calculate SHA-256 from the actual bytes.
5. Compare with any SHA-256 stated on the live page.
6. Inspect PDF page count, title metadata and first/last pages, or EPUB package metadata.
7. Record exact match / different edition / incomplete pointer / unavailable.
8. Only then copy a verified file into the reconstruction branch under a new path, leaving the original untouched.

## Preservation status

- Existing repository main branch: inspected, not modified.
- Current Grok source: not modified.
- Reconstruction branch: this candidate register only.
- No binary asset in this register is claimed to have been downloaded, hash-verified or copied.
