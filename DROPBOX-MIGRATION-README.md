# Dropbox archive migration — controlled workflow

Destination: [wezzo72/Barrandodger](https://github.com/wezzo72/Barrandodger)

## Current phase: read-only inventory

The first workflow inventories metadata only. It does not download, move, delete, rename, modify, or publish Dropbox files. It records paths, sizes, formats, modification dates and Dropbox content hashes, then creates a CSV and summary. Because this repository is public, the inventory is encrypted before it is uploaded as a GitHub Actions artifact. The artifact is ciphertext, not a public file listing.

## One-time setup

1. In the Dropbox App Console, create an app with the minimum required **Files and folders — Read** permission and generate an access token.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
3. Add `DROPBOX_ACCESS_TOKEN` with the Dropbox token.
4. Add `INVENTORY_ENCRYPTION_PASSPHRASE` with a long, unique passphrase. Keep it somewhere safe; it is required to decrypt the inventory. Never commit either secret or paste either into chat.
5. Open **Actions → Dropbox Read-only Inventory → Run workflow**.
6. When it finishes, download the `dropbox-inventory-encrypted` artifact from the run. Decrypt it on your own computer with:
   `openssl enc -d -aes-256-cbc -pbkdf2 -in dropbox-inventory.tar.gz.enc -out dropbox-inventory.tar.gz -pass pass:'YOUR_PASSPHRASE'`
   Then extract the tar.gz archive.

If the Dropbox token expires, replace the secret with a fresh token. Do not place credentials in tracked files.

## Publication controls

The inventory is a prerequisite, not permission to bulk-publish blindly. Before content transfer, review third-party personal information, identity documents, account numbers, signatures, contact details, passwords, API keys, access tokens, private links, and records about other people that are not the user's own public-interest evidence. Also identify non-downloadable/cloud-native documents and files larger than GitHub's ordinary file limit.

Keep source originals in Dropbox. For every file selected for publication, preserve its original filename and record source path, byte size, Dropbox content hash, destination path, and publication status. Where redaction is needed, retain the untouched original privately and publish a clearly labelled redacted derivative.

## Why this is staged

The connected GitHub account last reported this repository at approximately 5.67 GB. That is already substantial. Do not attempt a full binary import until the inventory quantifies the additional data, identifies duplicate content hashes and flags large files. No remaining storage capacity is assumed.
