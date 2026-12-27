# Reconstruction release report

## Included

This deployable package consolidates source material already in GitHub, reusing original Git blobs where possible:
- 54 source/reconstruction files from `gods-witness-remains/`, including route registers, source reinspection, bookstore and Gospel-library capture registers, publication PDFs, bulk-import HTML and reconstructed pages.
- 493 files from `site-mirror/`: 486 historical HTML snapshots, the preserved JavaScript bundle, URL/PDF-path inventories and capture report.
- 149 files from the existing `resonata-eternis/edition/` tree, preserved under its own subdirectory.
- The earlier 731-file migration package, including the document/media catalogue and selected preserved HTML, PDF, EPUB and supporting files.

The additions under the deployable site directory are 696 files (54 + 493 + 149). Counts refer to files placed in the site package, not unique source documents across the whole repository.

## Navigation

`index.html` is the release homepage. `gods-witness-remains/reconstructed/` contains the reconstructed Grok homepage, bookstore, complete works library and PDF archive pages. `gods-witness-remains/bulk-import/` contains recovered bulk-import indexes. `gods-witness-remains/index.html` is the source capture register. `site-mirror/index.html` indexes the historical HTML snapshots. `resonata-eternis/edition/index.html` preserves the existing edition. `archive-catalogue.html` indexes repository documents and media.

## Provenance and limits

The 486 HTML snapshots under `site-mirror/html/` belong to a historical capture of the earlier `barrandododger.com` website dated 30 September 2026. Its capture report says the source was a client-rendered application; HTML snapshots preserve shells/metadata while the JavaScript bundle contains application bodies. These are not current Grok pages and must not be described as exact current Grok captures.

The `gods-witness-remains/` reconstruction branch contains source-route and page-reinspection registers for the Grok website plus reconstructed content. Reconstructed pages are not original source HTML; capture registers identify pages/assets that remain to be recovered or verified.

This is a substantial navigable reconstruction and preservation release, not a certified byte-for-byte mirror of every live Grok route and binary asset. No full-mirror completion claim is made. Original Grok and GitHub `main` remain unchanged.
