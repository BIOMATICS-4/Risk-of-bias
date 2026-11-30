# OHAT Review Workspace

Version 1.0.6 — collaborative risk-of-bias appraisal tool. Four reviewer places; two formal appraisers and two advisory reviewers. Direct checklist, independent assessments, consensus, two scoring modes, application comments and audit history.

See [DEPLOYMENT.md](DEPLOYMENT.md) for the owner-controlled Google Apps Script + private Google Sheets deployment and shared invitation link. GitHub hosts source, not live reviewer records. The private 101-study seed is deliberately omitted while this repository is public.

Source: `ui.html` (editable template), `Core.gs` (assessment rules), `Code.gs` (private Sheet backend), `Seed.gs` (empty placeholder), `Index.html` (seed-free deployable HTML). Run `python3 build.py` to rebuild the HTML.
