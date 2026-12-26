# Verified Publication Binary Comparison — 26 December 2026

This register records actual SHA-256 calculations performed on binary files fetched from GitHub's `main` branch in base64 form and decoded byte-for-byte. SHA-256 was calculated over the complete decoded file bytes, not inferred from Git blob identifiers.

The comparison is against the SHA-256 values printed by the current Grok Bookstore page where available.

## Results

| Live Grok Bookstore work | Current Bookstore statement | Existing repository candidate | Candidate bytes | Calculated candidate SHA-256 | Result |
|---|---|---|---:|---|---|
| The Great Reversal: A Message to Barran Dodger’s Enemies — You Lost | 125 pages; designed PDF SHA-256 `c20413be5236bdaced31f60b62ea38e59aea33b15ba6ea125931ac80c0d41804`; live PDF link is `/books/the-great-reversal-designed.pdf` | `publish-offload/books/the-great-reversal-you-lost.pdf` on GitHub main | 4,267,404 | `d16406e983486204353eb5fec93b7a67128c297ce5a72a22212c2ad5b1d13335` | **Mismatch. Do not substitute.** |
| The Human Being Behind the Evidence | Current Bookstore says the file’s own stamp is SHA-256 `dfa5ad8fb83de578d3ec16e71ca7537200aaf76fbaec6d3f76884072b0c3d359`; live PDF link is the GitHub raw file | `publish-offload/books/the-human-being-behind-the-evidence.pdf` on GitHub main | 1,227,104 | `ce46b7af72591f859f84b1012adfa4a0b172986dd0b4a51a5ed785a74c2feee4` | **Mismatch. Do not certify as the current Bookstore binary.** |
| Lost Within My Own Democracy | Current Bookstore links a PDF and EPUB but does not print a SHA-256 in the inspected opening | `publish-offload/books/lost-within-my-own-democracy.pdf` on GitHub main | 1,240,728 | `4279ae246386aec217d80a8c3a1088cb1988d24ceff4c12ca37e4e31678ad1ec` | Candidate identified; no source hash available in the inspected passage, so identity remains **unverified**. |

## Method

- Files were retrieved from the exact candidate paths on GitHub `main` using the GitHub file endpoint's base64 representation.
- Base64 whitespace was removed and the full byte stream decoded.
- SHA-256 was computed locally over the decoded bytes.
- GitHub blob SHAs are recorded separately by the GitHub API and are not treated as SHA-256 checksums.
- The Grok source's own Bookstore description and links remain the authority for the live edition.

## Consequences for reconstruction

1. The Great Reversal candidate in `publish-offload/books/` is not the binary whose SHA-256 is printed by the current Grok Bookstore. It must not be copied into the reconstructed current Bookstore entry as though it were the same file.
2. The Human Being Behind the Evidence candidate at the current main-branch path does not match the SHA-256 printed by the live Bookstore. The path name alone is insufficient.
3. Lost Within My Own Democracy remains a candidate only. It requires a trusted source checksum, exact byte comparison against the live linked PDF, or another authoritative identity check.
4. These findings demonstrate why the reconstruction must not silently substitute same-title files. The correct current Grok binary should be recovered from the live source or an independently verified mirror, then compared byte-for-byte before it is placed in the reconstruction.

## Reproducibility identifiers

| Candidate path | GitHub blob SHA (not a content SHA-256) |
|---|---|
| `publish-offload/books/the-great-reversal-you-lost.pdf` | `bf107f42f269d5a2d3ec67770f81bf3896d48214` |
| `publish-offload/books/lost-within-my-own-democracy.pdf` | `fe552d81712b41643e4fa14976af4446cfd5eb43` |
| `publish-offload/books/the-human-being-behind-the-evidence.pdf` | `93f16f28b8174ccb3ed147095899c0dead6a75cf` |

## Change log

- 26 December 2026: Calculated full-file SHA-256 values for three existing PDF candidates and compared them with values and link descriptions in the current Grok Bookstore. Two candidates mismatch the live Bookstore's printed SHA-256 values; the third remains unverified.


## Additional exact binary matches confirmed — 26 December 2026

A further byte-for-byte SHA-256 pass was performed on five root-level PDF files in GitHub main. Each was retrieved as base64, decoded to the full binary byte stream and hashed. All five calculated SHA-256 values exactly match the values printed by the current Grok Bookstore.

| Current Grok Bookstore publication | Existing GitHub main candidate path | Bytes | Bookstore SHA-256 | Calculated SHA-256 | Result |
|---|---|---:|---|---|---|
| The Witness Remains Act Now | ` THE WITNESS REMAINS ACT NOW.pdf` | 94,418 | `bc853a926568652b8b915ab30adcb8a040a828c977fa1a61b42a57405c1852ed` | `bc853a926568652b8b915ab30adcb8a040a828c977fa1a61b42a57405c1852ed` | **Exact SHA-256 match** |
| The Witness Remains — Independent Analytical Report | ` THE WITNESS REMAINS — THE GREAT RECKONING - Independent Analytical Report.pdf` | 566,002 | `692fb289e747bc3ef3b2eb8b61cd6fe5f7f6f35de9f3278f030b47a24ac7b317` | `692fb289e747bc3ef3b2eb8b61cd6fe5f7f6f35de9f3278f030b47a24ac7b317` | **Exact SHA-256 match** |
| The Complete Master Statement of Significance | ` THE WITNESS REMAINS — THE GREAT RECKONING - THE COMPLETE MASTER STATEMENT OF SIGNIFICANCE of BARRAN RESONANCE DODGER INTERNATIONAL PUBLISHING HOUSE.pdf` | 760,958 | `e3b616b278c00fbc77396eb78546d1910405aa75a77153f45155e8ecfe1d07e3` | `e3b616b278c00fbc77396eb78546d1910405aa75a77153f45155e8ecfe1d07e3` | **Exact SHA-256 match** |
| Global Significance, Reach and International Impact Report | ` THE WITNESS REMAINS — THE GREAT RECKONING GLOBAL SIGNIFICANCE, REACH & INTERNATIONAL IMPACT REPORT.pdf` | 161,885 | `36a4294d54f158c78cd67cb7609076ad77ed5f705e5960457b24e6b4dee43ae7` | `36a4294d54f158c78cd67cb7609076ad77ed5f705e5960457b24e6b4dee43ae7` | **Exact SHA-256 match** |
| The Barran Resonance Dossier | ` THE BARRAN RESONANCE DOSSIER FORMAL DECLARATION OF INSTITUTIONAL MISTREATMENT, ADMINISTRATIVE RETALIATION, HUMAN-RIGHTS VIOLATIONS AND THE FAILURE OF PUBLIC ACCOUNTABILITY.pdf` | 1,136,850 | `9851a477aecd7b1313634b2d08c38f7bfdab53d59b039537579bb8ec8a12937e` | `9851a477aecd7b1313634b2d08c38f7bfdab53d59b039537579bb8ec8a12937e` | **Exact SHA-256 match** |

### Resulting reuse decision

These five files are now verified byte-identical to the binaries identified by the current Bookstore's printed SHA-256 values. They are safe candidates for reuse in the reconstruction, subject to preserving their original filenames, catalogue metadata and link destinations. This does not yet mean they have been copied into the reconstruction directory.

### Like a King, I’ll Rise

The current Bookstore also prints a SHA-256 for Like a King, I’ll Rise and identifies the PDF as being on the current GitHub branch. The repository tree lists a root candidate named “LIKE A KING, I’LL RISE.pdf” (263,755 bytes), but the GitHub file-content endpoint returned a 404 for that Unicode filename in this pass. Its binary checksum therefore remains unverified here; do not treat the failed retrieval as proof the file is absent.

## Updated verified asset totals

- Exact SHA-256 matches: 5 additional publication PDFs.
- Known SHA-256 mismatches: 2 candidates (Great Reversal and Human Being Behind the Evidence).
- Candidate with no source checksum in inspected Bookstore passage: 1 (Lost Within My Own Democracy).
- Additional Like a King candidate: present in the repository tree, but not retrievable through the path endpoint in this pass.
- No publication binaries have yet been copied into the reconstruction directory.


## Five verified publication binaries copied into reconstruction

After the SHA-256 matches were established, the five exact GitHub-main binaries were copied as binary Git blobs into the isolated reconstruction branch. The source file bytes were fetched in base64, inserted as Git blobs without text conversion, and added in a single reconstruction-branch commit.

| Publication | Reconstruction path | Git blob SHA |
|---|---|---|
| The Witness Remains Act Now | `gods-witness-remains/assets/publications/THE WITNESS REMAINS ACT NOW.pdf` | `fe33e1e28c82f87119ac68227135636dea3c45e9` |
| Independent Analytical Report | `gods-witness-remains/assets/publications/THE WITNESS REMAINS — THE GREAT RECKONING - Independent Analytical Report.pdf` | `73fb82907195ad7fb01fb1bf4c06c7210eb61b27` |
| Complete Master Statement of Significance | `gods-witness-remains/assets/publications/THE WITNESS REMAINS — THE GREAT RECKONING - THE COMPLETE MASTER STATEMENT OF SIGNIFICANCE of BARRAN RESONANCE DODGER INTERNATIONAL PUBLISHING HOUSE.pdf` | `52c6bd303482916c7cb21a307995e9c7ff7328fa` |
| Global Significance, Reach and International Impact Report | `gods-witness-remains/assets/publications/THE WITNESS REMAINS — THE GREAT RECKONING GLOBAL SIGNIFICANCE, REACH & INTERNATIONAL IMPACT REPORT.pdf` | `d022d3b04297ff0813050da1efb601f264c9585e` |
| The Barran Resonance Dossier | `gods-witness-remains/assets/publications/THE BARRAN RESONANCE DOSSIER FORMAL DECLARATION OF INSTITUTIONAL MISTREATMENT, ADMINISTRATIVE RETALIATION, HUMAN-RIGHTS VIOLATIONS AND THE FAILURE OF PUBLIC ACCOUNTABILITY.pdf` | `9ea75b805fac23de2f43ef49caefa6ac72a44779` |

The Git blob SHA for each reconstruction copy is identical to the Git blob SHA of its source file on main. Combined with the SHA-256 equality recorded above, this confirms the files were copied byte-for-byte. The original main-branch files were not modified. The copies are not yet linked from a reconstructed Bookstore page because that page's exact original anchor structure and route parity remain to be completed.


## Additional verified recovery — Like a King, I’ll Rise

- Source: `LIKE A KING, I’LL RISE.pdf` on GitHub main.
- Source Git blob: `cfc6a431fdbe163b5543f3bcd2d68611e0a39a28`.
- Size: 263,755 bytes.
- Independently calculated full-file SHA-256: `28ef7d2abcfd189d35aad6630769ffa9b56b9e4dbbebc3d0f5113f40b4aa0746`.
- Current Grok Bookstore checksum: exact match.
- Reconstruction path: `gods-witness-remains/assets/publications/LIKE A KING, I’LL RISE.pdf`.
- Copied blob SHA matches source blob SHA.
- A second similarly named PDF remains a separate edition and was not substituted.
