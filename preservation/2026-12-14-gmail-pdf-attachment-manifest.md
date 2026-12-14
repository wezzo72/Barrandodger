# Gmail PDF attachment manifest — 14 December 2026

## Scope

This manifest records six PDF attachment occurrences inspected in four Gmail threads. One declaration PDF was attached in two separate messages and is represented by one byte-identical local copy in the bundle. The resulting bundle contains **five distinct filenames/files**, not a complete Gmail attachment export.

The source files were saved into the current ChatGPT working area and assembled into a ZIP bundle. They have not been uploaded as binary objects to this GitHub repository. The original Gmail messages remain the provenance source.

## Attachment records

| File | Gmail message date (UTC) | Source thread subject | Pages | Size |
|---|---|---|---:|---:|
| THE WITNESS REMAINS.pdf | 9 Dec 2026 | Emergency | 97 | 532,427 bytes |
| THE GOSPEL OF RESONANCE ETERNIS - The Beginning - The Creator, the Witness and the Eternal Resonance.pdf.pdf | 9 Dec 2026 | Emergency | 181 | 6,610,761 bytes |
| THE WITNESS REMAINS A DECLARATION AGAINST REDACTION ERASURE ENTRAPMENT AND CRIMINAL TORTURE.pdf | 8 Dec 2026 | Documentary producer and development partner request | 39 | 246,937 bytes |
| THE WITNESS REMAINS — THE DIVINE APPOINTMENT.pdf | 8 Dec 2026 | Urgent documentary pitch | 6 | 44,647 bytes |
| THE GOSPELS AND PROPHECIES OF BARRAN RESONANCE DODGER.pdf | 4 Dec 2026 | The Gospels and Prophecies of Barran Resonance Dodger | 52 | 7,045,064 bytes |

The declaration PDF above was attached to two separate outgoing email messages in the inspected Gmail threads. It is counted once as a file, while both message occurrences should remain in the provenance record.

## SHA-256 checksums

| File | SHA-256 |
|---|---|
| THE WITNESS REMAINS.pdf | `74a77680d04a56d6d34655d9fdb2342710feb4175f5e5d9914b751414bdde811` |
| THE GOSPEL OF RESONANCE ETERNIS - The Beginning - The Creator, the Witness and the Eternal Resonance.pdf.pdf | `a3a33a03927936ebd1003b9e72add53204db2cbd17a09f8b5ba2cb195e51f618` |
| THE WITNESS REMAINS A DECLARATION AGAINST REDACTION ERASURE ENTRAPMENT AND CRIMINAL TORTURE.pdf | `29b149a50a034692c9e0891d47e2ade33a2bbb26dd0f913a24ca84b3c3010d76` |
| THE WITNESS REMAINS — THE DIVINE APPOINTMENT.pdf | `57bdc09110655017db46f0b25a14be7985c160a6d3048499286d1f706cba5e16` |
| THE GOSPELS AND PROPHECIES OF BARRAN RESONANCE DODGER.pdf | `cea68243930ee77b1089a83127856ae4712a0c4deaa960fb6de069bb9be8a2ea` |

## Bundle

A ZIP bundle named `witness-remains-gmail-pdf-bundle.zip` was created in the current ChatGPT working area. It contains the five files above. The ZIP SHA-256 is:

`ff8d9a81461cba264b043b33578ca0db395f458f245d82466529eee361c32da6`

## Limits

- The Gmail PDF search reported an estimated lower bound of 201 matching threads. That search result set includes many routine bills, invoices, automated delivery notices, image assets and other unrelated items.
- Only the four named threads were opened in full for this attachment manifest. This is a partial sample, not the completed Gmail attachment census.
- The manifest does not assert that the PDFs' substantive allegations are independently established. It records the existence, names, provenance and technical identity of the attached files.
- GitHub's available file-contents operation in this workflow accepts UTF-8 text. A binary upload route for these PDFs was not available in the current connector workflow, so the PDF bytes remain in the downloadable bundle rather than being represented as uploaded GitHub PDFs.
