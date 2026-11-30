# Deployment guide — OHAT Review Workspace

## GitHub Pages (one-time activation)

1. Open [repository Pages settings](https://github.com/BIOMATICS-4/Risk-of-bias/settings/pages).
2. Under Build and deployment, choose **Deploy from a branch**.
3. Branch: **main**. Folder: **/docs**. Click **Save**.
4. When Pages reports the site is live, open [the browser demo](https://biomatics-4.github.io/Risk-of-bias/).

The published HTML uses fictional records and local browser storage. No actual study register, access codes, comments or ratings belong in this public build. GitHub Pages is static; making the repository private does not automatically make the site private, and private-repository Pages requires a supported GitHub plan.

## Shared online deployment

This separate owner-only setup is necessary for all four people to share one data store. Reviewers never have to download or install anything.

### Install the shared backend

1. Open [Google Apps Script](https://script.google.com/home/projects/create) and create a project named OHAT Review Workspace.
2. Open [INSTALL.gs](INSTALL.gs) on GitHub, choose Raw or Copy raw file, copy its entire contents, and paste it into the default Code.gs in Apps Script. Save. No ZIP, additional HTML files, or separate script files are required when using this installer.
3. In the editor, select and run `setup_` once. Approve only the expected Google authorization prompts. The execution log contains the owner-only Sheet URL and administrator code. Do not share them.

### Import the real study register privately

The installer deliberately starts with an empty study library. Use your existing private Google Sheet with at least a Title column. Supported optional headers: Study ID, DOI, Author, Status, Reason. Status must be explicitly included, excluded or pending; unknown/empty status becomes pending. Do not infer inclusion from formatting alone.

In Apps Script Project Settings > Script properties, add `STUDY_SOURCE_ID` (the source spreadsheet ID) and `STUDY_SOURCE_TAB` (the exact tab name). Run `importStudySheet_` from the editor. It copies bibliographic identifiers and eligibility only, skipping existing matches by ID, DOI or title without overwriting existing records or assessments. Verify pending status in the admin Study Library. If the original register exists only in Excel, first open it privately in Google Sheets and set explicit Status values. Keep the original private. The earlier 101-record provisional seed is not in the public repository and has not been imported here.

Alternative for maintainers: use separate Code.gs, Core.gs, Seed.gs and Index.html in Apps Script (instead of INSTALL.gs), with your private study seed supplied outside GitHub. Never use both installation methods in the same project.

### Deploy and invite the team

1. Select Deploy > New deployment > Web app. Execute as the owner. Choose the narrowest access setting that permits the four participants, such as Anyone with a Google account, where allowed by policy.
2. After deployment, run `registrationLink_` in the editor to obtain the private registration URL. Send this single URL only to the intended team via Teams. Do not put it or the owner code on GitHub. Anyone holding the registration URL can claim a vacant reviewer place; verify identities out of band.
3. Sign in as administrator using the owner access code, and designate the two formal appraisers under Manage team. The other two remain advisory.
4. Test with dummy assessments on separate devices/browser profiles: registration, access-code return, independent drafts, submission locking, formal-only statistics, consensus, feedback, export and persistence. Reconcile the real study register and agree the protocol before starting formal appraisal.

## Updates and maintenance

Back up the private database before updating. Replace the script source with a new installer build and choose Deploy > Manage deployments > Edit > New version. Never rerun setup_ on an initialized database. Do not publish the underlying spreadsheet or credentials. The owner can see backing data; use an independent custodian if blinding to the owner is required.

GitHub Pages settings and Apps Script deployment authorization must be completed by the owner. Committing files alone does not make the collaborative application live.
