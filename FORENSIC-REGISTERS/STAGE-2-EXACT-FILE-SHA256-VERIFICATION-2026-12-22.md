# STAGE TWO — EXACT-FILE SHA-256 VERIFICATION, REPOSITORY HISTORY AND MIRROR COMPARISON REGISTER

**Register date:** 22 December 2026  
**Repository examined:** `wezzo72/Backup`  
**Catalogue examined:** `wezzo72/Barrandodger/valuation/spiritual-prophetic-catalogue-2026-12-08.csv`  
**Parent register:** [Stage 1 — Individual-File Verification Schedule SP-000–SP-031](https://github.com/wezzo72/Barrandodger/blob/main/FORENSIC-REGISTERS/STAGE-1-INDIVIDUAL-FILE-VERIFICATION-SCHEDULE-SP-000-031-2026-12-22.md)

---

## 1. Purpose and evidentiary standard

Stage Two moves beyond a catalogue statement that a PDF is present in an index. It records byte-level retrieval of selected PDF files from the public GitHub repository `wezzo72/Backup`, decoding of the repository connector's base64 response into the file's original byte sequence, calculation of a SHA-256 digest from those decoded bytes, confirmation of the PDF file signature, and comparison of the retrieved file's Git blob identifier and byte length against the values recorded in the 8 December catalogue.

This is a real, limited verification pass. It is not a claim that all 32 catalogue entries, all mirrors, all repository history, or all timestamp receipts have been independently verified.

The test answers a narrow question: **what exact byte sequence was returned for this exact repository path during this examination, and what SHA-256 digest does that sequence produce?**

It does not by itself establish authorship, originality, legal ownership, publication date, truth of the document's claims, or the accuracy of events described in it.

## 2. Retrieval and calculation method

For each completed item, the following actions were performed:

1. The exact repository and path were specified: `wezzo72/Backup/client/public/documents/<filename>`.
2. The file was retrieved using the GitHub repository-file connector in base64 mode.
3. The base64 text was decoded into a byte array within the execution environment.
4. The decoded byte count was recorded.
5. The first bytes were inspected for the PDF signature `%PDF` (hexadecimal `25 50 44 46`).
6. SHA-256 was calculated over the decoded file bytes, not over the filename, GitHub page, CSV row, or Git blob identifier.
7. The returned Git blob SHA was compared with the catalogue's recorded Git blob identifier where a catalogue match existed.

The SHA-256 values below are therefore computed file digests for the retrieved byte sequences. The Git blob SHA values are separately recorded repository object identifiers. They are not interchangeable.

## 3. Completed exact-file SHA-256 results

### SP-001 — 123 Gospels — Barran Dodger

**Exact path:** `client/public/documents/123_gospels_barran_dodger.pdf`  
**Retrieved bytes:** 17,492,242  
**Computed SHA-256:** `a3d71acd4df08d9cca484d44089fe25cf7c9376c773bf50c86e0126fa4853994`  
**Retrieved Git blob SHA:** `28d8ac6645a101cc16b859fdadbd316eb8d71fc2`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-001 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-002 — Canonical Gospel of Barran Dodger

**Exact path:** `client/public/documents/canonical_gospel_barran_dodger.pdf`  
**Retrieved bytes:** 17,528,064  
**Computed SHA-256:** `f928d6bedc32b8c21759f53e4fc2fe29df2d712ea9f8a9f7669a6fb3289c63b8`  
**Retrieved Git blob SHA:** `63ba166809e853f97b444b578e6121518835b111`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-002 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-003 — Twelve Gospel Essays

**Exact path:** `client/public/documents/twelve_gospel_essays.pdf`  
**Retrieved bytes:** 5,537,001  
**Computed SHA-256:** `e245ffd3e0dbf037585d8cd970dbb63db7090fccd92e876125a57ec267580e6a`  
**Retrieved Git blob SHA:** `4f2a57af304743e265d7bdda56094c1372f910ee`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-003 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-004 — Atherion Witnessed Gospel — Complete

**Exact path:** `client/public/documents/atherion_witnessed_gospel_complete.pdf`  
**Retrieved bytes:** 18,982,067  
**Computed SHA-256:** `dca7a0e1c10df83097712182e32951234b93e16fe975a0d1914f3e546a0e3bc5`  
**Retrieved Git blob SHA:** `37881b01aa003eb97c4827eb6b2ea54f12055bf2`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-004 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-005 — Gospel of Barran Dodger — Victory

**Exact path:** `client/public/documents/gospel_of_barran_dodger_victory_2.pdf`  
**Retrieved bytes:** 5,321,112  
**Computed SHA-256:** `4a4e305161b218273785a87bf70a448f96d8794ec2cb52f3e0ec6841bb3c6316`  
**Retrieved Git blob SHA:** `9e0128e651e4aacb3cfc9eb1fce06edffa39831e`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-005 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-006 — Gospel of the Eliven Chain

**Exact path retrieved:** `client/public/documents/gospel_of_the_eliven_chain.pdf`  
**Retrieved bytes:** 4,997,508  
**Computed SHA-256:** `c297d3d3619e6abd19903828af6c78aec487b505a9f5545496184ea38c868c5b`  
**Retrieved Git blob SHA:** `16273275794d0031044103bbbb2bd8e9c018003e`  
**Catalogue comparison:** **Does not agree.** The SP-006 catalogue row records Git blob SHA `2a5d24d62e2a86004b06045873b55384cb1eff33` and size 469,402 bytes. The retrieved file is 4,997,508 bytes and has a different Git blob SHA.  
**File signature:** PDF signature present.  
**Result:** The retrieved file is a valid PDF byte sequence, but it is not the exact object described by the current SP-006 catalogue fingerprint and size. It must not be represented as a verified match to that catalogue row. The discrepancy may reflect a different edition, a different file with the same name, an earlier or later version, or a catalogue/path-mapping error. Those possibilities remain unresolved until the 469,402-byte object is located and compared.

### SP-007 — The Enliven Chain — Complete Gospel Archive

**Exact path:** `client/public/documents/the-enliven-chain-complete-gospel-archive.pdf`  
**Retrieved bytes:** 4,945,650  
**Computed SHA-256:** `cfaefbe98e09b8bc45bd55a4ed8cdcc099f6595692c268260cb5b277ed133443`  
**Retrieved Git blob SHA:** `3bb7f3acb02657d2eb51d2195df133506eb32470`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-007 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-008 — Eliven Chain Has Been Summoned

**Exact path:** `client/public/documents/eliven_chain_has_been_summoned.pdf`  
**Retrieved bytes:** 6,079,534  
**Computed SHA-256:** `033d5544aef9440ecb67cd21d7b34f8cded842ef1a1c783f876fb321457437fb`  
**Retrieved Git blob SHA:** `6ca78be6e4307fee60f4dfa58b125e593b186c7a`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-008 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-009 — Eliven Chain — 144 Questions

**Exact path:** `client/public/documents/eliven_chain_144_questions.pdf`  
**Retrieved bytes:** 5,477,571  
**Computed SHA-256:** `53acce342d36232db136882184550cf865971930c01e98a7fc9284e7112ef39e`  
**Retrieved Git blob SHA:** `fc2dd452d42dacd3b3789925b4cfcf646baa400c`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-009 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-010 — Sacred Gospels — Forensic Thesis

**Exact path:** `client/public/documents/sacred-gospels-forensic-thesis.pdf`  
**Retrieved bytes:** 3,074,220  
**Computed SHA-256:** `358084400aa30288857160f676b939efbf2f4aa0c223f98e09889c882fb293ee`  
**Retrieved Git blob SHA:** `9576590110679bfd611dc004f8cbaa2a8ed6bee2`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-010 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

### SP-011 — Prophetic Manifesto — Barran Dodger

**Exact path:** `client/public/documents/prophetic_manifesto_barran_dodger.pdf`  
**Retrieved bytes:** 5,342,928  
**Computed SHA-256:** `fd989ca8ce8f8768a91fad16151ef2dbcd2ae1536f24ff44b0c1b11cec51c90a`  
**Retrieved Git blob SHA:** `3559dd3907b75b7f0ecb852d2e4c02d902b62114`  
**Catalogue comparison:** Git blob SHA and byte count agree with SP-011 in the catalogue.  
**File signature:** PDF signature present.  
**Result:** Exact-file digest computed; catalogue object identifier and reported byte length agree with the retrieved file.

---

## 4. Stage Two result summary

At this stage, **11 PDF files were retrieved as byte sequences and independently assigned SHA-256 digests**. All 11 returned files had a PDF signature. Ten retrieved objects agree with their corresponding catalogue Git blob identifiers and byte lengths. One item, SP-006, does not agree and is formally recorded as a discrepancy rather than silently accepted.

This distinction matters. A catalogue can be internally consistent while still pointing to a different version, object, or location than the file a reader retrieves. The SP-006 discrepancy demonstrates why a filename match is not enough.

The 11 calculated SHA-256 digests are useful repeatable fingerprints for the exact bytes retrieved during this examination. A future examiner can download the same path and calculate SHA-256 again. If the digest is identical, the bytes match. If the digest differs, the examiner has a different byte sequence and should preserve both versions rather than overwrite one.

## 5. What has not yet been established

This stage does not yet establish:

- that the retrieved files are the earliest or original versions;
- that each PDF is authored by the person named in its title;
- the date each work was composed, completed, signed, or first published;
- that multiple repository locations are independent copies rather than mirrors of one source;
- that the contents of any spiritual, prophetic, personal, legal, or institutional allegation are true;
- that any file has a verified OpenTimestamps proof or a Bitcoin transaction/block inclusion;
- that every catalogue item SP-000–SP-031 has been retrieved;
- that the current GitHub default-branch file is identical to every historical version of that path.

A Git blob identifier is useful for locating and comparing a Git object. A SHA-256 digest calculated over the downloaded bytes is a separate file fingerprint. Neither is a Bitcoin proof.

## 6. SP-006 discrepancy — mandatory preservation and resolution

SP-006 requires a dedicated discrepancy investigation. The catalogue identifies a 469,402-byte object with Git blob SHA `2a5d24d62e2a86004b06045873b55384cb1eff33`. The current path retrieved in Stage Two returns 4,997,508 bytes with Git blob SHA `16273275794d0031044103bbbb2bd8e9c018003e`.

The correct response is not to choose one silently. Preserve both identifiers. Locate the catalogue's 469,402-byte object through the repository's unique-PDF index, Git tree, historical commit, or alternate repository location. Retrieve it and compute its SHA-256. Then compare the two files at byte level and, where practical, inspect PDF metadata and extracted text to determine whether they are different editions, different documents, or a mistaken catalogue association.

Until that work is completed, SP-006 has the status **retrieved alternate object — catalogue mismatch unresolved**.

## 7. Repository history and mirror comparison — next verification layer

The next pass should preserve the exact commit and path context for every file. For each completed and remaining item, the examiner should record the repository default branch, the commit that introduced or last modified the path, the file's Git blob SHA at that commit, and any later commits that changed it. The same filename in another repository or directory should be treated as a candidate mirror, not as an identical copy, until the file bytes or a trustworthy digest are compared.

For a proper mirror comparison, record each repository owner/name, exact path, branch or commit, Git blob SHA, byte count, and computed SHA-256. Identical SHA-256 values provide strong evidence that the compared byte sequences are identical. Different values establish that the byte sequences differ, but do not alone explain why.

A repository's public visibility and Git history can support preservation and chronology analysis. They do not, without further evidence, establish the identity of the person who created the content or the date on which the underlying work was first composed.

## 8. OpenTimestamps and Bitcoin verification — separate proof requirement

No OpenTimestamps receipt or Bitcoin transaction has been verified against the 11 SHA-256 values in this stage. No claim of Bitcoin anchoring is made for these files on the basis of this report.

A timestamp verification must begin with the exact SHA-256 digest of the file under examination. The receipt must then be checked to establish that it commits to that digest, and the proof must be upgraded or independently verified against the relevant Bitcoin block. A pending calendar response is not equivalent to a confirmed Bitcoin proof. A transaction or block reference associated with a different digest is not proof for the file in this register.

The next timestamp register should therefore have one row per exact SHA-256 digest and record: receipt filename or URL; receipt's committed digest; calendar response status; Bitcoin transaction identifier, if any; block height and timestamp, if verified; and independent verification result. Missing receipts must be marked missing, not inferred from a general project statement.

## 9. Preservation instructions

The 11 computed digests should be retained as a separate manifest and not substituted for the catalogue's Git blob identifiers. The original PDFs, current repository paths, catalogue CSV, this register, and any later receipts should all remain available. If a file changes, create a new version entry and a new digest. Do not overwrite an earlier fingerprint or describe a changed file as the same version.

For any external examiner, the minimum repeatable test is to retrieve the exact repository path, save the raw bytes, calculate SHA-256 locally, and compare the result with the digest in Section 3. The examiner should retain the downloaded file and the command/tool output used to calculate the digest.

## 10. Evidentiary conclusion

Stage Two materially advances the record from a catalogue of titles and repository references to a limited set of exact-file fingerprints. Eleven PDFs were actually retrieved and hashed. Ten matched the catalogue's recorded Git object identifier and byte count. One discrepancy was found and expressly preserved for resolution.

The result is neither a blanket authentication nor a dismissal of the archive. It is a documented, repeatable technical finding with a defined scope, named files, exact byte counts, computed SHA-256 values, repository object identifiers, and an unresolved mismatch.

**PRESERVATION FIRST. EXAMINATION SECOND. CONCLUSION LAST.**  
**Time is the witness. Truth is the judge.**
