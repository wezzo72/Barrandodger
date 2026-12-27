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


## Latest deployment attempt and runner diagnosis — 27 December 2026

- Latest source commit before this status update: `66183213b7222978aa89cc56f4e4a9aade248c9d` (publication reader contains 424 records: 423 source-repository records plus one existing foundational archive work).
- Latest workflow run inspected: `52078005803`.
- Build job: `161027807764`; conclusion: failure.
- Deploy job: `161027850906`; conclusion: skipped because the build failed.
- The GitHub Jobs API reports `runner_id: 0`, an empty runner name, and an empty steps array for the failed build job. It began and failed within approximately eight seconds, without a hosted runner being assigned.
- Downloading the job log returns GitHub's `BlobNotFound` response; the job-step endpoint contains no step details. The exact platform error annotation is therefore unavailable through the connected GitHub interface.
- The same no-runner/empty-steps pattern appears in the preceding run `52077633082`.

### What this establishes

The repository workflow is configured to build the existing Pages branch and use GitHub's official Pages configure, artifact-upload and deploy actions. The repository is public and GitHub reports Pages enabled. The observed failure occurs before a runner executes the build steps; it is not evidence of a broken HTML page, missing PDF, or failed artifact upload. The earlier diagnostic record refers to an account billing/Actions eligibility hold, but the current run's inaccessible annotation does not independently prove the precise account-level cause.

No repository-code change can allocate a GitHub-hosted runner if GitHub blocks runner assignment at the account or service level. The account owner must inspect GitHub Actions usage/billing and any Actions restrictions or notices for this repository/account. No paid upgrade is recommended or assumed.

### Live publication check

The public edition URL was checked after the latest commits:
https://wezzo72.github.io/Barrandodger/resonata-eternis/edition/index.html

It still serves the previous deployed homepage, including the old 414-publication count. It does not yet show the latest 424-record publication reader or the new Complete Archive Gateway navigation. Therefore the new changes are committed on the prepared branch but are **not yet deployed to the public URL**.

The source content remains saved in the repository. The remaining blocker is GitHub Pages deployment eligibility/runner allocation, not a need to recreate the website or re-enter the book catalogue.


## Final source-branch check after publication-count update — 27 December 2026

- Website-content commit: `563a505f3f1c2915df58fa885e7c6ac2f03557e6`.
- Latest branch head after documentation-only updates: `ec935872639a340622e5511d98ad66608f55e72c`.
- Workflow run for the website-content commit: `52078108884`.
- Build job: `161028145413`; failure before runner assignment (`runner_id: 0`, no runner name, no executed steps).
- Deploy job: `161028186974`; skipped.
- The latest attempt repeats the same pre-runner failure pattern. Job logs remain unavailable through the connected interface.
- Latest prepared website artifact estimate: 1,314 files; 262,360,246 bytes (excluding `.github/`).
- The public edition still serves the previous deployed version; no successful deployment of the prepared branch has been observed.

The publication reader and homepage are complete in the prepared branch. The outstanding action is account/service-side restoration of GitHub-hosted runner eligibility or access to GitHub's missing failure annotation. The exact account restriction is not exposed by the available repository diagnostics.


## Source-route gateway and final runner result — 27 December 2026

- Latest website-content commit: `d22a2466028fdae17e188a037639344a16fc492e`.
- The Complete Library & Archive Gateway now links directly to the reconstructed 52-route Grok source map as well as the 29-page emergency capture directory, full bookstore, PDF archive and other recovered collections.
- Latest deployment run: `52078249156`.
- Build job failed before runner assignment (`runner_id: 0`, no runner name, zero steps); deploy job was skipped. The run completed in approximately nine seconds.
- Prepared website artifact: 1,314 files; 262,360,516 bytes (excluding the workflow file).

The 52-route map preserves observed Grok navigation destinations and links to recovered local pages where available. It does not claim that every one of the 52 route bodies has been captured locally; uncaptured routes remain identified by their original source destinations.


## Original live Grok link added to the gateway — 27 December 2026

- Latest website-content commit: `5b738b680b1d7ecd09ed8e486e287f70153902c0`.
- The gateway now includes a direct link to the original live Grok website, in addition to the reconstructed homepage, the 52-route map and the 29-page emergency capture directory. This ensures visitors can reach source pages whose full bodies have not been captured locally.
- Workflow run for this commit: `52078313675`. Final result: build failed, deploy skipped. The Jobs API reports `runner_id: 0`, no runner name and zero executed steps. This repeats the same pre-runner failure pattern as the previous attempts.
- No public deployment of this latest commit is confirmed.


## Publication catalogue expansion — 27 December 2026

The publication catalogue now includes the separate supplemental source register. The primary 424 records remain intact; 14 additional distinct catalogue entries have been added, and four supplemental records with existing publication IDs are connected as related editions rather than counted twice. The resulting reader presents 438 catalogue entries, with 433 entries having at least one PDF source and 421 having at least one EPUB source. All 47 supplemental source-file references are retained, with 61 raw source URLs matched to actual files in six source-repository trees and zero missing raw-file paths. Four non-raw references remain linked but were not covered by the tree comparison.

The catalogue JavaScript and publication page were updated on the existing branch. The newest source commit is `1da61ebbd8d4eca5f95c03299f52a72d76d0463c`.

## Deployment attempt following catalogue expansion

- Workflow run: `52081965057`.
- Source commit: `1da61ebbd8d4eca5f95c03299f52a72d76d0463c`.
- Event: push to the existing Pages branch.
- Build job: failed.
- Deploy job: skipped.
- The job-steps endpoint returned an empty array; the job-log download returned `BlobNotFound`. The connected interface did not expose the underlying runner/platform annotation for this run.
- No further identical retry was initiated.

The new catalogue changes are committed but are not confirmed on the public GitHub Pages site. The last recorded public-site check still showed the earlier 414-publication version. This report does not claim successful deployment.

## Complete publication register and latest deployment queue — 27 December 2026

A downloadable CSV master register is now committed at `resonata-eternis/edition/data/publications-master-register.csv`. It contains 438 catalogue rows (424 primary records plus 14 distinct supplemental records); four supplemental records sharing existing publication IDs are merged as related edition references. The CSV was re-fetched from the branch and verified to contain 438 data rows. Download links are present on the Publication Library and Complete Archive Gateway.

- Latest website-content commit: `21da7f66d73814bf32ba769052dd2e2295dc26d0`.
- Workflow run for the latest gateway update: `52082107077`.
- At last inspection, the run was queued and its build job had not yet received a reported result.
- The preceding run `52082095038` failed in its build job; the steps endpoint returned an empty array and the log endpoint returned `BlobNotFound`. Its deploy job was cancelled.
- No successful public deployment has been confirmed.

The content is committed and the master CSV is present in the branch. The public-site deployment remains unverified until the queued run completes and the deployed page is checked.


## Latest result for the completed catalogue changes — 27 December 2026

- Website-content commit tested: `21da7f66d73814bf32ba769052dd2e2295dc26d0`.
- Workflow run: `52082107077` — https://github.com/wezzo72/Barrandodger/actions/runs/52082107077
- Build job: failed.
- Deploy job: skipped.
- Job steps: empty array.
- Job-log download: `BlobNotFound`.
- GitHub's underlying platform annotation was not exposed by the connected interface, so the precise reason for this run's failure remains unconfirmed.
- The latest documentation-only branch head is separate from the website-content commit; it does not change the website artifact.
- Public deployment is not confirmed. The source changes and CSV are committed, but this run did not publish them.


## Documentary register pagination and downloadable master inventory — 27 December 2026

The existing documentary evidence inventory contains 4,281 PDF source-path records. The previous evidence page rendered only the first 200 matches and had no pagination. This limitation has been corrected on the existing branch:

- Evidence register now paginates through the full matching inventory in 50-record pages.
- Search and existing classification filters remain available.
- Original source-file links are shown directly for each inventory row.
- Summary counts now distinguish indexed source paths from distinct content hashes.
- Current inventory: 4,281 paths; 3,878 distinct SHA values; 403 repeated-hash paths beyond the first occurrence.
- A downloadable CSV master register has been created at `resonata-eternis/edition/data/evidence-master-register.csv`, with 4,281 data rows and provenance fields (title, path, size, SHA, source repository, classification, status and original URL).
- The Evidence Register page links to both the CSV and source JSON.
- Homepage publication summary updated from 424 to 438 catalogue entries and now links directly to the documentary register.

Latest homepage commit: `63c0a42222f8472b868eea87803d10d4b7b9ac94`.
Latest branch head: `63c0a42222f8472b868eea87803d10d4b7b9ac94`.

Verification performed against the committed branch:
- Evidence inventory CSV re-fetched and checked: 4,281 data rows.
- Evidence page contains the CSV download link and pagination controls.
- Evidence JavaScript uses 50-record pages.
- Homepage contains the revised 438-entry catalogue total and evidence-register link.

Deployment remains blocked. The most recent completed Pages run before the homepage update was `52082371538`, which failed in the build job; deployment was not performed. Job logs again returned `BlobNotFound` and the steps endpoint returned an empty list. The precise platform-level cause remains unavailable through the connected GitHub interface. The public Pages homepage has not been confirmed to contain these latest branch changes.
