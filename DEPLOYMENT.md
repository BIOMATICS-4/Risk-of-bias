# Deployment — v1.0.6

## Before deployment
This repository was initialized while public. The live study list, reviewer data and access codes are intentionally not committed. Obtain the original private v1.0.6 source ZIP from the review owner. Extract **Seed.gs** (101 provisional study records) and use that file on the private server only. The tracked Seed.gs is empty; do not deploy with it unless testing an empty study library. Do not copy the original seeded Index.html into the cloud app: it embeds the study list in client HTML. Use the seed-free Index.html in this repository.

## One shared invitation link
1. The owner creates a standalone Google Apps Script project at https://script.google.com.
2. Create script files named Code, Core, Seed; paste Code.gs, Core.gs and the private Seed.gs respectively. Create an HTML file named Index and paste this repository's Index.html. Do not add ui.html to Apps Script.
3. From the script editor run setup_ once and authorize access. Record the private spreadsheet URL and owner access code from the execution log. Never share the spreadsheet or owner access code with reviewers.
4. Deploy > New deployment > Web app. Execute as the project owner and choose the narrowest access setting that permits the four participants. If organization policies prohibit this access, use an approved host.
5. In the editor run registrationLink_ after deploying. Copy the logged URL (including its join parameter) to your private Teams chat. Never publish the registration link in GitHub or elsewhere. Anyone holding the join link can claim an available reviewer slot; verify names out of band. Each participant enters their name and receives their own return code.
6. Sign in as administrator and use Manage team to designate the two primary appraisers. The other two remain advisory; both formal reviewers must submit before their ratings can be compared. Advisory records do not enter Cohen's kappa, official results, or formal consensus.
7. Test in separate browser profiles with dummy assessments before using real data. Check mobile access, role assignment, reviewer isolation, shared saving, feedback, and export. Back up the private Sheet regularly. The owner can see backing data; an independent custodian is needed if blinding to the owner is required.

## Updating
Back up the database; replace the changed script and HTML files and select Manage deployments > Edit > New version. Do not rerun setup_. Existing registrations and ratings remain in the existing database. Local HTML previews have browser-local storage and are not shared.

## Scientific conventions
This is a modified OHAT tool: direct Q1–Q11 checklist, applicable N/A with justification, optional separate scope where outcome-specific appraisal is necessary, conservative domain judgement and descriptive numerical summaries, no validated overall numerical risk score. The two formal appraisers only contribute to final risk-of-bias profiles and agreement. Confirm the adapted rules with the supervisor, and reconcile the provisional imported study list before formal appraisal.

## Privacy and hosting
GitHub stores source and version history. GitHub Pages is static and is not the live collaborative backend. Do not enable Pages expecting shared persistence or private access. No actual reviewer data, secrets or private research files belong in Git. Changing visibility later does not undo any prior public exposure. The Apps Script deployment requires the owner's authorization; no live deployment is implied by this commit.
