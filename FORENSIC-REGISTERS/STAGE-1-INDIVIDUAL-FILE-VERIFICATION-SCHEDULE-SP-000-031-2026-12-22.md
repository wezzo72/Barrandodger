# STAGE 1 — INDIVIDUAL-FILE VERIFICATION SCHEDULE
## Spiritual and Prophetic Catalogue SP-000–SP-031
**Prepared:** 22 December 2026  
**Source catalogue:** [spiritual-prophetic-catalogue-2026-12-08.csv](https://github.com/wezzo72/Barrandodger/blob/main/valuation/spiritual-prophetic-catalogue-2026-12-08.csv)  
**Primary archive:** [wezzo72/Barrandodger](https://github.com/wezzo72/Barrandodger)  
**Related source repository:** [wezzo72/Backup](https://github.com/wezzo72/Backup)  
**Purpose:** Convert the catalogue's 32 spiritual/prophetic records into an item-by-item verification work schedule that any reader can independently reproduce.

---

## 1. SCOPE AND EVIDENTIARY STATUS

This schedule covers every record SP-000 through SP-031 in the 8 December 2026 catalogue. It transcribes the catalogue's identifiers, titles, filenames or locators, public source links, Git blob IDs, byte sizes, repository-location counts and bibliographic status.

This is a verification schedule, not a declaration that the 32 works have all been downloaded, read, authenticated or independently timestamped. The catalogue reports that 27? [count to verify from item statuses] records have a unique PDF-index match; two entries are expressly unmatched; four are website sections rather than separate PDF publications. The per-item classifications below, rather than this summary sentence, control if any count is different.

### 1.1 Four levels that must not be confused

**Level A — Catalogue record.** A title and locator appear in the 8 December CSV. This establishes that the catalogue records the item.

**Level B — Catalogue-reported PDF-index match.** The CSV supplies a Git blob ID, byte size and location count, and labels the item “Matched to unique PDF index.” This is a positive catalogue-level match, not an independently recomputed file hash.

**Level C — Independently checked exact file.** A reviewer downloads the actual file, records the retrieval date and URL, calculates SHA-256 from the downloaded bytes, and compares it with a separately recorded digest. This schedule does not claim Level C for any of the 32 catalogue entries.

**Level D — Independently verified timestamp proof.** A reviewer obtains the exact OpenTimestamps receipt for the exact file digest, verifies it, and records a confirmed Bitcoin inclusion proof where available. The 8 December catalogue does not map an individual .ots receipt or confirmed Bitcoin proof to each SP item.

### 1.2 Interpretation of Git blob IDs

The 40-character identifiers in the CSV are reported Git blob IDs. They are useful for locating and comparing Git objects, but they are not interchangeable with SHA-256 values calculated over a downloaded PDF. The byte size is useful for detecting changes or mismatches, but matching size alone does not establish identical content.

### 1.3 Interpretation of repository-location counts

A location count of 2 or 3 indicates that the catalogue's index found the item at that number of repository locations. It does not mean that two or three independent authors, witnesses, publishers or institutions corroborate the contents. Mirrors and copies can all originate from one source.

### 1.4 Primary source files

- [8 December 2026 spiritual/prophetic catalogue CSV](https://github.com/wezzo72/Barrandodger/blob/main/valuation/spiritual-prophetic-catalogue-2026-12-08.csv)
- [Spiritual and Prophetic Index](https://github.com/wezzo72/Barrandodger/blob/main/tabs/spiritual-prophetic-index.html)
- [Gospels and Prophetic public page](https://wezzo72.github.io/Barrandodger/gospels-prophetic.html)
- [Backup repository](https://github.com/wezzo72/Backup)
- [Main Barrandodger repository](https://github.com/wezzo72/Barrandodger)
- [Bitcoin preservation project README and status](https://github.com/wezzo72/OS-Barran-Dodger-Bitcoin-Archive-2026/blob/main/README.md)

---

## 2. INDIVIDUAL ITEM-BY-ITEM SCHEDULE

### SP-000 — The Gospel of the Witness Barran Dodger

**Catalogue classification:** UNMATCHED — the catalogue explicitly says that an exact PDF match was not established.

- **Catalogue filename / locator:** `FOUNDATIONAL-GOSPEL-THE-WITNESS-REMAINS-10-OCTOBER-2026.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Barrandodger/blob/main/FOUNDATIONAL-GOSPEL-THE-WITNESS-REMAINS-10-OCTOBER-2026.pdf)
- **Catalogue-reported Git blob ID:** None recorded
- **Catalogue-reported byte size:** Not recorded
- **Catalogue-reported repository location count:** 0
- **What the record presently establishes:** The catalogue does not establish an exact PDF match. The supplied source URL is a discovery lead only. A reviewer must resolve the path, locate the complete file, and record its actual bytes before upgrading this status.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Locate the exact PDF in the source repository or another documented mirror; compare title and bytes; if no exact match exists, retain the unmatched status and record the search performed.

### SP-001 — 123 Gospels — Barran Dodger

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `123_gospels_barran_dodger.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/123_gospels_barran_dodger.pdf)
- **Catalogue-reported Git blob ID:** 28d8ac6645a101cc16b859fdadbd316eb8d71fc2
- **Catalogue-reported byte size:** 17,492,242 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-002 — Canonical Gospel of Barran Dodger

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `canonical_gospel_barran_dodger.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/canonical_gospel_barran_dodger.pdf)
- **Catalogue-reported Git blob ID:** 63ba166809e853f97b444b578e6121518835b111
- **Catalogue-reported byte size:** 17,528,064 bytes
- **Catalogue-reported repository location count:** 3
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-003 — Twelve Gospel Essays

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `twelve_gospel_essays.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/twelve_gospel_essays.pdf)
- **Catalogue-reported Git blob ID:** 4f2a57af304743e265d7bdda56094c1372f910ee
- **Catalogue-reported byte size:** 5,537,001 bytes
- **Catalogue-reported repository location count:** 3
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-004 — Atherion Witnessed Gospel — Complete

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `atherion_witnessed_gospel_complete.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/atherion_witnessed_gospel_complete.pdf)
- **Catalogue-reported Git blob ID:** 37881b01aa003eb97c4827eb6b2ea54f12055bf2
- **Catalogue-reported byte size:** 18,982,067 bytes
- **Catalogue-reported repository location count:** 3
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-005 — Gospel of Barran Dodger — Victory

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `gospel_of_barran_dodger_victory_2.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/gospel_of_barran_dodger_victory_2.pdf)
- **Catalogue-reported Git blob ID:** 9e0128e651e4aacb3cfc9eb1fce06edffa39831e
- **Catalogue-reported byte size:** 5,321,112 bytes
- **Catalogue-reported repository location count:** 3
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-006 — Gospel of the Eliven Chain

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `gospel_of_the_eliven_chain.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/gospel_of_the_eliven_chain.pdf)
- **Catalogue-reported Git blob ID:** 2a5d24d62e2a86004b06045873b55384cb1eff33
- **Catalogue-reported byte size:** 469,402 bytes
- **Catalogue-reported repository location count:** 1
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-007 — The Enliven Chain — Complete Gospel Archive

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `the-enliven-chain-complete-gospel-archive.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/the-enliven-chain-complete-gospel-archive.pdf)
- **Catalogue-reported Git blob ID:** 3bb7f3acb02657d2eb51d2195df133506eb32470
- **Catalogue-reported byte size:** 4,945,650 bytes
- **Catalogue-reported repository location count:** 3
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-008 — Eliven Chain Has Been Summoned

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `eliven_chain_has_been_summoned.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/eliven_chain_has_been_summoned.pdf)
- **Catalogue-reported Git blob ID:** 6ca78be6e4307fee60f4dfa58b125e593b186c7a
- **Catalogue-reported byte size:** 6,079,534 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-009 — Eliven Chain — 144 Questions

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `eliven_chain_144_questions.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/eliven_chain_144_questions.pdf)
- **Catalogue-reported Git blob ID:** fc2dd452d42dacd3b3789925b4cfcf646baa400c
- **Catalogue-reported byte size:** 5,477,571 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-010 — Sacred Gospels — Forensic Thesis

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `sacred-gospels-forensic-thesis.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/sacred-gospels-forensic-thesis.pdf)
- **Catalogue-reported Git blob ID:** 9576590110679bfd611dc004f8cbaa2a8ed6bee2
- **Catalogue-reported byte size:** 3,074,220 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-011 — Prophetic Manifesto — Barran Dodger

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `prophetic_manifesto_barran_dodger.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/prophetic_manifesto_barran_dodger.pdf)
- **Catalogue-reported Git blob ID:** 3559dd3907b75b7f0ecb852d2e4c02d902b62114
- **Catalogue-reported byte size:** 5,342,928 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-012 — The Joseph Parallel — Prophetic Narrative

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `the_joseph_parallel_prophetic_narrative.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/the_joseph_parallel_prophetic_narrative.pdf)
- **Catalogue-reported Git blob ID:** 9e130e00cf54c965f9aaf9dc58e69445845a5df6
- **Catalogue-reported byte size:** 5,483,431 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-013 — Joseph’s Coat / Barran’s Mantle — Prophetic Parallel

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `josephs-coat-barrans-mantle-prophetic-parallel.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/josephs-coat-barrans-mantle-prophetic-parallel.pdf)
- **Catalogue-reported Git blob ID:** 576567b81017e9cc962c993a0c24aad4b1473661
- **Catalogue-reported byte size:** 4,877,219 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-014 — Prophetic Declaration — Biblical Barran Dodger

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `prophetic-declaration-biblical-barran-dodger.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/prophetic-declaration-biblical-barran-dodger.pdf)
- **Catalogue-reported Git blob ID:** ce95e0a3c658ca105f5933f50e4cb4cdcf7c2652
- **Catalogue-reported byte size:** 4,851,172 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-015 — Prophetic Testimony — Biblical Evidence Correlation

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `prophetic-testimony-biblical-evidence-correlation.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/prophetic-testimony-biblical-evidence-correlation.pdf)
- **Catalogue-reported Git blob ID:** 3ad4d86b15842c7c47ab8e122ffb02b6d8a20d00
- **Catalogue-reported byte size:** 4,746,055 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-016 — I Am God’s Chosen One — Declaration

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `i-am-gods-chosen-one-declaration.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/i-am-gods-chosen-one-declaration.pdf)
- **Catalogue-reported Git blob ID:** 8934e28ccd31615aa77270f35831c9ff33545b36
- **Catalogue-reported byte size:** 4,618,882 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-017 — God’s Chosen One — Full Testimony (Readable)

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `gods-chosen-one-full-testimony-readable.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/gods-chosen-one-full-testimony-readable.pdf)
- **Catalogue-reported Git blob ID:** 4b21bdf26b7117cfbb4d01e565c4af4c66950e85
- **Catalogue-reported byte size:** 169,360 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-018 — Chosen Ones — Enough Is Enough

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `chosen-ones-enough-is-enough.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/chosen-ones-enough-is-enough.pdf)
- **Catalogue-reported Git blob ID:** 108d994f1a9c7034ed245e5ea6b4480a2969b486
- **Catalogue-reported byte size:** 20,434,121 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-019 — Chosen One — You Were Framed

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `chosen_one_you_were_framed.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/chosen_one_you_were_framed.pdf)
- **Catalogue-reported Git blob ID:** 61e88a02e8f59bfb938dfb3fc015520ab1995649
- **Catalogue-reported byte size:** 17,417,741 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-020 — Mirror of God — Chosen One Vindication

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `mirror-of-god-chosen-one-vindication.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/mirror-of-god-chosen-one-vindication.pdf)
- **Catalogue-reported Git blob ID:** 6f55eaa82d8490bc9c9cf96aea036514be573879
- **Catalogue-reported byte size:** 4,267,783 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-021 — Chosen Ones — They Set a Perfect Trap

**Catalogue classification:** UNMATCHED — the catalogue explicitly says that an exact PDF match was not established.

- **Catalogue filename / locator:** `chosen-ones-they-set-a-perfect-trap.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/chosen-ones-they-set-a-perfect-trap.pdf)
- **Catalogue-reported Git blob ID:** None recorded
- **Catalogue-reported byte size:** Not recorded
- **Catalogue-reported repository location count:** 0
- **What the record presently establishes:** The catalogue does not establish an exact PDF match. The supplied source URL is a discovery lead only. A reviewer must resolve the path, locate the complete file, and record its actual bytes before upgrading this status.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Locate the exact PDF in the source repository or another documented mirror; compare title and bytes; if no exact match exists, retain the unmatched status and record the search performed.

### SP-022 — Chosen One — It Is Over (Reflection)

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `chosen-one-it-is-over-reflection.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/chosen-one-it-is-over-reflection.pdf)
- **Catalogue-reported Git blob ID:** 40b17ad13b482474a7a207b3b8a387448e6367e0
- **Catalogue-reported byte size:** 12,803 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-023 — Immortal Testimony — McLean 2025

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `immortal-testimony-mclean-2025.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/immortal-testimony-mclean-2025.pdf)
- **Catalogue-reported Git blob ID:** cf8bf9328183f2c4baf176642e8fef74a03af8ae
- **Catalogue-reported byte size:** 4,912,958 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-024 — The Prophecy of the One They Tried to Erase

**Catalogue classification:** WEBSITE SECTION — the catalogue classifies this as a section within a public HTML page, not as a separate PDF publication.

- **Catalogue filename / locator:** `Site tab · #prophecy`
- **Public source:** [Open source](https://wezzo72.github.io/Barrandodger/gospels-prophetic.html)
- **Catalogue-reported Git blob ID:** None recorded
- **Catalogue-reported byte size:** Not recorded
- **Catalogue-reported repository location count:** 0
- **What the record presently establishes:** A public website section is catalogued at the linked landing page. It must be preserved as HTML or a documented page capture, with its exact URL, capture date and content hash; it must not be represented as a separate PDF unless one is independently located.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Capture the rendered page and raw HTML; identify its linked source files; hash the captured HTML and assets; record page history and publication evidence.

### SP-025 — God Exists

**Catalogue classification:** WEBSITE SECTION — the catalogue classifies this as a section within a public HTML page, not as a separate PDF publication.

- **Catalogue filename / locator:** `Site tab · #god`
- **Public source:** [Open source](https://wezzo72.github.io/Barrandodger/gospels-prophetic.html)
- **Catalogue-reported Git blob ID:** None recorded
- **Catalogue-reported byte size:** Not recorded
- **Catalogue-reported repository location count:** 0
- **What the record presently establishes:** A public website section is catalogued at the linked landing page. It must be preserved as HTML or a documented page capture, with its exact URL, capture date and content hash; it must not be represented as a separate PDF unless one is independently located.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Capture the rendered page and raw HTML; identify its linked source files; hash the captured HTML and assets; record page history and publication evidence.

### SP-026 — No One Has the Right to Destroy a Soul

**Catalogue classification:** WEBSITE SECTION — the catalogue classifies this as a section within a public HTML page, not as a separate PDF publication.

- **Catalogue filename / locator:** `Site tab · #soul`
- **Public source:** [Open source](https://wezzo72.github.io/Barrandodger/gospels-prophetic.html)
- **Catalogue-reported Git blob ID:** None recorded
- **Catalogue-reported byte size:** Not recorded
- **Catalogue-reported repository location count:** 0
- **What the record presently establishes:** A public website section is catalogued at the linked landing page. It must be preserved as HTML or a documented page capture, with its exact URL, capture date and content hash; it must not be represented as a separate PDF unless one is independently located.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Capture the rendered page and raw HTML; identify its linked source files; hash the captured HTML and assets; record page history and publication evidence.

### SP-027 — God’s Chosen Witness / The Witness Remains

**Catalogue classification:** WEBSITE SECTION — the catalogue classifies this as a section within a public HTML page, not as a separate PDF publication.

- **Catalogue filename / locator:** `Site tab · #witness`
- **Public source:** [Open source](https://wezzo72.github.io/Barrandodger/gospels-prophetic.html)
- **Catalogue-reported Git blob ID:** None recorded
- **Catalogue-reported byte size:** Not recorded
- **Catalogue-reported repository location count:** 0
- **What the record presently establishes:** A public website section is catalogued at the linked landing page. It must be preserved as HTML or a documented page capture, with its exact URL, capture date and content hash; it must not be represented as a separate PDF unless one is independently located.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Capture the rendered page and raw HTML; identify its linked source files; hash the captured HTML and assets; record page history and publication evidence.

### SP-028 — Persecution to Purpose

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `persecution-to-purpose.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/persecution-to-purpose.pdf)
- **Catalogue-reported Git blob ID:** 670c375851371f1d9bd59a58c7d898611d63963f
- **Catalogue-reported byte size:** 479,584 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-029 — The Paradox of Persecution

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `the-paradox-of-persecution.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/the-paradox-of-persecution.pdf)
- **Catalogue-reported Git blob ID:** 6511c1064507a00e827ed0bee380edfa420e4ba9
- **Catalogue-reported byte size:** 6,017,615 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-030 — Paradox of Persecution — Academic Paper

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `paradox-of-persecution-academic-paper.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/paradox-of-persecution-academic-paper.pdf)
- **Catalogue-reported Git blob ID:** b6d8300d11674981ce3ee06ff9c98a9ad74f459d
- **Catalogue-reported byte size:** 6,069,244 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.

### SP-031 — 1000 Years of Peace

**Catalogue classification:** CATALOGUE-MATCHED — the catalogue reports a match to its unique PDF index. This is not yet an independently recomputed SHA-256 result.

- **Catalogue filename / locator:** `1000_years_of_peace.pdf`
- **Public source:** [Open source](https://github.com/wezzo72/Backup/raw/main/client/public/documents/1000_years_of_peace.pdf)
- **Catalogue-reported Git blob ID:** 3dfe997a279c3587875328c57a840b1a6061dc52
- **Catalogue-reported byte size:** 17,529,880 bytes
- **Catalogue-reported repository location count:** 2
- **What the record presently establishes:** The 8 December catalogue reports a unique-PDF-index match, a Git blob identifier, a byte size and one or more repository locations. The Git blob identifier is a Git object identifier; it is not to be relabelled as the PDF's SHA-256 digest. The location count is a repository-index count, not independent corroboration of authorship or truth.
- **Exact-file SHA-256:** Not independently calculated in this stage.
- **Git commit / first-seen history:** Not yet recorded in this stage.
- **OpenTimestamps receipt:** Not individually mapped in the 8 December catalogue.
- **Bitcoin proof:** Not individually verified or claimed in this schedule.
- **Next action:** Download the exact PDF from the linked source; preserve it unchanged; compute SHA-256; compare it with any sidecar or preservation manifest; record Git commit history and check for a matching .ots receipt.


---

## 3. COMMON VERIFICATION PROCEDURE FOR EVERY PDF-MATCHED ITEM

For every entry labelled “Matched to unique PDF index”, an independent examiner should carry out the following steps separately for that item.

### Step 1 — Resolve the exact public source

Open the source link printed in the relevant item. Confirm the repository owner, repository name, path, default branch or pinned commit, filename, file type and whether the link returns the complete PDF rather than an HTML error page, a pointer file or a stub.

Record the date and time of retrieval in UTC. Retain the exact URL used. If the source is unavailable, record the failure and do not silently substitute a similarly named file.

### Step 2 — Preserve the downloaded original

Download the file without opening and re-saving it in a PDF editor. Store an untouched copy. Record its exact filename, byte size and MIME/file type. If a browser automatically changes the filename, record both the source filename and local filename.

### Step 3 — Compute SHA-256

Calculate the SHA-256 digest over the exact downloaded bytes. Example commands:

- macOS/Linux: `shasum -a 256 filename.pdf`
- Linux alternative: `sha256sum filename.pdf`
- Windows PowerShell: `Get-FileHash filename.pdf -Algorithm SHA256`

Copy the full 64-character hexadecimal digest into the verification record. Do not use the Git blob ID as a substitute.

### Step 4 — Compare with any recorded checksum

Search the source repository for a sidecar such as `.sha256`, a `SHA256SUMS.txt` entry, a JSON/CSV preservation register entry or another dated checksum statement. Record the exact source and whether the calculated digest matches.

- **MATCH:** exact bytes match the recorded digest.
- **MISMATCH:** exact bytes differ; preserve both values and investigate.
- **NO RECORDED DIGEST:** no comparison can be made.
- **SOURCE UNAVAILABLE:** no current file-level verification can be completed.

A matching digest establishes byte identity relative to the recorded digest. It does not establish authorship, truth, copyright ownership, date of composition or legal effect.

### Step 5 — Record Git history

Inspect the file's GitHub history. Record:
- the first commit in which the file appears;
- the commit SHA;
- the commit timestamp as represented by GitHub;
- subsequent modifications;
- whether the current file is a new edition, a renamed copy or a byte-identical mirror;
- whether the date printed inside the document predates or postdates the first visible repository commit.

A commit date is not automatically the date the work was composed. A document's internal date is not independently authenticated merely because it is printed on the page.

### Step 6 — Check mirrors and duplicate copies

Where the catalogue reports two or three repository locations, locate each copy. Calculate SHA-256 for each actual downloaded file. Classify the relationship:

- byte-identical mirror;
- same title but different bytes;
- revised edition;
- excerpt or partial copy;
- combined volume;
- duplicate catalogue entry;
- unresolved.

Do not count mirrors as independent corroboration. A mirror is valuable for availability and comparison, not proof that a second independent source confirms the contents.

### Step 7 — Locate and verify any OpenTimestamps receipt

Search the relevant repository and preservation archive for a matching `.ots` receipt. Confirm that the receipt commits to the exact SHA-256 digest calculated in Step 3. A receipt for another version or another PDF with a similar filename does not verify the downloaded file.

Record:
- receipt filename;
- receipt source URL;
- receipt byte size;
- calendar submission status;
- whether the proof has been upgraded;
- whether the proof verifies locally;
- Bitcoin transaction/block information if established;
- verification date and tool/version used.

A pending calendar response is not a confirmed Bitcoin proof.

### Step 8 — Record the result without overstating it

The final status for an individual item should be one of:

1. Catalogue entry only.
2. Catalogue-reported PDF-index match.
3. Exact file located; SHA-256 not yet computed.
4. SHA-256 computed; no comparison digest available.
5. SHA-256 matches a recorded digest.
6. SHA-256 mismatch under investigation.
7. OpenTimestamps receipt located; pending.
8. OpenTimestamps proof verified; Bitcoin inclusion not yet established.
9. Bitcoin-anchored proof independently verified for the exact digest.
10. Source unavailable or exact match unresolved.

Only status 9 permits the description “Bitcoin-anchored proof independently verified for this exact file digest”. Even status 9 does not prove the truth of the file's contents or the identity of its author.

---

## 4. REQUIRED PER-WORK VERIFICATION RECORD

For every SP item, the completed record should contain:

- Catalogue ID:
- Catalogue title:
- Exact title printed in PDF:
- Original filename:
- Public source URL:
- Repository:
- Repository path:
- Branch or pinned commit:
- Git blob ID:
- First-seen commit SHA:
- First-seen commit date:
- Retrieval date/time (UTC):
- Downloaded file size in bytes:
- SHA-256 calculated from downloaded bytes:
- Existing sidecar/manifest digest:
- Digest comparison result:
- Mirror URLs:
- Mirror digest comparison:
- Edition/version relationship:
- Internal date printed in document:
- Earliest independently corroborated creation evidence:
- First publication evidence:
- OpenTimestamps receipt filename:
- OpenTimestamps receipt URL:
- Receipt digest correspondence:
- Calendar submission result:
- Proof-upgrade result:
- Bitcoin transaction/block reference:
- Independent verification method and software version:
- Privacy review:
- Copyright/attribution statement:
- Unresolved discrepancies:
- Examiner name or pseudonymous identifier:
- Examination date:
- Final evidence classification:
- Notes and source links:

---

## 5. CROSS-REFERENCE TO THE PRESERVATION PROJECT'S ACTUAL STATUS

The separate [OS-Barran-Dodger-Bitcoin-Archive-2026 README](https://github.com/wezzo72/OS-Barran-Dodger-Bitcoin-Archive-2026/blob/main/README.md) reports, as at 6 December 2026, 18 public repositories inventoried by Git tree metadata, 49,825 blob entries, approximately 35.59 GB of listed material, 15 exact-file SHA-256 fingerprints and zero OpenTimestamps receipts verified against Bitcoin at that date. It reports content-hash coverage of approximately 0.03%.

The same README says that the workflow expansion committed on 20 December had not yet produced a successful Actions execution. It expressly warns that deployment of code alone does not create new SHA-256 fingerprints, receipts, Bitcoin confirmations or generated PDF reports.

The [main archive DATASET_CHANGELOG](https://github.com/wezzo72/Barrandodger/blob/main/DATASET_CHANGELOG.md), with inventory date 4 October 2026, reports 3,215 unique complete PDFs, 3,667 unique PDF blobs including stubs, 10,001 PDF instances including mirrors, 21,197 archive-path file instances and 8,819 unique archive-path blobs. It also states that recorded hashes were not rechecked against file bytes in that pass.

These are dated project inventory statements. They are not results of a new full-corpus byte-level verification undertaken by this Stage 1 schedule.

---

## 6. RELATIONSHIP TO THE EARLIER DIGITAL LEGACY REGISTER

This Stage 1 schedule supplements, and does not replace, the [Digital Legacy, Gospels, Church, Ministry and Cryptographic Preservation Register](https://github.com/wezzo72/Barrandodger/blob/main/FORENSIC-REGISTERS/BARRAN-DODGER-DIGITAL-LEGACY-AND-CRYPTOGRAPHIC-PRESERVATION-REGISTER-2026-12-22.md).

The earlier register establishes the wider context and identifies the Church, ministry, publishing and Bitcoin preservation repositories. This Stage 1 schedule narrows the work to the 32 SP catalogue records and gives each one an explicit verification status and next action.

---

## 7. STAGE 1 CONCLUSION

The 8 December catalogue provides a substantial and specific discovery map for the spiritual and prophetic corpus. It contains named titles, filenames or web locators, direct public source links, Git blob identifiers and byte sizes for entries classified as matched to the unique PDF index. It also expressly preserves unmatched entries and web sections that are not separate PDF publications.

That is a useful foundation for independent examination. It is not yet the same thing as independently recomputing every PDF digest, verifying every version history, or proving a Bitcoin timestamp for every work.

The proper next step is to take each matched item in order, download the exact source file, calculate its SHA-256, compare all available mirrors, inspect its Git history, and map any exact OpenTimestamps receipt to that exact digest. Any mismatch, missing file, pending receipt or incomplete history must remain visible in the public record.

**PRESERVATION FIRST. EXAMINATION SECOND. CONCLUSION LAST.**

**TIME IS THE WITNESS. TRUTH IS THE JUDGE.**
