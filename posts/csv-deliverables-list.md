---
title: CSV Deliverables List: What a GxP System Needs, URS to VSR
date: 2026-12-17
description: A working CSV deliverables list for GxP systems: what each document must contain, the order to approve it in, and how to keep it current after changes.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797363111548_Validation-binders-beside-a-pharmaceutical-packaging-line.jpeg
coverAlt: Validation binders beside a pharmaceutical packaging line
---

A CSV deliverables list is the set of controlled documents and records that proves a computerized system does what its intended use requires, before it touches a regulated process and for as long as it stays in service. The list is not fixed. Intended use, risk, system complexity and what the supplier already gives you decide how much sits on it, and every item has to be traceable to the one before. Qualitum's agents author and check these records so your team reviews and signs them instead of typing them.

## TL;DR

- The core set runs from validation plan and URS through specifications, risk assessment, supplier assessment, test protocols and executed evidence, to a validation report and operating procedures.
- Depth is a risk decision. [EU GMP Part II](https://health.ec.europa.eu/document/download/bd537ccf-9271-4230-bca1-2d8cb655fd83_en?filename=2014-08_gmp_part1.pdf) ties the scope of validation to the application's diversity, complexity and criticality.
- You stay accountable for vendor-supplied documents, so each one needs your review and approval.
- The list doesn't end at go-live: change control, periodic review and traceability upkeep keep it valid.
- Records written at execution time and checked against ALCOA+ are what an inspector wants to see.

## Table of Contents

- [What belongs on the list](#what-belongs-on-the-list)
- [Scale the list to the system](#scale-the-list-to-the-system)
- [What the FDA's CSA guidance asks you to record](#what-the-fdas-csa-guidance-asks-you-to-record)
- [Sequence, approval and sign-off](#sequence-approval-and-sign-off)
- [Vendor documents and what you still own](#vendor-documents-and-what-you-still-own)
- [Keeping the list alive after go-live](#keeping-the-list-alive-after-go-live)
- [Perspective](#perspective)
- [Where Qualitum fits](#where-qualitum-fits)
- [FAQ](#faq)
- [Sources](#sources)

## What belongs on the list

CSV means computer system validation, the [documented assurance](https://pmc.ncbi.nlm.nih.gov/articles/PMC11416705/) that a computer-based system produces data that meets predefined requirements, across a lifecycle that runs from planning to modification and periodic review. The deliverables are the paper (or digital) trail of that assurance.

Regulators describe the content in slightly different words, but the sets overlap heavily. Health Canada's [Annex 11 guidance](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html) expects validation documents to cover the relevant lifecycle steps, with change-control records, deviation reports, an up-to-date system inventory, a risk-based URS, a supplier assessment, evidence of test methods and scenarios, and checks that migrated data keep their value and meaning. Japan's pharma manufacturers' association lists the [core document set](https://www.jpma.or.jp/information/evaluation/results/allotment/tcjmdm0000000zeg-att/EI_20240404_csvvender.pdf) as URS, validation plan and report, functional specification, configuration specification, test documents, traceability matrix, operating procedures, risk assessment and change management records.

Put together, a working list looks like this:

| Phase | Deliverable | What it must show |
|---|---|---|
| Planning | Validation plan (VP) / validation master plan reference | Scope, roles, strategy, acceptance criteria, schedule, change and deviation handling |
| Planning | System inventory entry and GxP impact assessment | Why the system is in scope and its category |
| Specification | User requirements specification (URS) | Intended use, written so each requirement can be tested |
| Specification | Functional specification (FS) and configuration specification (CS) | How the system meets each requirement, and how it is set up |
| Risk and supplier | Risk assessment | Which functions affect product quality, patient safety or data integrity |
| Risk and supplier | Supplier assessment and vendor documentation review | What the vendor tested and what you rely on |
| Testing | Test protocols (IQ, OQ, PQ, or an assurance plan under CSA) | Pre-approved cases with expected results |
| Execution | Executed scripts, deviations, defect log | Actual results, who ran them and when |
| Traceability | Traceability matrix | Requirement to specification to test, both directions |
| Closure | Validation summary report (VSR) | Conclusion on fitness for intended use, open issues, release decision |
| Operation | SOPs, user manuals, training records, backup/restore and security procedures | How the system is run in a controlled way |
| Maintenance | Change control records, periodic review reports, retirement report | The system stays validated |

That is the full set for a higher-risk system, such as a LIMS, MES or a batch-record platform. A low-risk, off-the-shelf tool might need a short assurance record and nothing more.

## Scale the list to the system

The common mistake is to run one template for every system. EU GMP Part II says validation depth and scope should depend on [diversity, complexity and criticality](https://health.ec.europa.eu/document/download/bd537ccf-9271-4230-bca1-2d8cb655fd83_en?filename=2014-08_gmp_part1.pdf). The Swiss AGIT guidance for GLP systems says high-risk aspects should be [challenged more thoroughly](https://www.anmeldestelle.admin.ch/dam/en/sd-web/J4vLWuiKpaQY/2025_Good%20Laboratory%20Practice%20(GLP)%20AGIT%20%E2%80%93%20Validation%20of%20Computerised%20Systems%20V4.0.pdf) in OQ and PQ than lower-risk aspects.

A worked case. A configurable stability-data system that calculates shelf-life results sits at the top of the range: full URS, FS and CS, a documented risk assessment, a supplier audit, scripted OQ and PQ on the calculation and audit-trail functions, a traceability matrix, and a VSR. A cloud scheduling tool used to book instrument time needs an intended-use statement, a short risk note, vendor evidence and a brief test record. The first can run to hundreds of test steps. The second may be a few pages.

GAMP 5 Second Edition, published in July 2022, frames this as a [risk-based approach](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571) covering planning, specification and configuration, verification, reporting and release, operation and retirement, and it supports iterative and incremental methods. If you want a fuller walk-through, our [GAMP 5 validation guide](https://blog.qualitum.ai/gamp-5-validation) goes through the categories, and [CSA vs CSV](https://blog.qualitum.ai/csa-vs-csv) covers how assurance records differ from scripted protocols. Our [CSV risk assessment guide](https://blog.qualitum.ai/csv-risk-assessment) covers the step that decides how heavy everything downstream gets.

![Scale the list to the system](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797363160041_Scale-the-list-to-the-system.jpeg)

## What the FDA's CSA guidance asks you to record

For software used in medical-device production or the quality system, FDA's final Computer Software Assurance guidance of [24 September 2025](https://www.medicaldevicenews.eu/files/us-fda-computer-software-assurance-production-quality-system-software-68ee2ba987a02e293d850452.pdf) frames assurance as risk-based and aimed at keeping the validated state across the software lifecycle. It recommends a record with the intended use, the risk analysis, a description of the testing, issues found and how they were resolved, a conclusion, who did the work and when, and review and approval where appropriate. Evidence does not need to exceed what the identified risk calls for.

The [FDA document](https://www.fda.gov/media/188844/download) also prefers digital records such as system logs and audit trails over paper documentation or screenshots. That changes the deliverables list in practice: the executed-evidence line is increasingly a set of system-generated records, and the question for your team becomes whether those records are complete, attributable and reviewable. Our [medical device CSV checklist](https://blog.qualitum.ai/medical-device-csv) lists the items QA leads should have in a validation master plan under CSA.

## Sequence, approval and sign-off

Order matters as much as content, because an inspector checks that approvals precede execution. Japan's MHLW guideline (Notification No. 1021-11, October 2010) lays out a [clear sequence](https://www.pmda.go.jp/files/000153231.pdf): a validation plan, then plans and reports for design, installation, operational and performance qualification, and finally an overall validation report. It lets OQ be omitted when identical to PQ and allows FAT and SAT results to be cited.

The EMA's clinical-trials guideline is more specific on approvals. Under [EMA/INS/GCP/112288/2023](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf), validation activities are planned, documented and approved. Test cases are pre-approved and include the software version, prerequisites, steps, expected results and documented actual results with evidence. The validation report, with all open deviations and known issues at release, is approved by the responsible party before the system goes into production. The Swiss AGIT guidance adds that the plan is approved before testing and that scripts are version-controlled and approved before execution.

The [Annex 11 text](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) says qualification and validation should be completed and reported before approval and use, test cases should trace to requirements, and conditional approval should be stated in the validation report. Documents should also be uniquely identifiable, kept up to date, and [approved, signed and dated](https://health.ec.europa.eu/document/download/fa336a6e-753b-46fc-b53b-9178bacd8878_en?filename=mp_vol4_chap4_consultation_guideline_en.pdf) by appropriate, authorized personnel.

In a typical project that gives you this approval order:

1. Validation plan and URS approved first.
2. Risk assessment and supplier assessment closed, since they set test depth.
3. FS, CS and test protocols approved before any execution.
4. Execution with deviations logged as they happen.
5. Traceability matrix reconciled, then the validation report approved.
6. SOPs and training complete before release to production.

The step that slips is usually the third. Protocols executed before final approval give you findings that can't be defended. This is also where Qualitum's multi-agent platform takes work off your hands: its agents author the URS-to-PQ documents and keep a live traceability matrix, with every record ALCOA+ checked at write-time and review-time, while human signatures stay authoritative. Our [seven-phase CSV lifecycle](https://blog.qualitum.ai/csv-lifecycle) article maps these phases in more detail.

## Vendor documents and what you still own

Supplier packages shorten the list, but they don't transfer the accountability. The Annex 11 guideline says the regulated user is [fully accountable](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) for validation documentation even when a vendor or internal IT provides it, and should review and authorize it, asking whether it covers the implemented version. Japan's vendor guidance says a vendor should provide at minimum the FS, CS, test documents other than UAT, the traceability matrix other than UAT, and manuals and procedures. What remains with you is the URS, the risk assessment, UAT or PQ on your own configuration and process, and the report.

For clinical systems the same logic applies across languages and sites. When trial documentation and vendor packages cross borders, controlled [clinical trial translation](https://wordsbyme.hu/post/clinical-trial-translation) of the documents is part of keeping them reviewable by the people who must approve them.

The EMA guideline adds a point for SaaS: when a vendor releases new versions at short notice, you evaluate the vendor's pre-release validation process and strengthen your own periodic review and change control. New functions shouldn't be used until they are validated or the vendor's documentation has been reviewed and assessed. Our [validated SaaS deployment guide](https://blog.qualitum.ai/validated-saas-deployment) shows a 30 to 90 day plan for this.

![Vendor documents and what you still own](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797363196176_Vendor-documents-and-what-you-still-own.jpeg)

## Keeping the list alive after go-live

The revised Annex 11 text says changes run under defined procedures, with significant changes that could affect product quality, patient safety or data integrity [re-qualified and re-validated](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en). Requirements stay maintained for the whole lifecycle, and risk-based periodic reviews check that the validated state holds and that changes show up in the documentation.

The [periodic review section](https://picscheme.org/docview/9714) of Annex 11 (14.1 to 14.3) lists what to cover: changes to hardware, software, configuration and documentation, follow-up on audit trail reviews, incidents, backup and restore adequacy, archival, and regulatory changes. Frequency is justified by risk, and a final review closes out the system when it leaves service. Traceability between requirements, design specifications and test cases must be maintained, not rebuilt at the next audit.

This is where manual document sets decay. A spreadsheet matrix gets updated for the big release and not the patch, and three years later the URS no longer describes the system. A live matrix removes that failure.

## Perspective

> Most validation teams we talk about in this field don't lack a deliverables list. They lack the hours to author it, keep it traceable and review every record for data integrity before the inspector does.
>
> Our view is that the list should be generated, checked and kept current by agents, with people holding the signatures. That is how Qualitum is built: every record is ALCOA+ checked at write-time and review-time, the traceability matrix is live, and the platform deploys privately in your infrastructure with zero data egress, so QA and InfoSec can sign off the approach.
>
> The result we design for is over 70% less authoring time and a faster CSV cycle, without loosening the evidence an inspector expects.
>
> *Matt*

## Where Qualitum fits

Validate·AI covers the lifecycle from URS to PQ, including CSV/CSA, risk assessment, protocol authoring and audit trails, and Operate·AI supports the system once it is live, including deviation and CAPA handling. Both are described on the [platform page](https://qualitum.ai/platform), and the [life sciences page](https://qualitum.ai/industries/life-sciences) shows how agentic CSV and CQV work from URS to PQ. Contracts follow the number of agentic systems activated, and begin with a paid pilot.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

If you want to see how the platform handles your own list, start from the [pilot](https://qualitum.ai). For automated document generation under CSA, see our article on [audit-ready automated validation documents](https://blog.qualitum.ai/automated-validation-documents).

## FAQ

### How many deliverables does a CSV project need?

There is no fixed number. A full set for a high-risk GxP system runs to around two dozen documents, from validation plan to report, plus operating procedures. Lower-risk systems need fewer, and the risk assessment documents why.

### Can I use the vendor's documents instead of writing my own?

You can rely on them for what the vendor tested, once you've reviewed them against your implemented version. Annex 11 keeps accountability with you, so the URS, risk assessment, your own configuration testing and the final report remain yours.

### Do CSA and CSV need different deliverables?

The underlying records are similar: intended use, risk analysis, testing, issues, conclusion, approval. CSA scales the evidence to risk and prefers digital records over screenshots. See our [CSA vs CSV comparison](https://blog.qualitum.ai/csa-vs-csv).

### Which deliverable is most often missing at inspection?

The records that tie everything together: a current traceability matrix and a documented periodic review. Both depend on upkeep after go-live, which is why they are worth automating.

## Sources

- [The Essential Guide to Computer System Validation (Cureus review, 2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11416705/)
- [Health Canada, Annex 11 guidance](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html)
- [JPMA vendor guidance on CSV, April 2024](https://www.jpma.or.jp/information/evaluation/results/allotment/tcjmdm0000000zeg-att/EI_20240404_csvvender.pdf)
- [EU GMP Part II](https://health.ec.europa.eu/document/download/bd537ccf-9271-4230-bca1-2d8cb655fd83_en?filename=2014-08_gmp_part1.pdf)
- [Swiss AGIT GLP validation guidance, V4.0](https://www.anmeldestelle.admin.ch/dam/en/sd-web/J4vLWuiKpaQY/2025_Good%20Laboratory%20Practice%20(GLP)%20AGIT%20%E2%80%93%20Validation%20of%20Computerised%20Systems%20V4.0.pdf)
- [ISPE GAMP 5 Second Edition](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571)
- [FDA Computer Software Assurance guidance (CDRH)](https://www.fda.gov/media/188844/download)
- [FDA CSA final guidance, 24 September 2025](https://www.medicaldevicenews.eu/files/us-fda-computer-software-assurance-production-quality-system-software-68ee2ba987a02e293d850452.pdf)
- [MHLW computerized systems guideline, Japan](https://www.pmda.go.jp/files/000153231.pdf)
- [EMA guideline on computerised systems in clinical trials](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf)
- [EU Annex 11 text](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [European Commission, EudraLex Volume 4 Chapter 4](https://health.ec.europa.eu/document/download/fa336a6e-753b-46fc-b53b-9178bacd8878_en?filename=mp_vol4_chap4_consultation_guideline_en.pdf)
- [PIC/S Annex 11 periodic review](https://picscheme.org/docview/9714)
- [Clinical Trial Translation: Documents, Rules and Process](https://wordsbyme.hu/post/clinical-trial-translation)

## Recommended

- [CSV Documentation Best Practices for GxP Teams](https://blog.qualitum.ai/csv-documentation-best-practices)
- [URS Writing Mistakes: 9 Errors That Break Validation](https://blog.qualitum.ai/urs-writing-mistakes)
- [Inspection Ready CSV Risk Assessment for QA: FDA CSA and ICH Q9\(R1\)](https://blog.qualitum.ai/csv-risk-assessment)
- [CSV to CSA: The FDA Transition Playbook for QA Teams](https://blog.qualitum.ai/csv-to-csa)

## FAQ
### How many deliverables does a CSV project need?
There is no fixed number. A full set for a high-risk GxP system runs to around two dozen documents, from validation plan to report, plus operating procedures. Lower-risk systems need fewer, and the risk assessment documents why.

### Can I use the vendor's documents instead of writing my own?
You can rely on them for what the vendor tested, once you've reviewed them against your implemented version. Annex 11 keeps accountability with you, so the URS, risk assessment, your own configuration testing and the final report remain yours.

### Do CSA and CSV need different deliverables?
The underlying records are similar: intended use, risk analysis, testing, issues, conclusion, approval. CSA scales the evidence to risk and prefers digital records over screenshots. See our CSA vs CSV comparison.

### Which deliverable is most often missing at inspection?
The records that tie everything together: a current traceability matrix and a documented periodic review. Both depend on upkeep after go-live, which is why they are worth automating.
