# OHAT Review Workspace

**A collaborative risk-of-bias appraisal platform for systematic reviews · v1.0.6**

[![Open browser demo](https://img.shields.io/badge/Open-browser%20demo-137a79?style=for-the-badge)](https://biomatics-4.github.io/Risk-of-bias/) [![Deploy with GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-17394a?style=for-the-badge)](https://github.com/BIOMATICS-4/Risk-of-bias/settings/pages)

**[Open the application in your browser](https://biomatics-4.github.io/Risk-of-bias/)** · [How to deploy](DEPLOYMENT.md) · [Single-file shared backend installer](INSTALL.gs)

The browser link becomes available after GitHub Pages is enabled. It opens a public demonstration with fictional study records. No installation, ZIP file or GitHub account is needed by visitors. The private collaborative research workspace is separately deployed with Google Apps Script and Google Sheets; see [Shared research workspace](#shared-research-workspace).

## About this project

**Systematic review:** The role of angiogenic activators and integrin mediated signaling pathways in regulating ligament integrity, healing and susceptibility to injury, a systematic review

OHAT Review Workspace is an adapted interface for the Office of Health Assessment and Translation (OHAT) risk-of-bias tool. It supports independent appraisal, transparent evidence-based judgements, reconciliation and reproducible records. It complements the existing study extraction spreadsheet rather than duplicating data extraction, study findings or results.

## How to use the application

1. Open the browser link (use a test name and fictional records in the demonstration), or the private shared link supplied by the owner.
2. Enter your name and generate your personal return access code.
3. Select **Risk-of-bias assessment** and choose **Start assessment** beside an included study.
4. Complete the 11 questions using the clearly labelled rating boxes. Select N/A where a question does not apply and record your reasoning. No outcome or experimental-design form is required before starting.
5. Save a draft or submit and lock the appraisal.
6. Use **Add application comment** to suggest improvements or report problems.

## Reviewer structure

| Role | Places | Function |
|---|---:|---|
| Formal appraisers | 2 | Independent assessments, formal agreement, consensus and official results |
| Advisory reviewers | 2 | Independent test or advisory assessments, stored separately; excluded from formal statistics and consensus |
| Administrator | 1 access profile | Study eligibility, team roles, feedback, exports and audit management |

The administrator assigns the two formal appraisers after registration. The remaining reviewer profiles are advisory. Formal independent ratings are revealed in the comparison workspace only after both formal appraisers have submitted. The owner can access the backing database; access controls do not blind the owner to the data. Advisory ratings are retained separately for review.

## OHAT assessment methodology

| Domain | Question(s) |
|---|---|
| Selection | Q1–Q3 |
| Confounding | Q4 |
| Performance | Q5–Q6 |
| Attrition / exclusion | Q7 |
| Detection | Q8–Q9 |
| Selective reporting | Q10 |
| Other threats to internal validity | Q11 |

| Rating | Interpretation | Local encoding |
|---|---|---:|
| ++ | Definitely low risk | 1 |
| + | Probably low risk | 2 |
| NR | Probably high risk — insufficient reporting | 3 |
| − | Probably high risk — evidence of problematic practice | 4 |
| −− | Definitely high risk | 5 |
| N/A | Not applicable | 0 (excluded from summaries) |

**Mode 1: Domain-based appraisal.** Individual judgements remain primary; a conservative worst applicable rating is shown for each domain. Multi-question domain encoding is supplementary, not an overall quality score.

**Mode 2: Quantitative profile.** Displays counts and proportions of applicable ratings; these describe judgements, not the amount of bias. The numerical encoding is an adaptation, not a validated OHAT score. NR and − have the same OHAT risk category. No overall numerical risk score determines eligibility.

Study-level appraisal is the default for convenience. Use an optional separate appraisal scope if risk differs by outcome. Adapted criteria for laboratory studies and applicability should be agreed by the review team before formal use. Reference: [National Toxicology Program — OHAT Handbook and resources](https://ntp.niehs.nih.gov/whatwestudy/assessments/noncancer/handbook).

## Features

- Direct appraisal of included studies; no duplicate data extraction.
- Independent drafts, locked submissions, evidence notes and question-level N/A.
- Four reviewer places and administrator-controlled formal roles.
- Two-appraiser comparison, Cohen's kappa and consensus.
- Study eligibility management, descriptive risk-of-bias profiles and exports.
- Persistent application feedback, resolution tracking and audit history in shared mode.
- Mobile-responsive HTML interface; full cross-device testing is still required.

## Shared research workspace

The GitHub Pages demo is **not the shared research database**. It uses local browser storage and fictitious studies. Do not enter real research data or use the public demo for formal appraisal.

For team collaboration, the owner installs the shared backend once, using [INSTALL.gs](INSTALL.gs) and the [deployment instructions](DEPLOYMENT.md#shared-online-deployment). The owner then provides one private registration link through Teams. Each participant opens it, enters their name and receives their own access code. Nobody on the review team needs to download a file or create a GitHub account.

The private Google Sheet stores the real study register, independent assessments, consensus, comments and audit trail. The research study seed and credentials are not committed to GitHub. Shared deployment is pending; no live registration URL is published here.

## Deploy the browser application

Open [Settings → Pages](https://github.com/BIOMATICS-4/Risk-of-bias/settings/pages), select **Deploy from a branch**, choose **main** and **/docs**, then **Save**. Once GitHub publishes the site, use the browser link at the top of this README. No build system or GitHub Actions configuration is needed.

## Repository layout

| File | Purpose |
|---|---|
| [docs/index.html](docs/index.html) | Ready-to-host browser demo |
| [INSTALL.gs](INSTALL.gs) | Single-file Google Apps Script installer (owner only) |
| [Index.html](Index.html) | Seed-free shared frontend |
| [ui.html](ui.html) | Editable interface template |
| [Core.gs](Core.gs) | Appraisal, role and consensus logic |
| [Code.gs](Code.gs) | Private Sheets storage, server API and study import |
| [Seed.gs](Seed.gs) | Empty study seed placeholder |
| [build.py](build.py) | Rebuild the browser and shared artifacts |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Deployment and verification guide |

## Feedback and development

Use the application's **Add application comment** button in the shared workspace. Feedback is stored with the author, date, category, version and resolution status. Do not post unpublished studies, actual ratings or access codes in public GitHub issues.

**Development status:** v1.0.6 source and public demo prepared. GitHub Pages activation, owner-authorized shared deployment, private study import, mobile browser checks and live multi-reviewer testing remain pending.
