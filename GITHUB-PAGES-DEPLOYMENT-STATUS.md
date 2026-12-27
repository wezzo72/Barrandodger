# GitHub Pages deployment status — 27 December 2026

## Intended publication

- Repository: `wezzo72/Barrandodger`
- Pages branch: `pages-free-branch-root-2026-12-27`
- Publication directory: repository root, excluding `.github/`
- Homepage: `/index.html`
- Website artifact: 1,307 files; 261,775,751 bytes
- Public URL: https://wezzo72.github.io/Barrandodger/

## Workflow correction and retry history

Both the migration-branch workflow and a direct Pages-branch workflow check out `pages-free-branch-root-2026-12-27`, validate the actual root homepage and required sections, exclude workflow configuration from the Pages artifact, check the 1 GB payload limit, and use the official GitHub Pages configure/upload/deploy actions.

The Pages-branch workflow now ignores documentation-only commits so report updates do not cause redundant deployment attempts.

## Latest attempt

- Workflow: `Publish reconstructed Witness Remains website to GitHub Pages`
- Run ID: `52069610083`
- Source Pages commit: `23afceed35176693b8779e2ba2256a5c264fcfa0`
- Attempt 1: build failed; deploy skipped.
- Attempt 2 (failed-job retry): build failed; deploy skipped.
- Latest build job: `161001291687`
- Latest check-run: failed with one annotation.
- Build job completed within approximately six seconds.
- Job-log download returned `BlobNotFound`; the job-step endpoint returned an empty list. The connected GitHub interface could not retrieve the annotation text.

An earlier attempt in this project (run `52065522514`) was recorded in the prior diagnostic output as an account billing-lock failure. The latest annotation cannot be retrieved, so the precise cause of the latest attempt is not independently established. The rapid build failure is consistent with an account/Actions restriction, but is not conclusive proof by itself.

## Live verification

The public URL was checked after the latest failed attempt. It continued to display the older Resonata Eternis landing page, not the reconstructed homepage. Deployment is not verified as successful.

## Remaining external action

The repository-controlled build workflow and website source are committed. GitHub must restore the account's Actions/Pages eligibility if the previously reported billing hold remains active, or expose the current failed-job annotation so the precise cause can be resolved. The connected GitHub interface does not provide access to account billing administration or the repository Pages settings endpoint.

No paid hosting or upgrade is proposed.
