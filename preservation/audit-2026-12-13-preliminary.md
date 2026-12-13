# Preliminary Digital Preservation Inventory Audit
## THE WITNESS REMAINS — 13 December 2026

**Scope:** Read-only inspection of the public `wezzo72/Barrandodger` default-branch Git tree and GitHub Actions run metadata. This is a preliminary inventory, not a cryptographic verification report or legal finding.

**Inspected base commit:** `983e43f40cf629e1e3cf29b11dcd44499114c397`

## Repository inventory

- Recursive Git tree entries: **7,804**
- Paths ending in `.pdf`: **4,281**
- Paths ending in `.ots`: **139**
- `.ots` paths with a PDF at the exact same path after removing the `.ots` suffix: **73**
- `.ots` paths without an exact same-path PDF counterpart: **66**
- Paths whose names contain `sha256` (case-insensitive): **28**

These are path counts, not unique publication counts. The exact-path comparison does not prove that a receipt matches the intended PDF bytes. Some unmatched receipts may correspond to renamed files, duplicate editions, alternate filenames, or files outside the current tree.

## Existing preservation infrastructure

The repository contains:

- `.github/workflows/blockchain-preservation.yml`
- `.github/workflows/verify-archive.yml`
- `SHA256SUMS.txt`
- `dataset-methodology.html`
- `forensic-integrity-protocol.html`
- Website pages describing blockchain registers, timestamp proofs and verification.

The blockchain workflow currently installs `opentimestamps-client`, hashes tracked files into a JSON manifest, requests an OpenTimestamps receipt for that manifest, and commits outputs under `preservation/`.

## Automation status observed

The most recent inspected run IDs were:

- Blockchain preservation: [49035801183](https://github.com/wezzo72/Barrandodger/actions/runs/49035801183)
- Archive verification: [49035801302](https://github.com/wezzo72/Barrandodger/actions/runs/49035801302)

Both runs initially showed failure. A retry of the failed jobs was initiated during this audit. The retried executions also ended in failure. The available connector did not return the job logs, so the failure cause is **unresolved** and must not be guessed.

The current recursive tree contained no `preservation/` directory at the inspected base commit. This indicates that the workflow has not left committed preservation output in that tree, but does not establish why.

## OpenTimestamps interpretation

OpenTimestamps returns a proof that may initially be pending. A pending receipt is not yet proof of a Bitcoin block anchor. The receipt must be upgraded and verified against the Bitcoin blockchain before it is labelled Bitcoin-confirmed.

A timestamp proves that the committed data existed no later than the attested block time. It does not establish authorship, truth of document contents, ownership, or the accuracy of allegations.

## Required next audit operations

1. Pair every `.ots` receipt with its intended PDF using hashes, not filename alone.
2. Inspect each receipt with `ots info` and verify it against the exact PDF bytes.
3. Classify every receipt as pending, Bitcoin-confirmed, invalid, mismatched, or unresolved.
4. Recompute SHA-256 for all in-scope PDFs and compare against existing manifests.
5. Diagnose the Actions failures from complete job logs.
6. Only then revise and test the workflow on a non-production branch.
7. Preserve original receipts and manifests; append corrected records rather than replacing history.

**Preservation rule:** Do not alter, delete, rename, or overwrite source evidence or existing timestamp receipts during this audit.

**Status:** Preliminary inventory completed; receipt-level cryptographic verification and workflow diagnosis remain outstanding.


## Follow-up inspection of failed Actions attempts

A second inspection of the latest attempts found that both workflow jobs returned an empty step list:

- Blockchain job ID: 150901753314; run attempt 2; job completed with failure; no steps returned.
- Integrity job ID: 150901762491; run attempt 2; job completed with failure; no steps returned.

The connector could not retrieve either job log; the GitHub log endpoint returned HTTP 404 (BlobNotFound). Because no step records are exposed, the evidence does not show that checkout, Python installation, hashing, or OpenTimestamps submission actually began. The failure therefore cannot responsibly be attributed to the Python code or timestamp calendars. Runner provisioning, Actions availability/billing, or another pre-step GitHub service failure remain possibilities, not established causes. The owner should inspect the run pages directly for GitHub's displayed failure annotation and repository Actions/billing status.

## Material defect found in the existing integrity workflow

The current `.github/workflows/verify-archive.yml` content was inspected. Its shell script begins with `set +e`, labels numerous checks as non-fatal, and ends with an unconditional `exit 0`. If the job reaches the script, missing critical files or failed hash commands do not cause the workflow to fail. It therefore cannot serve as a reliable pass/fail integrity gate in its present form. The script also prints a numerical residual-risk claim and statements about force-push protection, mirrors, and operational automation that are not established by the checks performed in that script. Those statements should not be treated as verified findings.

The blockchain workflow itself is more substantive: it hashes tracked files into a timestamped JSON manifest and calls `ots stamp`. However, no successful run or committed output was observed at the inspected commit. A successful manifest creation or an initial pending OTS receipt must not be described as a confirmed Bitcoin anchor.

## Current disposition

- Repository inventory: completed at the stated base commit.
- Receipt-to-source mapping and receipt cryptographic verification: not completed.
- Workflow runtime diagnosis: incomplete because GitHub returned no job steps and no logs.
- Existing integrity workflow: code-level reliability defect identified; not yet changed on the production branch.
- Bitcoin anchoring of the archive: not established by the inspected evidence.
