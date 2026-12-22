---
title: CSA Test Documentation: What FDA Expects You to Record
date: 2026-12-22
description: What a defensible CSA test record contains under FDA's 2026 guidance: scripted vs unscripted evidence, risk decisions, vendor testing, and audit readiness.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797762754254_Quality-specialist-records-a-machine-assurance-test.jpeg
coverAlt: Quality specialist records a machine assurance test
---

A CSA test record holds the intended use of the feature, the result of your risk analysis, a short description of what was tested, any issues and how they were resolved, a conclusion on acceptability, and who tested it and when. High-risk functions get scripted cases with per-case results. Everything else can be a one-page unscripted record. That is the shape [FDA's February 2026 guidance](https://www.fda.gov/media/188844/download) describes, and it is where most validation teams still over-document. Qualitum's platform is built so that each of those records is authored by agents, checked against ALCOA+ when it is written and again when it is reviewed, and signed by a human.

## TL;DR

- FDA's final Computer Software Assurance guidance (updated February 3, 2026) asks for enough evidence to show the software performs as intended for the identified risk, and no more.
- Unscripted tests need a summary record, not step-by-step scripts. Scripted cases are for high process risk features.
- FDA prefers digital records such as system logs and audit trails over screenshots and paper.
- Document the risk-based approach in the validation plan or test plan, and keep supplier evidence in the file.
- Qualitum authors and ALCOA+ checks these records, so the documentation load drops without losing traceability.

## Table of Contents

- [What the guidance changes about the test record](#what-the-guidance-changes-about-the-test-record)
- [Where the guidance applies today](#where-the-guidance-applies-today)
- [What a defensible record contains](#what-a-defensible-record-contains)
- [Unscripted testing: what to capture, and when screenshots are needed](#unscripted-testing-what-to-capture-and-when-screenshots-are-needed)
- [Documenting risk decisions for supplier, configured and custom software](#documenting-risk-decisions-for-supplier-configured-and-custom-software)
- [Keeping the record inspection-ready without bloating it](#keeping-the-record-inspection-ready-without-bloating-it)
- [Where Qualitum fits](#where-qualitum-fits)
- [Our view](#our-view)
- [FAQ](#faq)
- [Sources](#sources)

## What the guidance changes about the test record

Traditional CSV tends to produce a binder: every function scripted, every step screenshotted, every screenshot signed. FDLI describes the [typical split as 80% effort on documentation and testing and 20% on critical thinking](https://www.fdli.org/2023/05/advancing-the-transition-to-computer-software-assurance/), and CSA reverses it. ISPE's authors put the same idea as a reordering: [patient safety, product quality and data integrity come first](https://ispe.org/index.php/pharmaceutical-engineering/march-april-2024/computer-software-assurance-and-critical-thinking), and the documentation follows from that decision.

CSA does not remove documentation. It removes documentation that adds no assurance. SQA's technical article notes that [CSA and CSV coexist](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2024/Technical/2024-2_CVIC_CSA.aspx): CSA streamlines testing and the content of objective evidence inside your existing CSV program, and your people need training on when scripted or unscripted methods apply. For a deeper comparison of the two models, see our piece on [CSA vs CSV for validation teams](https://blog.qualitum.ai/csa-vs-csv).

## Where the guidance applies today

The final guidance, "Computer Software Assurance for Production and Quality Management System Software," is aimed at medical device production and quality system software under 21 CFR Part 820 and ISO 13485:2016. [FDA published the final version on February 3, 2026](https://www.fda.gov/media/188844/download), and a [JPMA summary of the regulatory timeline](https://www.jpma.or.jp/information/evaluation/results/allotment/nmeom8000000fgfb-att/EI_20260302_ereshb.pdf) places the first final text in September 2025 and the Part 820 QMSR effective date at February 2, 2026. The same summary records that the EU's Annex 11 on computerised systems was under revision in 2025, with the regulators' concept paper saying CSA would be considered.

The update grew the document from 25 to 41 pages. According to [SQA's 2026 analysis](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2026/Technical/2026-2_CSA.aspx), it added cloud definitions (IaaS, PaaS, SaaS), change management for production and QMS software, electronic records considerations and a SaaS life cycle example. It also extends CSA to AI/ML tools, bots, data analytics and automated workflows. Pharma teams working to GAMP 5 and Annex 11 will find the risk logic transfers, but check your own quality system's scope before relying on a medical device document.

## What a defensible record contains

FDA recommends that the record for an assurance activity include the following:

1. The intended use of the software feature, function or operation.
2. The result of the risk-based analysis.
3. A description of the assurance activities: the testing conducted, issues found (deviations, defects, failures) and a conclusion that declares acceptability, with resolution or a risk justification for each issue.
4. Who performed the testing or assessment, and when.
5. Review and approval, with signature and date of someone with signatory authority, when appropriate.

Where you write down the approach matters too. SQA advises putting the [risk-based testing approach in the validation plan or test plan](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2024/Technical/2024-2_CVIC_CSA.aspx), and deciding early whether you assess the system as a single unit or feature by feature. Feature-by-feature is slower to set up and is the only way to separate the high-risk functions from the rest. Our [VMP checklist for medical device CSV](https://blog.qualitum.ai/medical-device-csv) walks through that planning step.

The supporting documents that let you judge a system's impact are the ones you probably already have: requirements specifications, SOPs, supplier manuals, configuration and design specs, data flow diagrams, and your Part 11, Annex 11 and data integrity assessments. SQA says gaps found in them [go back into the risk assessment](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2024/Technical/2024-2_CVIC_CSA.aspx) as controls and mitigations. Our guide to an [inspection-ready CSV risk assessment](https://blog.qualitum.ai/csv-risk-assessment) covers how to write that part.

## Unscripted testing: what to capture, and when screenshots are needed

For scenario testing, error guessing and exploratory testing, FDA's Table 1 asks for the intended use, the risk analysis result, a summary of the features, functions, failure modes or objectives tested, the issues found, the conclusion and who tested and when. No step-by-step test plan is required.

The worked example in the guidance is a spreadsheet record on one page: objectives, pass or fail results, one deviation, the fix and the conclusion. That is the benchmark for a medium or low-risk feature. A tester who ran twelve scenarios and found one defect writes a page, not a forty-page protocol.

![One-page test record beside production test equipment](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797762864683_One-page-test-record-beside-production-test-equipment.jpeg)

On evidence, FDA recommends digital records such as system logs and audit trails [as opposed to paper documentation, screenshots, or duplicating results the software already retains](https://www.fda.gov/media/188844/download). Screenshots are not banned. They are simply not the default. Robust scripted cases with per-case results are reserved for high process risk features, where repeatability, traceability or auditability requirements apply.

The usual mistake is a team that adopts unscripted testing and then screenshots every action anyway, because the old SOP says so. Rewrite the SOP first, otherwise the auditor sees your procedure, not your intent.

### A worked case: a LIMS upgrade

Suppose a lab upgrades its LIMS. The vendor release adds a new report layout, changes the sample-login screen and modifies how results are calculated for one assay.

- The report layout is low risk. One exploratory session by a trained analyst, a summary record and a conclusion cover it.
- The sample-login change touches data entry. A short scenario test with the audit trail checked is proportionate.
- The calculation change affects reported results and so product quality. It gets scripted cases with expected and actual values for each, because you need to repeat and trace them.

The record for the first two items might be a single page each. The third is a protocol with executed results. The risk analysis that explains why the split is justified sits at the top of the file. Illustrative figures for a case like this are our own construction, not drawn from a source: the point is that effort follows risk.

## Documenting risk decisions for supplier, configured and custom software

Supplier testing counts as evidence when you have qualified the supplier. SQA lists what vendor evaluation can include: [on-site audits, accreditations and certifications, the supplier's development, quality assurance and cybersecurity practices, and data integrity controls](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2026/Technical/2026-2_CSA.aspx) such as access controls, audit trails, archiving and record retention. Keep that evaluation in the file, because it is the reason you can leave out-of-the-box functions lightly tested.

A workable pattern: out-of-the-box features rely on supplier evidence plus a light confirmation in your environment. Configured features get testing against your configuration. Custom code gets the deepest scrutiny, since no one else has tested it. In each case the record states the intended use, the risk level and why the chosen assurance matched it.

For SaaS, the guidance's life cycle example adds a record that summarizes the risk assessment of each vendor update and the assurance performed. That is the answer to the validation backlog FDLI calls [technical debt](https://www.fdli.org/2023/05/advancing-the-transition-to-computer-software-assurance/): companies fall behind on upgrades and run outdated, insufficiently validated systems. A per-release record, short and risk-ranked, keeps pace with the vendor.

## Keeping the record inspection-ready without bloating it

FDA says documentation need not include more evidence than necessary to show the software performs as intended for the identified risk. It also says the record should keep enough detail to be a baseline for later improvements or a reference if issues occur, with retention under ISO 13485 subclause 4.2.5.

Part 11 has a boundary worth knowing. SQA's reading is that a document required under Part 820 and kept electronically is [generally an electronic record under Part 11](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2026/Technical/2026-2_CSA.aspx), for example validation evidence that a system correctly automates checking materials before use. Routine activity logs of off-the-shelf software that you don't need as validation evidence are not predicate-rule records. Knowing which side a file falls on keeps you from locking down material that doesn't need it. Audit trail discipline is a theme well covered in [guidance on maintaining audit trails](https://tuskamind.com/post/how-to-maintain-audit-trails-for-hipaa-compliance) in another regulated setting, and the same principles of attributable, time-stamped, unalterable entries apply here. Our [Part 11 checklist](https://blog.qualitum.ai/part-11-compliance) turns this into inspection prep.

## Where Qualitum fits

The slow part of CSA is not the thinking. It is turning decisions into consistent records across dozens of systems. Qualitum's platform has agents author the validation lifecycle documents (URS, FS, DQ, IQ, OQ, PQ, CSV/CSA, risk assessments) and keeps a live traceability matrix. Every record is ALCOA+ checked at write-time and review-time, and human signatures stay authoritative. It is deployed privately inside your infrastructure, with zero data egress. Our customers see over 70% time savings in authoring.

If you want to see the document side, the [AI Drafting Agent](https://qualitum.ai/agents/drafting) produces IQ/OQ/PQ and test specs in your templates, and [executed protocol and evidence review](https://qualitum.ai/use-cases/evidence-review) checks every executed test before QA sees it. The [Validate·AI and Operate·AI platform](https://qualitum.ai/platform) covers the lifecycle, and the engagement starts with a paid pilot.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

For the wider picture, read our [CSV to CSA transition playbook](https://blog.qualitum.ai/csv-to-csa) and the piece on [audit-ready automated validation documents](https://blog.qualitum.ai/automated-validation-documents).

## Our view

> We think the real shift in CSA is who gets to spend time on what. A validation engineer's hours should go to deciding what could hurt a patient, not to pasting screenshots into a template.
>
> That is why we built Qualitum around agents that draft the record, check it against ALCOA+ as it is written and again as it is reviewed, and hand it to a person who signs. The human stays in charge of the risk call. The agents carry the paperwork.
>
> We also think private deployment matters. Validation evidence is some of the most sensitive material a regulated company holds, so ours runs inside your infrastructure with no data leaving it.
>
> *Matt*

## FAQ

### Do I still need screenshots under CSA?

Not by default. FDA recommends system logs, audit trails and other software-generated records over screenshots or duplicated results. Use them where a high-risk feature needs repeatable, traceable proof.

### Who has to sign a CSA test record?

FDA recommends review and approval, with signature and date from someone with signatory authority, when appropriate. The record should also name who performed the testing and when.

### Does CSA replace CSV?

No. SQA describes the two as coexisting, with CSA streamlining testing and evidence inside the CSV program. Your validation plan should say where the risk-based approach applies.

### Does the guidance cover AI and automated workflows?

Yes. SQA reports that the February 2026 guidance explicitly extends CSA to AI/ML tools, bots, data analytics and automated workflows, and brings cloud-hosted quality record systems into scope.

## Sources

- [FDA, Computer Software Assurance for Production and Quality Management System Software (2026)](https://www.fda.gov/media/188844/download)
- [SQA Technical Article 2024-2, CVIC-CSA](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2024/Technical/2024-2_CVIC_CSA.aspx)
- [SQA Technical Article 2026-2, CSA](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2026/Technical/2026-2_CSA.aspx)
- [ISPE Pharmaceutical Engineering, Computer Software Assurance and Critical Thinking (2024)](https://ispe.org/index.php/pharmaceutical-engineering/march-april-2024/computer-software-assurance-and-critical-thinking)
- [FDLI, Advancing the Transition to Computer Software Assurance (2023)](https://www.fdli.org/2023/05/advancing-the-transition-to-computer-software-assurance/)
- [JPMA, regulatory requirements for electronic information (March 2026)](https://www.jpma.or.jp/information/evaluation/results/allotment/nmeom8000000fgfb-att/EI_20260302_ereshb.pdf)
- [How to Maintain Audit Trails for HIPAA Compliance](https://tuskamind.com/post/how-to-maintain-audit-trails-for-hipaa-compliance)

## Recommended

- [CSV to CSA: The FDA Transition Playbook for QA Teams](https://blog.qualitum.ai/csv-to-csa)
- [2026 FDA CSA: Audit-Ready Automated Validation Documents for Pharma QA](https://blog.qualitum.ai/automated-validation-documents)
- [CSV Deliverables List: What a GxP System Needs, URS to VSR](https://blog.qualitum.ai/csv-deliverables-list)
- [Make CSA Guidance Inspection Ready for QA and Regulatory Teams](https://blog.qualitum.ai/csa-guidance)

## FAQ
### Do I still need screenshots under CSA?
Not by default. FDA recommends system logs, audit trails and other software-generated records over screenshots or duplicated results. Use them where a high-risk feature needs repeatable, traceable proof.

### Who has to sign a CSA test record?
FDA recommends review and approval, with signature and date from someone with signatory authority, when appropriate. The record should also name who performed the testing and when.

### Does CSA replace CSV?
No. SQA describes the two as coexisting, with CSA streamlining testing and evidence inside the CSV program. Your validation plan should say where the risk-based approach applies.

### Does the guidance cover AI and automated workflows?
Yes. SQA reports that the February 2026 guidance explicitly extends CSA to AI/ML tools, bots, data analytics and automated workflows, and brings cloud-hosted quality record systems into scope.
