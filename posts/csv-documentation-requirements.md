---
title: CSV Documentation Requirements: What Inspectors Expect
date: 2026-12-28
description: What CSV documentation a GxP system needs, from URS to summary report, what Annex 11, Part 11 and FDA's 2026 CSA guidance require, and how to keep it inspection-ready.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1798264925620_QA-specialist-reviewing-CSV-validation-evidence.jpeg
coverAlt: QA specialist reviewing CSV validation evidence
---

Computerized system validation (CSV) documentation has one job: show an inspector, with records, that a GxP system does what you intended and kept doing it. The set is a validation plan, requirements, risk assessment, specifications, executed test evidence, deviations, traceability and a summary report. The regulations ask for less paper than most teams produce, and for tighter links between the pieces. Qualitum's agents author and check those records so the set stays complete without weeks of manual drafting.

## TL;DR

- Every life-cycle step needs documented evidence, and you must be able to justify the depth of each record by risk (EU Annex 11, clause 4.1).
- The core set is plan, URS, risk assessment, specifications, protocols, executed results, deviations, traceability matrix and a report signed before go-live.
- FDA's February 2026 CSA guidance favors digital records such as logs and audit trails over screenshots, and no more evidence than the risk needs.
- You stay accountable for vendor and SaaS documentation, so review and approve it.
- Qualitum authors these records with ALCOA+ checks at write-time and review-time, and human signatures stay authoritative.

## Table of Contents

- [What the regulations ask the documentation to prove](#what-the-regulations-ask-the-documentation-to-prove)
- [The document set, in lifecycle order](#the-document-set-in-lifecycle-order)
- [Where the set usually breaks](#where-the-set-usually-breaks)
- [Risk-based depth: the 2026 CSA guidance](#risk-based-depth-the-2026-csa-guidance)
- [Data integrity and audit trails inside the documentation](#data-integrity-and-audit-trails-inside-the-documentation)
- [Where GAMP 5 fits](#where-gamp-5-fits)
- [Keeping the set complete without writing more of it](#keeping-the-set-complete-without-writing-more-of-it)
- [Our perspective](#our-perspective)
- [See it on your own systems](#see-it-on-your-own-systems)
- [FAQ](#faq)
- [Sources](#sources)

## What the regulations ask the documentation to prove

The EU's [Annex 11](https://health.ec.europa.eu/document/download/8d305550-dd22-4dad-8463-2ddb4a1345f1_en?filename=annex11_01-2011_en.pdf) (in operation since 30 June 2011) says validation documentation and reports must cover the relevant life-cycle steps. Manufacturers must be able to justify their standards, protocols, acceptance criteria, procedures and records based on risk assessment (clause 4.1). Change control records and deviation reports belong in that documentation too (clause 4.2).

In the US, 21 CFR Part 11 sets the floor for electronic records. [§11.10(a)](https://www.ecfr.gov/on/2017-06-29/title-21/chapter-I/subchapter-A/part-11) requires validation to ensure accuracy, reliability, consistent intended performance and the ability to discern invalid or altered records. Section 11.10(e) requires secure, computer-generated, time-stamped audit trails retained at least as long as the records they cover. Section 11.10(k) requires change control that keeps an audit trail of how system documentation was developed and modified.

FDA's [Part 11 scope guidance](https://bee.oregonstate.edu/sites/agsci.oregonstate.edu/files/snic/21-cfr-part-11-electronic-records-electronic-signatures.pdf) adds that the decision to validate, and how far, should rest on a justified, documented risk assessment of the system's effect on product quality, safety and record integrity. Predicate rule requirements still apply in full.

For clinical trials, EMA's [Notice to sponsors](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/notice-sponsors-validation-qualification-computerised-systems-used-clinical-trials_en.pdf) makes the sponsor ultimately responsible for validation and requires access for GCP inspectors to qualification and validation documentation, whoever performed the work. Undocumented validation risks trial data being excluded from marketing applications. Clinical research managers should read that as a reason to hold the full set, not a summary of it.

## The document set, in lifecycle order

Guidance doesn't hand you one mandatory list. It describes outcomes, and the documents below are how most regulated companies meet them. Our [CSV deliverables list](https://blog.qualitum.ai/csv-deliverables-list) goes deeper on each.

1. **Validation plan and inventory.** [PIC/S PI 011-3](https://picscheme.org/docview/3444) says an inventory of computerised systems and a policy and validation master plan should be available for inspection. The plan states scope, roles, approach and acceptance criteria. See our [validation master plan guide](https://blog.qualitum.ai/validation-master-plan).
2. **User requirements specification (URS).** The 2025 draft Annex 11 has the regulated user [establish and approve a URS](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) describing GMP functionality, whether the system is in-house, off-the-shelf or SaaS (6.1). Detail is commensurate with risk, complexity and novelty (6.2), and requirements are updated across the lifecycle (6.4).
3. **Risk assessment.** It sets which functions get tested and how hard. Qualification scope follows a documented risk assessment (draft clause 9.2).
4. **Functional and design specifications.** They show how the system meets each requirement, and they're what test cases trace to.
5. **Protocols and scripts (IQ, OQ, PQ).** The draft requires qualification according to approved plans, protocols and test scripts (9.7).
6. **Executed evidence.** The draft calls for executed test scripts and, where relevant, screen dumps (9.4).
7. **Deviation and issue log.** Each failure needs a record, an assessment and a closure.
8. **Traceability matrix.** The draft requires documented traceability between requirements, design specifications and test cases (9.5).
9. **Validation summary report.** Qualification and validation must be completed and reported before the system goes into use (9.8). Conditional approval has to be stated explicitly in the report, with outstanding actions followed closely.

The ISPE article on [GAMP life-cycle records](https://ispe.org/pharmaceutical-engineering/january-february-2025/gampr-approach-computerized-system-life-cycle-and) draws a useful line. Validation plans and reports are GxP documents. Requirements, specifications, designs and test results are life-cycle records that can be managed under good documentation practices or kept securely in a controlled tool. That distinction tells you where a controlled electronic tool can replace a paper binder.

## Where the set usually breaks

The weak points are rarely the big documents. They're the links between them. A URS revised after approval while the test scripts still point at the old requirement numbers. A deviation closed in the quality system but never reflected in the summary report. A vendor's SaaS validation package filed without anyone's review.

That last one is the most expensive. Under the draft Annex 11 the regulated user [remains fully accountable](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) for documentation from a service provider, vendor or internal IT (9.9), and reviews and approves vendor-provided requirements and validation documents. Buying a validated cloud product doesn't move that accountability. FDA's [CSA guidance](https://www.fda.gov/media/188844/download) states that intended use, not the service model, decides what needs validating, and it explicitly covers SaaS, AI/ML tools and workflow automation.

A manual traceability matrix is the second trouble spot. It's built at the end, in a spreadsheet, the week before the report is due, and it's wrong the moment anything changes. We keep ours live, which is covered below.

![Where the set usually breaks](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798264998270_Where-the-set-usually-breaks.jpeg)

## Risk-based depth: the 2026 CSA guidance

FDA issued its final guidance on [Computer Software Assurance](https://www.fda.gov/media/188844/download) on 3 February 2026, aligned with the amended 21 CFR 820 (QMSR). It frames assurance as risk-based and least-burdensome: the effort should be no more than the risk requires. For records, it recommends capturing intended use, risk-analysis results, a description of testing, issues found, an acceptability conclusion, who tested and when, and review and approval. It prefers digital records such as system logs and audit trails to paper or screenshots, and supports automated traceability and testing.

The practical consequence for a QA lead: a low-risk function with a documented rationale can carry a light record, while a high-risk one needs scripted testing with full evidence. The rationale is itself documentation, so write it down. Our note on [2026 CSA and automated validation documents](https://blog.qualitum.ai/automated-validation-documents) shows how this plays out in practice, and our [GAMP 5 risk-based piece](https://blog.qualitum.ai/gamp-5-risk-based) covers the framework most teams use to set the depth.

## Data integrity and audit trails inside the documentation

CSV documents are records too, and they're held to the same standard. The draft Annex 11 ties data integrity to ALCOA+ principles (2.4). WHO's [TRS 1033 Annex 4](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf) expects audit trails showing users, dates, times, original data, changes and reasons, enabled from installation and kept on, with periodic verification (11.10, 11.11). For clinical systems, ICH E6(R3) adds a data governance section with risk-based validation, audit trails that can't be disabled and retention of validation documentation. Its Principles and Annex 1 have applied in the EU since 23 July 2025.

So the documentation has to show that audit trails were configured, tested and reviewed. See our pieces on [audit trail design](https://blog.qualitum.ai/audit-trail-design) and [audit trail metadata](https://blog.qualitum.ai/metadata-in-audit-trails). Requirements differ by jurisdiction, and Health Canada's [GUI-0050](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html) is one example: it asks for evidence of test scenarios covering parameter limits, data limits and error handling, and checks that migrated data isn't altered in value or meaning. Our [global GxP requirements](https://blog.qualitum.ai/global-gxp-requirements) article maps what applies where.

## Where GAMP 5 fits

GAMP 5 is ISPE's good practice guide for the life cycle of GxP computerized systems. It organizes the work across Concept, Project, Operation and Retirement phases and scales effort by risk and software category. It isn't law. It's the common method that lets you justify your approach to an inspector, while Annex 11, Part 11 and the predicate rules remain the requirements. Documentation should cite the regulation it satisfies and the GAMP-based procedure it followed.

## Keeping the set complete without writing more of it

Most of the labor in CSV is authoring and cross-checking, not testing. This is where Qualitum was built to help. Our agents author the validation lifecycle records (URS, FS, DQ, IQ, OQ, PQ, CSV/CSA, risk assessments, protocols), and every record is ALCOA+ checked at write-time and review-time. The traceability matrix is live, so a changed requirement shows its affected tests immediately. Human signatures remain authoritative. The platform integrates with major quality management systems, and it deploys privately inside the customer's infrastructure with zero data egress. For routine practice, our [CSV documentation best practices](https://blog.qualitum.ai/csv-documentation-best-practices) article lists the habits that hold up under inspection.

## Our perspective

> Documentation fails inspections for one of two reasons: it's missing, or it can't be defended. The second is more common and more costly. A record that exists but can't show who wrote it, when, against which requirement and under which risk rationale is a finding waiting to happen.
>
> We built Qualitum around that. Validation evidence should be produced and checked as it's created, not reconstructed before an audit. That's why every record is ALCOA+ checked twice, and why the matrix is live rather than assembled. The work that used to be a fire drill before an audit becomes a state the team is already in.
>
> Teams using our platform see authoring time drop by over 70%, and the freed hours go to risk judgment, which is the part of CSV that needs people.
>
> &nbsp;
>
> *Matt*

## See it on your own systems

Qualitum's [Validate·AI and Operate·AI](https://qualitum.ai/platform) cover the lifecycle from URS to PQ and the ongoing state afterward, and contracts start with a [paid pilot](https://qualitum.ai). If you want a first view of where your current documentation has gaps, the [free validation gap report](https://qualitum.ai/gap-check) is the quickest start. Our [life sciences page](https://qualitum.ai/industries/life-sciences) describes agentic CSV and CQV from URS to PQ.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

## FAQ

### What documents are required for CSV?

No regulation prints a single fixed list. Annex 11 requires documentation covering the relevant life-cycle steps, justified by risk. In practice that means a plan, URS, risk assessment, specifications, protocols, executed results, deviations, traceability and a summary report.

### Do I need screenshots as test evidence?

Only where they're the best evidence. The draft Annex 11 mentions screen dumps where relevant, while FDA's 2026 CSA guidance prefers digital records such as system logs and audit trails. Choose the evidence that proves the result for the risk involved.

### Does buying a validated SaaS product remove the need for our own documentation?

No. Intended use determines what must be validated, and the regulated user remains accountable for vendor documentation under the draft Annex 11. You review and approve the vendor's package and document your own configuration and intended-use testing.

### Is GAMP 5 mandatory?

No. It's industry good practice that helps you justify a risk-based approach. The binding requirements come from regulations such as Annex 11, 21 CFR Part 11 and the applicable predicate rules.

## Sources

- [EU GMP Annex 11 (2011)](https://health.ec.europa.eu/document/download/8d305550-dd22-4dad-8463-2ddb4a1345f1_en?filename=annex11_01-2011_en.pdf)
- [EU draft Annex 11 (2025)](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [21 CFR Part 11, eCFR](https://www.ecfr.gov/on/2017-06-29/title-21/chapter-I/subchapter-A/part-11)
- [FDA Part 11 Scope and Application guidance](https://bee.oregonstate.edu/sites/agsci.oregonstate.edu/files/snic/21-cfr-part-11-electronic-records-electronic-signatures.pdf)
- [FDA Computer Software Assurance guidance (2026)](https://www.fda.gov/media/188844/download)
- [EMA Notice to sponsors on validation of computerised systems](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/notice-sponsors-validation-qualification-computerised-systems-used-clinical-trials_en.pdf)
- [PIC/S PI 011-3](https://picscheme.org/docview/3444)
- [ISPE, A GAMP Approach to Computerized System Life Cycle](https://ispe.org/pharmaceutical-engineering/january-february-2025/gampr-approach-computerized-system-life-cycle-and)
- [WHO TRS 1033 Annex 4](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)
- [Health Canada GUI-0050](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html)

## Recommended

- [CSV Documentation Best Practices for GxP Teams](https://blog.qualitum.ai/csv-documentation-best-practices)
- [Inspector Ready Annex 11 Compliance: Build Inspector Evidence With Automation](https://blog.qualitum.ai/annex-11-compliance)
- [CSA Test Documentation: What FDA Expects You to Record](https://blog.qualitum.ai/csa-test-documentation)
- [Inspection Readiness Dashboard: What to Build and Show](https://blog.qualitum.ai/inspection-readiness-dashboard)

## FAQ
### What documents are required for CSV?
No regulation prints a single fixed list. Annex 11 requires documentation covering the relevant life-cycle steps, justified by risk. In practice that means a plan, URS, risk assessment, specifications, protocols, executed results, deviations, traceability and a summary report.

### Do I need screenshots as test evidence?
Only where they're the best evidence. The draft Annex 11 mentions screen dumps where relevant, while FDA's 2026 CSA guidance prefers digital records such as system logs and audit trails. Choose the evidence that proves the result for the risk involved.

### Does buying a validated SaaS product remove the need for our own documentation?
No. Intended use determines what must be validated, and the regulated user remains accountable for vendor documentation under the draft Annex 11. You review and approve the vendor's package and document your own configuration and intended-use testing.

### Is GAMP 5 mandatory?
No. It's industry good practice that helps you justify a risk-based approach. The binding requirements come from regulations such as Annex 11, 21 CFR Part 11 and the applicable predicate rules.
