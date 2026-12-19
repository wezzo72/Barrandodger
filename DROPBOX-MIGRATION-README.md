# Dropbox archive migration — controlled workflow

Destination: [wezzo72/Barrandodger](https://github.com/wezzo72/Barrandodger)

## Current phase: read-only inventory

The first workflow deliberately inventories metadata only. It does not download, move, delete, rename, modify, or publish Dropbox files. It produces a CSV of paths, sizes, formats, modification dates and Dropbox content hashes, plus a summary and duplicate-hash groups. The output is retained as a GitHub Actions artifact for 30 days; it is not committed to the public website.

## One-time setup

1. In Dropbox, create an app in the Dropbox App Console with the minimum required **Files and folders — Read** permission. Generate an access token for that app.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**.
3. Name the secret exactly `DROPBOX_ACCESS_TOKEN` and paste the token into the secret value. Never paste the token into an issue, commit, website, or chat.
4. Open **Actions → Dropbox Read-only Inventory → Run workflow**.
5. When it finishes, open the run and download the `dropbox-inventory` artifact.

If Dropbox's token expires, generate a fresh token and replace the secret. Do not place credentials in any tracked file.

## Publication controls

The inventory is a prerequisite, not permission to bulk-publish blindly. Before any content transfer, review:
- third-party personal information, identity documents, account numbers, signatures and contact details;
- passwords, API keys, access tokens and private links;
- records about other people that are not the user's own public-interest evidence;
- files that are not downloadable, cloud-native documents, or larger than GitHub's ordinary file limit;
- the existing repository's size and the destination's available capacity.

Keep source originals in Dropbox. For each file selected for publication, preserve its original filename and record source path, byte size, Dropbox content hash, destination path, and publication status. Where redaction is needed, retain the untouched original privately and publish a clearly labelled redacted derivative.

## Why this is staged

The repository was previously reported by the connected GitHub account as approximately 5.67 GB. That is already a substantial repository, so a full binary import must not be attempted until the inventory quantifies the additional data and identifies large files and duplicates. No storage capacity is assumed.
