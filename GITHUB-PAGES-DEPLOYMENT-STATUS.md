# GitHub Pages deployment status — 27 December 2026

## Intended publication

- Repository: `wezzo72/Barrandodger`
- Pages branch: `pages-free-branch-root-2026-12-27`
- Publication directory: repository root, excluding `.github/`
- Homepage: `/index.html`
- Website artifact at latest bookstore commit: 1,309 files; 262,193,409 bytes
- Public URL: https://wezzo72.github.io/Barrandodger/

## Workflow correction

The Pages-branch workflow checks out `pages-free-branch-root-2026-12-27`, validates the actual root homepage and required sections, excludes workflow configuration from the Pages artifact, checks the 1 GB Pages payload limit, and uses the official GitHub Pages configure/upload/deploy actions. Documentation-only changes are ignored to avoid redundant deployments.

## Latest bookstore publication attempt

- Workflow: `Publish reconstructed Witness Remains website to GitHub Pages`
- Run ID: `52070471344`
- Source Pages commit: `6ec6034b5df51398e2aed9f573381a0fa4a1a8b3`
- Attempt 1: build failed; deploy skipped.
- Build job: `161003901657`
- Deploy job: `161003946440`
- Build check-run: failed with one annotation.
- Job-log download returned `BlobNotFound`; the job-step endpoint returned an empty list. The connected GitHub interface could not retrieve the annotation text.

The failed build completed within seconds. An earlier attempt in this project (run `52065522514`) was recorded in prior diagnostic output as an account billing-lock failure. The latest annotation cannot be retrieved, so the precise cause of this latest failure is not independently established.

## Live verification

The public URL was last checked after earlier failed attempts and continued to serve the older Resonata Eternis landing page. The latest bookstore commit has not been deployed, so the new 423-entry catalogue is committed to the branch but not yet confirmed on the public website.

## Remaining external action

The repository-controlled workflow and source content are committed. GitHub must restore the account's Actions/Pages eligibility if the previously reported billing hold remains active, or expose the current failed-job annotation so the exact cause can be resolved. The connected GitHub interface does not provide access to account billing administration or the repository Pages settings endpoint.

No paid hosting or upgrade is proposed.
