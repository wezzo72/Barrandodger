# Dropbox PDF import inventory

This register was generated from a complete recursive listing of the Dropbox folder `/Pdf` on 24 December 2026.

- PDF files inventoried: **1,497**
- Total reported PDF size: **2,430,313,089 bytes** (approximately **2.43 GB**)
- Other non-PDF files in the scanned folder tree: 331
- Inventory fields: original filename, exact Dropbox source path, file size in bytes, and Dropbox modification timestamp.
- Original Dropbox files were not moved, renamed, deleted, or modified.

## Transfer status

**Inventory committed; PDF payloads not yet copied.** The connected Dropbox and GitHub tools available in this session can enumerate Dropbox files and create GitHub text files, but do not provide a direct binary-file transfer operation from Dropbox into GitHub. This register must not be mistaken for the PDFs themselves.

## GitHub constraints observed

The destination repository is public and its reported existing size is approximately 5.79 GB. The scanned Dropbox PDFs add approximately 2.43 GB before Git history overhead. Two PDFs are approximately 140 MB each, exceeding GitHub's 100 MB per-file limit for ordinary Git objects. A transfer of the full collection therefore requires a separate binary-storage route (for example, Git LFS or another object-storage archive), capacity/quota checks, and a deliberate decision about public access.

## Integrity and preservation

The CSV is an inventory, not a cryptographic verification report. It does not claim that PDF contents have been downloaded, hashed, compared, or independently reviewed. Duplicate-looking filenames and byte sizes should be checked using file hashes before deduplication. Preserve the original Dropbox copies until the destination archive is verified.
