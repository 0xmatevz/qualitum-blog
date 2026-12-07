---
title: Biotech Validation Requirements: What Regulators Expect
date: 2026-12-07
description: Biotech validation requirements from FDA, EMA and WHO: lifecycle stages, IQ/OQ/PQ, cleaning, methods, computerized systems and the evidence auditors expect.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1796443318246_Stainless-bioreactors-in-a-biotech-production-suite.jpeg
coverAlt: Stainless bioreactors in a biotech production suite
---

Biotech validation requirements come down to one idea shared by FDA, EMA and WHO: you must show, with documented and traceable evidence, that facilities, equipment, methods, computerized systems and processes do what they are meant to do, and keep showing it for the life of the product. The qualification work is rarely what slows teams down. Writing, cross-checking and reviewing the paperwork is, and that is where most of a validation cycle goes. We built Qualitum to take that authoring and review load off validation teams, so this guide covers what the rules ask for and where the documentation effort sits.

## TL;DR

- Process validation is a lifecycle, not an event: design, qualification (including process performance qualification, PPQ), then continued verification, under both FDA and EMA guidance.
- Equipment follows URS, DQ, FAT, SAT, IQ, OQ and PQ in order, with each stage complete before the next begins, and scope set by quality risk management.
- Cleaning, analytical methods and computerized systems each have their own validation expectations, and methods must be ready before the work that depends on them.
- Protocols need predefined acceptance criteria and approval before execution; reports need traceable data, deviations and a clear conclusion.
- Annex 15 is being revised, so build a validation record you can re-map to new text.

## Table of Contents

- [The lifecycle that all the guidance shares](#the-lifecycle-that-all-the-guidance-shares)
- [Equipment and facility qualification: IQ, OQ, PQ in order](#equipment-and-facility-qualification-iq-oq-pq-in-order)
- [Process validation and the three-batch question](#process-validation-and-the-three-batch-question)
- [Cleaning validation, analytical methods and computerized systems](#cleaning-validation-analytical-methods-and-computerized-systems)
- [The evidence auditors ask to see](#the-evidence-auditors-ask-to-see)
- [Requirements differ by jurisdiction, and they are moving](#requirements-differ-by-jurisdiction-and-they-are-moving)
- [Where validation time goes, and how we approach it](#where-validation-time-goes-and-how-we-approach-it)
- [Start with a pilot](#start-with-a-pilot)
- [FAQ](#faq)
- [Sources](#sources)

## The lifecycle that all the guidance shares

FDA's 2011 guidance, [Process Validation: General Principles and Practices](https://www.fda.gov/files/drugs/published/Process-Validation--General-Principles-and-Practices.pdf), defines three stages. Stage 1 is process design. Stage 2 is process qualification, which covers facility and equipment qualification plus PPQ. Stage 3 is continued process verification. The guidance asks for a written PPQ protocol that specifies manufacturing conditions, controls, testing, expected outcomes, sampling plan and acceptance criteria.

![Three stages of FDA process validation](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796443362711_Three-stages-of-FDA-process-validation.jpeg)

The EU takes the same view for biologics. The EMA's [guideline on process validation for biotechnology-derived active substances](https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-process-validation-manufacture-biotechnology-derived-active-substances-and-data-be-provided-regulatory-submission_en.pdf) says validation should not be treated as a one-time event. It links product and process development, validation of the commercial process and maintenance of a state of control in routine production. Documented prior knowledge and risk assessment help you pick the material attributes and process parameters that can affect critical quality attributes.

WHO uses the same logic for equipment and systems. [WHO TRS 1019 Annex 3](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1019-annex3-gmp-validation.pdf) says validation incorporates qualification, applies over the life cycle of a product, process, method, system, equipment or utility, and that quality risk management (QRM, a structured way to rank risks and size the work to them) should determine the need, scope and extent. Ongoing review should confirm the validated state is maintained.

For biologics there is a specific reason to be thorough. [WHO Annex 2 on biological products](https://www.who.int/docs/default-source/biologicals/gmp/annex-2-who-good-manufacturing-practices-for-biological-products.pdf) names biological processes, handling of live materials and campaign-based production as the main reasons process and cleaning validation matter. It lists the critical steps in scope: inoculation, multiplication, fermentation, cell disruption, inactivation, purification, virus removal, removal of toxic additives, filtration, formulation and aseptic filling. Parameters such as addition sequences, mixing speeds, time and temperature controls, light exposure and containment are part of what you define.

If your product is a licensed biologic in the US, timing matters too. FDA's [Quick-Start Guide to Biologics Manufacturing](https://www.fda.gov/media/170955/download) states that PPQ studies must be done before the BLA is submitted, PPQ data belong in the application, and the facility must be ready for inspection at submission. That pushes validation evidence onto the critical path of your filing.

## Equipment and facility qualification: IQ, OQ, PQ in order

WHO Annex 3 sets the normal sequence: user requirement specification (URS), design qualification (DQ), factory acceptance test (FAT), site acceptance test (SAT), installation qualification (IQ), operational qualification (OQ) and performance qualification (PQ). One stage is completed before the next starts. Major equipment and critical utilities may need the full chain; simpler items need less, which is where your risk assessment earns its keep.

The three qualifications mean this:

1. IQ is documented verification that the installation was appropriately selected and correctly installed against specification.
2. OQ is documented verification that the system operates as intended across all anticipated operating ranges.
3. PQ is documented verification that the equipment performs consistently and reproducibly within defined specifications in the production environment.

Teams often confuse qualification and validation. Qualification applies to the equipment and systems; validation applies to the process, method or cleaning procedure that runs on them. Our guide to [qualification versus validation](https://blog.qualitum.ai/qualification-vs-validation) goes through the boundary in practice.

Where teams lose time is the document chain. A URS drives a DQ, which drives protocols, which drive executed tests, and every requirement has to trace to a test and a result. When a requirement changes late, someone has to find every downstream document it touches. Our [AI Drafting Agent](https://qualitum.ai/agents/drafting) produces IQ/OQ/PQ and test specs in your templates, and the [AI Trace Agent](https://qualitum.ai/agents/trace) keeps a live trace graph that flags every change, so the matrix is not rebuilt by hand before an audit.

## Process validation and the three-batch question

Many teams ask why three batches. The number is a convention, not a rule. The proposed revision of EU Annex 15, as circulated in [Volume 4 draft text](https://health.ec.europa.eu/system/files/2016-11/lithuania_ministry_of_health_0.pdf), says batch and sample numbers should rest on quality risk management and that each manufacturer must justify the number needed to show consistent quality. It generally considers three consecutive batches under routine conditions acceptable, while allowing a justified alternative based on standard methods and on similar products or processes at the site.

The EMA biotech guideline lists what drives the number: process complexity, variability, the amount of experimental data and process knowledge, and the frequency and causes of deviations and batch failure. It adds that continuous process verification using process analytical technology and multivariate statistical process control can support accepting fewer batches.

Sampling follows the same logic. FDA expects PPQ sampling to be more extensive than routine production, with enough samples to give statistical confidence in quality within and between batches. The confidence level can be set by risk analysis for the attribute being examined. So your justification should be written down in the protocol before execution, not reconstructed in the report.

One practical rule from the FDA guidance: Stage 2 and Stage 3 studies must conform to CGMP and be approved by the quality unit, any departure from the PPQ protocol has to be justified and approved before it is implemented, and the PPQ report must state a clear conclusion on whether the process is in a state of control.

## Cleaning validation, analytical methods and computerized systems

### Cleaning validation

WHO Annex 3 requires at least three consecutive applications of the cleaning procedure to be performed and shown successful, with protocols formally approved by the quality unit. It also says analytical methods should be validated before cleaning validation is performed. In multiproduct biotech suites, where the same equipment runs different campaigns, the worst-case product and residue limits you pick are what an inspector will probe. Our [three-phase risk-based cleaning validation strategy](https://blog.qualitum.ai/cleaning-validation-strategy) lays out one way to structure it, and [cleaning validation in Validate·AI](https://qualitum.ai/platform/validate-ai/cleaning) is where we handle that work on the platform.

### Analytical methods

FDA's [analytical procedures and methods validation guidance](https://www.fda.gov/files/drugs/published/Analytical-Procedures-and-Methods-Validation-for-Drugs-and-Biologics.pdf) says each BLA must include analytical procedures showing the product meets standards of identity, quality, safety, purity and potency. Validation data should come from a sponsor-approved protocol with predetermined, justified acceptance criteria, using qualified instrumentation. Compendial methods are verified rather than validated.

WHO Annex 3 lists the performance characteristics to consider: precision, linearity, selectivity, detection and quantitation limits, recovery and reproducibility. The [biomanufacturing.org validation chapter](https://biomanufacturing.org/uploads/attachments/jwt7452oojnuxhtzb3ty3cmg-4-chapter-4-updated.pdf) adds the sequencing point that trips up schedules: instruments are qualified before method validation, and bulk-release and in-process assays must be fully validated before PPQ can start. All assays that generate process validation data need to be qualified for intended use at minimum.

For cell and gene therapy, FDA's [May 2026 CMC flexibilities guidance](https://www.fda.gov/media/192321/download) says it does not set a minimum number of lots for release-test method validation, may accept a single representative lot when scientifically supported, and may allow platform analytical procedures to reduce the burden during clinical development.

### Computerized systems

The bioprocess control layer, LIMS, SCADA and electronic batch records are all in scope. [21 CFR 11.10(a)](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11/subpart-B/section-11.10) requires validation of systems to ensure accuracy, reliability, consistent intended performance, and the ability to discern invalid or altered records. WHO Annex 3 expects an approved protocol and report before routine use. If you run a laboratory or plant system, our lifecycle guides for [LIMS](https://blog.qualitum.ai/lims-validation-pharma) and [SCADA](https://blog.qualitum.ai/scada-validation-pharma) show the typical evidence set.

## The evidence auditors ask to see

WHO Annex 3 spells out what a protocol contains: objective and scope, responsible personnel, the processes or parameters, sampling, testing and monitoring requirements, predetermined acceptance criteria, and how change control and deviations are handled. Protocols are approved before use. Reports reference the protocol and the risk assessment, include the data, any changes and deviations with traceability, compare results with acceptance criteria, and state whether validation succeeded.

Two records outlast the project. WHO Annex 2 requires manufacturing batch records to be kept for at least one year after the batch expiry date and be readily retrievable for inspection, and it requires documentation of the source, origin, supply chain, manufacture and controls of starting materials.

In practice, inspectors find problems in the joints between documents: an acceptance criterion in the protocol that differs from the report, a deviation closed without a link to the affected test, a change made after approval with no re-assessment. Change control is where that happens most, and our six-step guide to [inspector-ready validation change control](https://blog.qualitum.ai/validation-change-control) covers it. For data integrity, the ALCOA+ principles (attributable, legible, contemporaneous, original, accurate, plus complete, consistent, enduring and available) apply to every record. In Qualitum, every record is ALCOA+ checked at write-time and at review-time, and human signatures remain authoritative.

If you want a view of how the common problems look across a biotech validation program, see [biotech validation challenges and how teams solve them](https://blog.qualitum.ai/biotech-validation-challenges).

## Requirements differ by jurisdiction, and they are moving

A program that serves FDA, EMA and WHO-aligned markets has to reconcile the text of each. The core expectations overlap heavily, but the document names, the stage names and the emphasis differ. Our [global GxP requirements overview](https://blog.qualitum.ai/global-gxp-requirements) maps what applies where.

The text is also changing. The EMA and PIC/S joint drafting group published a [concept paper on revising Annex 15 on qualification and validation](https://picscheme.org/en/news/concept-paper-on-the-revision-of-eu-pics-gmp-annex-15-qualif) in February 2026. ISPE's [regulatory comments page](https://ispe.org/initiatives/regulatory/commenting/ispe) also tracks the European Commission consultations on EudraLex Volume 4, including Chapter 22, Annex 11 and Chapter 4. Final wording will matter more than the concept papers, so watch for the formal drafts.

If you also develop devices, such as combination products or diagnostics, the US pathway has its own validation expectations alongside these; a primer on [what 510(k) clearance means](https://neoconceptsinc.com/blog/microneedling-510k) shows how a clearance sits on top of the quality system work.

## Where validation time goes, and how we approach it

The requirements above are not unusually complicated. A URS, a risk assessment, three qualification stages, a PPQ protocol, a report: each is manageable. The cost comes from authoring each document in your template, cross-referencing it to the others, reviewing executed evidence line by line, and doing all of it again when something changes. That is the quiet tax on a validation team, and it hits hardest just before an inspection, when everything becomes a fire drill.

This is the part Qualitum automates. Validate·AI drafts and manages the validation lifecycle (URS, FS, DQ, IQ, OQ, PQ, CSV/CSA, cleaning and sterilization validation, risk assessment), keeps a live traceability matrix, and handles deviations and CAPA. Teams that need first drafts can start from [requirements drafting](https://qualitum.ai/use-cases/drafting), and reviewers can use [executed protocol and evidence review](https://qualitum.ai/use-cases/evidence-review) so that every executed test is reviewed before QA sees it. The [AI Gap Agent](https://qualitum.ai/agents/gap) looks for gaps before the auditor does.

The platform is deployed privately inside your infrastructure, with zero data egress, customer-managed encryption and an LLM-agnostic design, and it integrates with major quality management systems. Our measured claim is more than 70% time savings in authoring. For the broader method, see our piece on [pharma validation automation with agentic ALCOA+ checks](https://blog.qualitum.ai/pharma-validation-automation).

> ## Our view
>
> We think validation is mostly a documentation problem wearing a science costume. The science is settled: define what the process or system must do, test it against predefined criteria, and keep proving it. What consumes the calendar is the authoring and checking, and that work is where regulated teams are most exposed to inconsistency.
>
> That is why we put agents on the lifecycle and keep people in charge of decisions. Every record is ALCOA+ checked when it is written and again when it is reviewed, and the human signature stays authoritative. An inspector gets traceable, defensible evidence, and your engineers spend their hours on risk judgments and execution instead of formatting and reconciling.
>
> We also believe the platform belongs inside your walls. A private, validated deployment with no data leaving your infrastructure is the only arrangement we would want for GxP records.
>
> &nbsp;
>
> *Matt*

## Start with a pilot

If you are planning qualification or process validation work this year, the practical way to see the effect is to run one system or one protocol set through Qualitum. Our [pilot](https://qualitum.ai) is the entry point, and enterprise rollouts follow it on annual agreements priced by the number of agentic systems activated, not by seat. Details of the platform are on the [Validate·AI and Operate·AI page](https://qualitum.ai/platform).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

## FAQ

### What are the main types of validation in biotech manufacturing?

Process validation, equipment and facility qualification, cleaning validation, analytical method validation and computerized system validation. WHO Annex 3 covers all of them, with appendices for cleaning, methods and computerized systems. Sterilization validation applies where sterility is claimed, and our [sterilization validation lifecycle guide](https://blog.qualitum.ai/sterilization-validation) covers it.

### Does FDA require three batches for process validation?

FDA's 2011 guidance does not set a fixed number. It asks for enough PPQ batches and samples to give statistical confidence, justified by risk and process knowledge. The three-batch figure is the common starting point in EU guidance, with a justified alternative allowed.

### What is the difference between IQ, OQ and PQ?

IQ confirms correct installation against specification. OQ confirms the system operates as intended across its anticipated operating ranges. PQ confirms it performs consistently within specification in the production environment, and each stage is completed before the next begins.

### Are computerized systems in biotech subject to validation?

Yes. 21 CFR 11.10(a) requires validation of systems used for electronic records, and WHO Annex 3 expects an approved protocol and report before routine use. Risk assessment sets how deep the testing goes.

## Sources

- [FDA, Process Validation: General Principles and Practices (2011)](https://www.fda.gov/files/drugs/published/Process-Validation--General-Principles-and-Practices.pdf)
- [EMA, Guideline on process validation for biotechnology-derived active substances](https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-process-validation-manufacture-biotechnology-derived-active-substances-and-data-be-provided-regulatory-submission_en.pdf)
- [WHO TRS 1019, Annex 3](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1019-annex3-gmp-validation.pdf)
- [WHO GMP for biological products, Annex 2](https://www.who.int/docs/default-source/biologicals/gmp/annex-2-who-good-manufacturing-practices-for-biological-products.pdf)
- [FDA, A Quick-Start Guide to Biologics Manufacturing](https://www.fda.gov/media/170955/download)
- [EU GMP Volume 4, proposed Annex 15 text](https://health.ec.europa.eu/system/files/2016-11/lithuania_ministry_of_health_0.pdf)
- [FDA, Analytical Procedures and Methods Validation for Drugs and Biologics](https://www.fda.gov/files/drugs/published/Analytical-Procedures-and-Methods-Validation-for-Drugs-and-Biologics.pdf)
- [biomanufacturing.org, Validation chapter](https://biomanufacturing.org/uploads/attachments/jwt7452oojnuxhtzb3ty3cmg-4-chapter-4-updated.pdf)
- [FDA, CMC flexibilities for cellular and gene therapy products (2026)](https://www.fda.gov/media/192321/download)
- [eCFR, 21 CFR 11.10](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11/subpart-B/section-11.10)
- [PIC/S, Concept paper on revision of Annex 15](https://picscheme.org/en/news/concept-paper-on-the-revision-of-eu-pics-gmp-annex-15-qualif)
- [ISPE, Regulatory comments](https://ispe.org/initiatives/regulatory/commenting/ispe)
- [NEOConcepts, Microneedling 510(k)](https://neoconceptsinc.com/blog/microneedling-510k)

## Recommended

- [Biotech Validation Challenges and How Teams Solve Them](https://blog.qualitum.ai/biotech-validation-challenges)
- [FDA CSA LIMS Validation for Pharma: ALCOA+ Proof, Cut Authoring 70%](https://blog.qualitum.ai/lims-validation-pharma)
- [Global GxP Requirements: What Applies Where and How to Prove It](https://blog.qualitum.ai/global-gxp-requirements)
- [Qualification vs Validation: A Practical Guide for Pharma QA](https://blog.qualitum.ai/qualification-vs-validation)

## FAQ
### What are the main types of validation in biotech manufacturing?
Process validation, equipment and facility qualification, cleaning validation, analytical method validation and computerized system validation. WHO Annex 3 covers all of them, with appendices for cleaning, methods and computerized systems. Sterilization validation applies where sterility is claimed, and our sterilization validation lifecycle guide covers it.

### Does FDA require three batches for process validation?
FDA's 2011 guidance does not set a fixed number. It asks for enough PPQ batches and samples to give statistical confidence, justified by risk and process knowledge. The three-batch figure is the common starting point in EU guidance, with a justified alternative allowed.

### What is the difference between IQ, OQ and PQ?
IQ confirms correct installation against specification. OQ confirms the system operates as intended across its anticipated operating ranges. PQ confirms it performs consistently within specification in the production environment, and each stage is completed before the next begins.

### Are computerized systems in biotech subject to validation?
Yes. 21 CFR 11.10(a) requires validation of systems used for electronic records, and WHO Annex 3 expects an approved protocol and report before routine use. Risk assessment sets how deep the testing goes.
