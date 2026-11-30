# OHAT Review Workspace

**Modified OHAT risk-of-bias assessment platform · Version 1.0.7**

[**Open OHAT Review Workspace**](https://biomatics-4.github.io/Risk-of-bias/)

The browser landing page is online. The shared assessment service is not yet active. For the formal review, the team will receive one private registration link. Reviewers will not need a GitHub account, a ZIP file or any installation.

## About the systematic review

**The role of angiogenic activators and integrin mediated signaling pathways in regulating ligament integrity, healing and susceptibility to injury, a systematic review**

This application adapts the Office of Health Assessment and Translation (OHAT) risk-of-bias tool for the independent appraisal of studies relevant to ligament integrity, healing and injury susceptibility. It complements the existing data extraction process and focuses on the reliability of study design, conduct, measurement and reporting.

## How to use the workspace

Once the shared team link is available:

1. Open the link, enter your name and generate your personal access code. Retain the code securely to return to your own profile.
2. Open **Risk-of-bias assessment** and select an included study.
3. Complete the 11-question checklist directly. No preliminary design or outcome form is required.
4. Select a rating and record the evidence, page reference or reason supporting each judgement.
5. Save a draft or submit and lock the completed independent assessment.
6. Use **Add application comment** to suggest improvements or report technical or methodological issues.

Select **N/A** when a question genuinely does not apply. Select **NR** when it applies but the information needed to judge it is missing. Explain your reasoning in either case. If risk differs between outcomes, an additional appraisal scope is available when required.

## Review team and independence

| Role | Number | Contribution |
|---|---:|---|
| Formal appraisers | 2 | Independent ratings, inter-reviewer agreement, consensus and final risk-of-bias results. |
| Advisory reviewers | 2 | Independent advisory appraisals and methodological feedback; not included in formal agreement, consensus or final results. |

The formal comparison view reveals the two formal appraisals only once both have submitted. Disagreements are then discussed and resolved through consensus. Advisory ratings are stored separately. The owner can access the underlying database, so application-level blinding does not blind the database owner.

## OHAT assessment domains

| Domain | Question | What is being assessed? |
|---|---|---|
| Selection | Q1 | Was exposure or treatment allocation appropriately randomized, where applicable? |
| Selection | Q2 | Was allocation to groups adequately concealed? |
| Selection | Q3 | Were appropriate comparison groups selected? |
| Confounding | Q4 | Were important confounders and modifying variables addressed in the design or analysis? |
| Performance | Q5 | Were experimental conditions comparable across groups apart from the intended exposure or intervention? |
| Performance | Q6 | Were researchers and human participants blinded to group allocation where applicable? |
| Attrition/exclusion | Q7 | Could incomplete outcome data, exclusions or losses introduce bias? |
| Detection | Q8 | Was exposure or intervention characterization reliable? |
| Detection | Q9 | Was the outcome assessment reliable? |
| Selective reporting | Q10 | Were measured outcomes reported without problematic selective omission? |
| Other | Q11 | Were other threats to internal validity absent? |

### Rating categories and their meaning

| Rating | Risk interpretation | When to use | Descriptive code |
|---|---|---|---:|
| ++ | Definitely low | Direct evidence supports a low-risk judgement. | 1 |
| + | Probably low | Indirect evidence supports a low-risk judgement, with some uncertainty. | 2 |
| NR | Probably high — not reported | The question applies but the necessary information is insufficient. | 3 |
| − | Probably high | Indirect evidence suggests a risk of bias. | 4 |
| −− | Definitely high | Direct evidence supports a high-risk judgement. | 5 |
| N/A | Not applicable | The question is genuinely inapplicable; explain why. | 0 (excluded) |

The codes are descriptive identifiers, not calibrated measurements of bias. NR and − represent the same OHAT risk category despite their different descriptive codes.

### Mode 1 — Domain-based assessment

Retains each question-level rating and shows the highest recorded applicable risk within each domain as a conservative, proposed summary.

For example, if Q1 is ++, Q2 is N/A and Q3 is −, the selection domain is provisionally classified as **probably high risk**. The two applicable descriptive codes may be displayed as 1 + 4 = 5; that sum is not an overall risk-of-bias score.

### Mode 2 — Quantitative profile

Displays counts and percentages of the recorded applicable ratings. For example, if 8 questions apply and 4 are rated ++, 2 are +, 1 is NR and 1 is −−, the corresponding proportions are 50%, 25%, 12.5% and 12.5%. N/A is excluded from the denominator.

These profiles describe the distribution of judgements, not the amount of bias. No overall numerical score determines inclusion or exclusion. The adapted domain-summary and coding conventions should be agreed upon before formal appraisal.

## Agreement and consensus

Only the two formal reviewers contribute to pre-consensus agreement and Cohen's kappa. The current implementation excludes pairs containing N/A and distinguishes NR and − in its categorical agreement calculation. Agree on these conventions before analysis. Consensus records retain the agreed rating and rationale for each question.

## Application feedback

Use **Add application comment** in the shared workspace to report technical problems, unclear questions or suggested improvements. Keep feedback about the application separate from independent study ratings and supporting evidence.

Reference: [National Toxicology Program — OHAT Handbook and resources](https://ntp.niehs.nih.gov/whatwestudy/assessments/noncancer/handbook).
