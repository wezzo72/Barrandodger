# Existing Repository Content Map — Grok Reconstruction

**Compared:** 26 December 2026  
**Reference branch:** `main`  
**Working branch:** `grok-site-reconstruction`  
**Purpose:** Identify material already present so the new reconstruction does not duplicate, overwrite, or mistake an older site for the current Grok site.

## Important distinction

The existing repository is a substantial archive and contains earlier website generations, rendered HTML, document collections, media, and preservation captures. That is valuable source material. It is not, by itself, proof that the current Grok website has already been migrated. The live Grok homepage and navigation observed on 26 December 2026 have a different current structure and include newly dated pages and linked assets.

## Files inspected on `main`

| Existing path | Current file size (characters) | Assessment |
|---|---:|---|
| `COMPLETE-SITE-INDEX.html` | 227,044 | Earlier complete site index; title identifies 660 pages. Valuable legacy navigation source, not verified as current Grok index. |
| `master-evidence-archive.html` | 20,994 | Existing evidence archive page; compare its records and links against the current Grok Evidence and Record pages. |
| `book-of-the-witness-remains.html` | 73,841 | Existing book/long-form publication; not assumed identical to the current Grok bookstore or book pages. |
| `gospels-prophetic.html` | 3,027 | Existing Gospel navigation page; requires content and link comparison. |
| `chosen-witness.html` | 76,127 | Existing chosen-witness page; requires comparison with current Grok page. |
| `media.html` | 14,245 | Existing media page; requires comparison with current Grok media links and embedded assets. |
| `methodology.html` | 5,819 | Existing methodology page; compare before reuse. |
| `legal-brief.html` | 25,030 | Existing legal brief; not assumed identical to the current Grok Legal or Legal Fortification pages. |
| `index.html` | 2,013 | Current root file is a redirect to the Resonata Eternis edition. It is not the current Grok homepage and must not be replaced during this phase. |

The inspected main-branch blob SHAs are retained in the Git history. No file in this table was edited.

## Other repository holdings identified

The recursive repository tree contains 8,395 entries, including 2,277 HTML/CSS/JavaScript/JSON/XML files and approximately 4,460 image, media, font, PDF, and EPUB-like assets (extensions counted from the tree listing). Relevant existing collections include:

- `barrandodger.com website backup/html/` — earlier page-by-page HTML backup.
- `rendered-html/` — rendered legacy pages.
- `site-mirror/`, `site-large/`, `wix-mirror/` — earlier site/mirror work.
- `evidence/website-existence-capture-2026-10-04/` — earlier capture manifests and evidence of prior site states.
- `data/`, `assets/`, `tabs/` — data, scripts, and navigation components.
- `site-pdfs/`, `site-recordings/`, `rendered-pdfs/` — existing document and media collections.
- `resonata-eternis/edition/` — the content currently targeted by the Pages deployment workflow.

## Reuse rules

1. Reuse an existing file only after comparing its actual content, date, links, images, and purpose with the live Grok source.
2. Where the existing file is an older edition, preserve it as an archive and create a separate current-Grok page. Do not silently replace the older edition.
3. Where content is byte-identical or demonstrably the same edition, record the source path and reuse it rather than creating needless duplicates.
4. Where the Grok page contains new material, preserve the new text and add a source-to-repository mapping.
5. Keep the existing `main` branch and Pages deployment unchanged until a complete test and explicit publication decision.

## Next comparison targets

Compare the live Grok pages against the existing files and directories most likely to contain related material: Gospel, Ministry, Church, Bookstore, Who is Barran Dodger, God’s Chosen Witness, The Record, Evidence, Legal, The Accusation, Non-consent, Media, Fifty Works, Canon’s Declaration, The Indictment, Government Documents, Forensic Examination, Chronology, Significant Documents, Methodology, Valuation, Film, and Public Appeal.

## Change log

- 26 December 2026: Inspected nine representative HTML files on `main` and enumerated relevant repository holdings.
- 26 December 2026: No edits to `main`, no deployment changes, and no changes to the Grok source website.
