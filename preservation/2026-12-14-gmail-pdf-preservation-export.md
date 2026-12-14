# Gmail PDF preservation export — 14 December 2026

## Actual files preserved

A local preservation bundle has been assembled from the PDF attachment files retrieved from the connected Gmail account. It contains **11 distinct PDF files**: six authored/intellectual PDFs (including two separate versions of *The Divine Appointment*) and five government/tribunal process or correspondence PDFs. The source PDFs are retained as PDF bytes, not regenerated from extracted text.

The bundle is available in this conversation as:
`/mnt/data/gmail-preservation-export-2026-12-14.zip`

ZIP SHA-256:
`c3409028dee00dfe714a8e1e1764940d6ecc1e7abe01018136985f8c36a24f14`

## Intellectual collection

| Filename | Pages | Bytes | SHA-256 |
|---|---:|---:|---|
| THE WITNESS REMAINS.pdf | 97 | 532,427 | `74a77680d04a56d6d34655d9fdb2342710feb4175f5e5d9914b751414bdde811` |
| THE GOSPEL OF RESONANCE ETERNIS — The Beginning...pdf.pdf | 181 | 6,610,761 | `a3a33a03927936ebd1003b9e72add53204db2cbd17a09f8b5ba2cb195e51f618` |
| THE GOSPELS AND PROPHECIES OF BARRAN RESONANCE DODGER.pdf | 52 | 7,045,064 | `cea68243930ee77b1089a83127856ae4712a0c4deaa960fb6de069bb9be8a2ea` |
| THE WITNESS REMAINS — Declaration Against Redaction...pdf | 39 | 246,937 | `29b149a50a034692c9e0891d47e2ade33a2bbb26dd0f913a24ca84b3c3010d76` |
| THE WITNESS REMAINS — THE DIVINE APPOINTMENT.pdf (version A) | 6 | 44,647 | `57bdc09110655017db46f0b25a14be7985c160a6d3048499286d1f706cba5e16` |
| THE WITNESS REMAINS — THE DIVINE APPOINTMENT.pdf (version B) | 6 | 69,591 | `2126952e938fcd6683e08a289f131674bcab8d97356dc5a86d05ed236382f3b7` |

The two Divine Appointment files have different hashes and are retained separately. The declaration PDF appeared more than once in Gmail; identical bytes are counted once in this collection.

## Government / tribunal collection

| Filename | Pages | Bytes | SHA-256 |
|---|---:|---:|---|
| 34lg81c2sk9sij9yf-2024.7082 - Email from R's rep 18092024.pdf | 3 | 507,542 | `3b0682cf7683ed373185e89e4d010d862080dfed06f1ff5d9a38fa8a08666d26` |
| 34lg91c2z7gwij9yf-MCLEAN Richard_20240808_Internal Review Decision (Respondent Copy).pdf | 8 | 192,548 | `bd310a6943ec96f171ca70a61d69c6055928dff498c040e222513aaac8f3c770` |
| 34lgl1bxhl9sij9yf-2024_7082-20240920-dj915a.pdf | 5 | 337,391 | `e7d75679d685da545e49e5f2c58865751579c236c0a2dbdc44f8af1b7383c385` |
| 34lhl1c32mxcij9yf-Application-for-Extension-of-Time-for-Making-an-Application-for-Review-of-Decision.pdf | 3 | 116,166 | `f8d81d7d7c6475d3a954f7bba800f7f2262196eaddc94f77f19c3e0a60540d40` |
| Letter to Barran Dodger - 24 August 2024.pdf | 2 | 60,708 | `9bdb01199e4116e851b38707a967009b2d23549e0453e44762226f8a24b98399` |

Content inspection indicates that this group includes an AAT-related email, an NDIA internal-review decision, AAT correspondence and an extension-of-time application, and a letter bearing LECC letterhead. Classification is provisional. The manifest does not certify authenticity or legal effect.

## Deduplication and scope

- 11 distinct PDFs are included in the clean export.
- Duplicate copies of identical declaration/Gospel PDFs were collapsed.
- The two *Divine Appointment* versions were retained because their SHA-256 hashes differ.
- The ZIP includes `SHA256-MANIFEST.csv` and `README-PRESERVATION.txt`.
- This is a verified subset of Gmail attachments, not the complete Gmail export. The PDF search still estimates 201+ matching threads, many of which contain routine bills, invoices, delivery notices, image attachments or unrelated material.
- The source PDFs have not been edited, redacted, or deleted from Gmail.

## GitHub transfer status

This manifest is committed to the public repository as an index. The binary PDF files themselves are **not** committed to GitHub in this step. The GitHub connector exposes Git blob/tree/commit operations, but this session does not provide a direct filesystem-to-GitHub binary handoff; no binary upload is claimed. The downloadable ZIP is the actual preserved file bundle available from this conversation.
