# Maintainer notes — not a reviewer guide

The repository README is intentionally written only for the review team. Do not distribute this document or the installer as reviewer instructions.

## Shared service

1. Create a standalone project in [Google Apps Script](https://script.google.com/), copy the entire raw [INSTALL.gs](INSTALL.gs) into the default Code.gs and save. This installer bundles the server, appraisal logic and frontend; no additional script or HTML files are needed.
2. Run `setup_` once in the editor and authorize the expected Google permissions. Record the private spreadsheet URL and administrator code from the execution log.
3. Deploy as a web app, executing as the owner, with the narrowest access that permits the intended team. Run `registrationLink_` in the editor after deployment. Keep that registration URL private.
4. Sign in as administrator. In Study library choose **Restore study register** and select your existing original OHAT HTML file (or a JSON array of original study records). The importer parses only the study data, never executes HTML, checks unique study IDs and retains existing records. The original v1.0.6 register was verified to contain 101 unique IDs: 77 included candidates, 11 pending and 13 excluded candidates. These are provisional eligibility labels; reconcile them against the final screening register. Existing ratings are not overwritten.
5. Confirm the two formal appraisers under Manage team. Verify identity privately; names entered by users are not identity verification. Test with separate browser profiles and dummy data before formal use. Do not share the database or admin access code.
6. Distribute the private registration URL to the four intended participants. There is no need for participants to download any files.

## Public landing page

GitHub Pages is already activated from main /docs. The public landing page no longer includes fictional data or permits local research appraisal. Do not copy the real study seed into this page even if the Git repository is private: repository visibility and Pages access are distinct. Configure a genuinely access-controlled host if necessary. Do not put the private registration URL (including its join key) in a public README, repository or webpage.

The original user-uploaded HTML and ZIP contain the actual study register and were previously present in the public repository. Changing visibility reduces future access but cannot undo previous public exposure. Keep the original files private, and assess any research confidentiality requirements.

## Maintenance

Back up the database before updates. Replace Code.gs with an updated installer and choose Deploy > Manage deployments > Edit > New version. Do not rerun setup_ on an initialized database. The owner can view underlying data; appoint an independent custodian if owner blinding is required. GitHub source changes alone cannot authorize or activate the shared Apps Script service. Live multi-user and mobile verification is still required.
