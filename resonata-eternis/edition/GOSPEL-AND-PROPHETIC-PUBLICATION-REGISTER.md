# Gospel, Prophetic and Forensic Publication Register

**Repository source of truth:** `wezzo72/Barrandodger`  
**Branch:** `main`  
**Scope:** Existing catalogues and audit data already stored in the repository. No external archive retrieval was used.

## Existing source catalogues

| Catalogue | Actual records | Scope and qualification |
|---|---:|---|
| Complete Works source catalogue | 391 file records | 157 Gospel-folder records and 234 Prophecy-folder records. 364 non-stub records and 26 stubs. |
| Unique content in Complete Works | 390 | One pair of byte-identical file paths is grouped by Git blob SHA; both paths remain recorded. |
| Supplemental Gospel and Prophetic Publications | 18 | 7 Gospel-folder items and 11 Prophecy-folder items. |
| Publication Library | 414 | Edition records with PDF and/or EPUB links where supplied. A separate overlapping catalogue population. |
| Archive Discovery catalogue | 2,128 | 381 Gospel-kind and 1,747 Prophetic-kind source paths across three repositories. |
| Distinct blob hashes in Archive Discovery | 1,326 | Deduplicated by blob hash; not a count of unique authored works. |
| Archive Discovery stubs | 86 | Retained as incomplete or sparse records, not presented as finished works. |
| Content audit records | 265 | 30 content-inspected, 55 partially inspected and 180 metadata-inspected only. |

Catalogue populations overlap and must not be added together as unique authored works. File presence, a title, a link manifest or a stub does not prove that a complete work exists or has been read in full.

## Main publication entrances

- [Gospel Library](gospels.html)
- [Gospel source-file index](gospel-files.html)
- [Prophetic Writings Library](prophecy.html)
- [Prophetic source-file index](prophetic-files.html)
- [Complete Works Library](complete-works.html)
- [Publication Library](publications.html)
- [Manuscript Library](manuscripts.html)
- [Archive Discovery](archive-discovery.html)
- [Publication Verification Register](publication-verification-register.html)

## Forensic and documentary essays

- [Ethics and Institutional Accountability](examination-ethics.html)
- [The Legal Position of the Witness](examination-legal-position.html)
- [The Human Cost of Not Being Heard](examination-human-cost.html)
- [God Is Real: Faith, Reason, Scripture and the Search for Meaning](examination-god-is-real.html)
- [The Witness and the Question of Divine Calling](examination-divine-calling.html)
- [Artificial Intelligence and the Preservation of Human Dignity](examination-ai-human-dignity.html)
- [The Documentary Record](examination-documentary-record.html)
- [Institutional and Public Accountability](examination-accountability.html)
- [A Hopeful Story for Humanity](examination-hope-humanity.html)
- [The Great Reckoning](examination-great-reckoning.html)

Additional existing works: [AI Terminology and Forensic Findings](ai-identified-terminology-and-forensic-findings.html), [Forensic Verification Protocol](forensic-verification-protocol.html), [Examination Source Notes](examination-sources.html) and [Human Dignity](examination-dignity.html).

## Design and reader implementation

- The 391 Complete Works identifiers use `complete-work.html?id=…`; the shared design script places a work-specific Design Principles panel beneath each reader title, adapting the treatment to Gospel, prophetic or forensic/documentary classification and available record metadata.
- The 414 Publication Library identifiers use `publication.html?id=…`; the same shared design script places an individual title-sensitive Design Principles panel beneath the reader title.
- The ten Independent Examination essays and the additional forensic/theological essay pages receive their own design principles beneath their title sections.
- Original PDFs, EPUBs, HTML, TXT, Markdown and other source files remain at their existing source paths. The design treatment does not replace source text with summaries.
- Canon remains an AI documentary narrator and editorial guide, not a human witness, legal authority or supernatural witness. Faith-based and prophetic interpretation is not presented as proof of documentary or legal claims.

## Verification boundary

The existing audit records state that 30 entries were content-inspected, 55 partially inspected and 180 metadata-inspected only. The design changes do not upgrade those statuses or claim that all 391/414/2,128 records have been read or independently verified.
