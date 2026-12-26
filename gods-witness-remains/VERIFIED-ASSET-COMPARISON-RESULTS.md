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
