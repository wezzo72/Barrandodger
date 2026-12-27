# GitHub Pages deployment status — 27 December 2026

## Intended publication

- Repository: `wezzo72/Barrandodger`
- Source branch: `pages-free-branch-root-2026-12-27`
- Source directory: repository root
- Homepage: `/index.html`
- Public URL: https://wezzo72.github.io/Barrandodger/

## Workflow correction

The workflow `.github/workflows/deploy-grok-mirror.yml` was corrected to check out the prepared Pages branch and publish its repository root. It no longer assembles the older migration-site subdirectory as the deployment artifact. It validates the root homepage and required sections, checks the published payload against the 1 GB Pages limit, and uses the official GitHub Pages configure/upload/deploy actions.

## Latest attempt

- Workflow: `Publish reconstructed Witness Remains website to GitHub Pages`
- Run ID: `52068971871`
- Workflow commit: `71c6d239bfa1f4a17d2c7d3337071440c234a86f`
- Result: build failed; deploy skipped.
- Build job ID: `160999153827`
- The job completed within approximately seven seconds. GitHub's job-log download returned `BlobNotFound`; the job-step endpoint returned an empty list. The check-run reported one annotation, but the connected GitHub interface could not retrieve the annotation content.

An earlier attempt in this project returned an explicit account billing-lock message. The latest attempt's missing log prevents confirmation that the same restriction caused this specific failure. Do not treat the billing explanation as conclusive for this run.

## Live verification

The public URL was checked after the latest workflow attempt and continued to display the older Resonata Eternis landing page, not the reconstructed root homepage. Deployment is therefore not verified as successful.

No paid hosting or upgrade is required for this intended GitHub Pages publication. The remaining task is to obtain the actual failed-job annotation or restore the GitHub account/Actions eligibility if the account-level restriction is still active, then rerun the workflow and check the public URL again.
