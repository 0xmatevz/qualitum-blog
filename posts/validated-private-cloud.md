---
title: Validated Private Cloud for GxP: What It Takes
date: 2026-12-05
description: A private cloud is not validated just because it is private. See what regulators expect, who owns which control, and what evidence keeps a GxP cloud audit-ready.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1796331663018_Computerized-station-beside-a-pharmaceutical-packaging-line.jpeg
coverAlt: Computerized station beside a pharmaceutical packaging line
---

A private cloud becomes a validated private cloud when you can show, with documents an inspector can read, that the infrastructure is qualified, the applications on it are validated for their intended use, and the supplier relationship is controlled. Private hosting alone proves none of that. The regulated company keeps the compliance responsibility whatever the architecture, so the evidence has to exist, stay current and be retrievable on the day of an inspection. Qualitum's platform is built for that: it deploys privately inside your own infrastructure, and every record is ALCOA+ checked at write-time and review-time.

## TL;DR

- "Validated" describes what you can demonstrate, not where the servers sit. Infrastructure is qualified, applications are validated for intended use, and both link back to supplier assessment.
- The regulated organization keeps final responsibility. Quality agreements should split the controls explicitly, including subcontractors.
- Audit readiness is strongest when evidence is generated during deployment and operation, not rebuilt before an inspection.
- After go-live, monitoring, change impact assessment and periodic supplier review keep the validated state from drifting.
- A privately deployed validation platform keeps the validation records themselves inside your boundary.

## Table of Contents

- [What "validated" adds to "private"](#what-validated-adds-to-private)
- [What needs qualification and what needs validation](#what-needs-qualification-and-what-needs-validation)
- [Who owns which control](#who-owns-which-control)
- [The evidence file an inspector will ask for](#the-evidence-file-an-inspector-will-ask-for)
- [Keeping the validated state after go-live](#keeping-the-validated-state-after-go-live)
- [Where a validation platform sits in this picture](#where-a-validation-platform-sits-in-this-picture)
- [See it on one of your systems](#see-it-on-one-of-your-systems)
- [FAQ](#faq)
- [Sources](#sources)

## What "validated" adds to "private"

A private cloud is an environment dedicated to one organization. That says something about isolation and nothing about GxP status. Validation is the documented demonstration that a computerized system does what it is meant to do, consistently, for its intended use. In cloud terms, that means two separate questions: is the platform underneath controlled and qualified, and does each application running on it work as intended for your process?

The German BfR's [GLP guidance on cloud computing](https://www.bfr.bund.de/cm/349/no-17-supplement-1-advisory-document-on-glp-cloud-computing.pdf) (Supplement 1 to OECD GLP Document 17, 2023) is blunt about the allocation. The test facility retains ultimate responsibility for demonstrating that cloud services ensure data quality, integrity and availability without affecting compliance, and computerized systems used in studies should be validated. It is written for GLP, but the logic carries into GMP and GCP environments, and the GMP rules say the same thing about regulated users. According to ISPE's July-August 2026 [article on PaaS in GxP environments](https://ispe.org/index.php/pharmaceutical-engineering/july-august-2026/continuous-operational-control-paas-gxp-environments), EU and PIC/S Annex 11 and US 21 CFR Parts 11 and 211 place the obligations on the regulated user, and the article separates application validation from IT-infrastructure qualification.

So the working definition for a quality lead: a validated private cloud is one where you hold approved requirements, a risk assessment, qualification and validation records, supplier evidence and a change history, and can produce them without a scramble.

## What needs qualification and what needs validation

The split between infrastructure and application is where most teams lose time. [GAMP 5 Second Edition](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571), published by ISPE in July 2022, treats infrastructure qualification and application validation as distinct activities and connects both to supplier assessment and lifecycle IT controls. It also carries dedicated material on cloud infrastructure, security, backup and recovery, archiving, change and configuration management, and business continuity. If you want the framework in more depth, our guides to [GAMP 5 validation](https://blog.qualitum.ai/gamp-5-validation) and the [GAMP 5 risk-based approach](https://blog.qualitum.ai/gamp-5-risk-based) cover it.

The BfR supplement lists what to assess for a cloud solution, and the list is a useful scoping checklist for any regulated team:

- Expected functions and requirements, and the intended use.
- The infrastructure and the applications on it.
- Data migration, storage, quality, integrity and availability.
- Access, protection, data location and recovery.
- Architecture, ownership, staff competence and risk mitigation.
- Supplier selection, exit and archiving.

Notice how much of that is process and contract rather than technology. Staff competence, exit planning and archiving don't appear in a vendor's feature sheet, yet they are what an inspector asks about when a system is retired or a supplier changes hands. Where patient or health data sits in scope, the privacy layer adds its own demands, and a [health data security guide](https://clicfone.com/securite-des-donnees-de-sante-guide-2026) can help you frame the supplier questions around it.

### Intended use sets the depth

A risk-based approach means testing effort follows patient and data risk, not the size of the platform. A cloud-hosted system that releases batches or holds clinical trial data needs far more scrutiny than a document viewer. The BfR text starts the same way: describe the solution, its objectives and requirements, and the documented risks to data quality, integrity and availability, then assess the provider and relevant subcontractors and plan validation, migration, exit and archiving around those risks.

FDA's direction of travel supports this. In September 2025 the agency issued its final guidance on [Computer Software Assurance for production and quality system software](https://www.federalregister.gov/documents/2025/09/24/2025-18468/computer-software-assurance-for-production-and-quality-system-software-guidance-for-industry-and), which applies to software used in medical device production or the quality system and encourages assurance activity proportionate to risk. Teams in device manufacturing should read it alongside their cloud validation plan.

## Who owns which control

The most common gap in a cloud validation package is an unwritten assumption: the provider is handling it. Sometimes the provider is, but you still have to show you checked.

ISPE's September 2026 article on [platform engineering for GxP](https://ispe.org/index.php/pharmaceutical-engineering/ispeak/cloud-migration-validated-platform-engineering-practical-path-gxp) gives a clean split. Platform teams own identity, baseline security logging, encryption, backup and infrastructure deployment. Application owners keep intended use, business configuration, data requirements, procedures, training, application testing and application audit-trail review. The same article recommends a control matrix that records, for every control, the objective, owner, procedure, evidence source, review frequency, change path and escalation route.

![Platform and application GxP control responsibilities compared](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796331685653_Platform-and-application-GxP-control-responsibilities-compared.jpeg)

That matrix is worth building before you sign anything. When a control has no named owner, it has no evidence, and the first person to discover that is usually the inspector.

The agreement between you and the provider carries the rest. The BfR supplement says formal agreements should allocate responsibilities, subcontractors included, and cover documentation, performance, archiving, training, communications, reporting, audits and validation. ISPE's PaaS article adds that provider qualification should use mapped assurance reports and a quality or technical agreement addressing change notification, incident communication, audit rights, data residency and subcontractors. The UK MHRA's [GxP data integrity guidance](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/687246/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf) (March 2018) goes further on the data side: contracts should guarantee timely access to data, metadata and audit trails for the data owner and competent authorities, and keep records readable through the whole retention period.

A practical note on timing. Audit rights and change-notification clauses are easy to negotiate before go-live and slow to add afterward.

## The evidence file an inspector will ask for

Data integrity is the center of it. MHRA defines it as data remaining complete, consistent, accurate, trustworthy and reliable across the data lifecycle, and ties it to the ALCOA attributes (attributable, legible, contemporaneous, original, accurate), extended to complete, consistent, enduring and available. Our [ALCOA+ guide](https://blog.qualitum.ai/alcoa-compliance) walks through what each principle means in practice, and the [data integrity playbook](https://blog.qualitum.ai/data-integrity-compliance) covers the program around it.

For a cloud system, the BfR supplement's evidence list reads like a table of contents for your validation file:

1. Approved requirements and risk assessments.
2. Supplier and subcontractor evidence, contracts and responsibility assignments.
3. Qualification and validation records, test results and the configuration and change history.
4. Access controls and secure, time-stamped audit trails.
5. Backup, restore and continuity test records.
6. Monitoring and incident records.
7. Retention and export evidence.

Audit trails and records must be accessible for review and inspection, which is why "we can get it from the provider in a few weeks" is a weak answer. ISPE's 2026 perspective is that audit readiness is stronger when evidence is generated during controlled deployment and operation instead of reconstructed afterward. Approved infrastructure-as-code workflows, for instance, can leave behind configuration versions, peer approvals, test and policy results, deployment identity, logs and final state. The same article is clear that automation does not remove governance: someone still approves, reviews and owns the outcome.

If your team still assembles evidence manually before audits, the cost shows up as the fire drill that precedes every inspection. Our [30, 90 and 180 day plan for document control](https://blog.qualitum.ai/gxp-document-control) shows how to move from that to evidence that exists continuously.

## Keeping the validated state after go-live

Qualification at go-live is a snapshot. Cloud services change on the provider's schedule, which is why the operational side matters as much as the initial package.

ISPE's PaaS article argues that cloud platform infrastructure is better controlled through risk-based IT service management, configuration and operational monitoring, incident management and continuous improvement than through conventional IQ/OQ/PQ protocols alone. In practice that means monitoring service behavior against a baseline using probes, telemetry and provider feeds, documenting alerts, incidents and corrective actions, assessing service changes and material supplier events, and using risk-based impact analysis to decide whether requalification is needed.

MHRA's guidance adds the recovery angle: cloud arrangements should be able to restore software and systems to their original validated state, preserve validation and change-control information, include tested business continuity, and rely on risk-based provider audits. A disaster-recovery test that restores data but not the validated configuration only solves half the problem.

A workable trigger list for impact assessment:

- A provider announces a change to the hosting layer, region or a subcontractor.
- A security incident or significant outage touches your tenant.
- Your own configuration, integration or version changes.
- A periodic review of the supplier turns up a drift in their assurance reports.

Each trigger produces a documented decision, even if the decision is "no revalidation needed, rationale attached." That documented decision is the evidence.

## Where a validation platform sits in this picture

![Where a validation platform sits in this picture](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796331726188_Where-a-validation-platform-sits-in-this-picture.jpeg)

Validation platforms are cloud-hosted systems too, and they hold the very records that prove your other systems are compliant. Their deployment model therefore deserves the same scrutiny. Qualitum is deployed privately within the customer's infrastructure, with zero data egress, customer-managed encryption and LLM-agnostic design, so URS, IQ/OQ/PQ protocols, test evidence and audit trails stay inside your boundary. Human signatures remain authoritative, and every record is ALCOA+ checked at write-time and review-time, which is the same standard the regulators apply when they review the file.

The agents author the validation lifecycle documents: requirements, risk assessments, protocols, executed evidence and the live traceability matrix. Our teams report [over 70% time savings in authoring](https://blog.qualitum.ai/cloud-validation-fda) as the design goal, and the [private cloud for GxP guide](https://blog.qualitum.ai/private-cloud-gxp) explains how the validation approach applies to this deployment model.

> ## What we think
>
> Most validation delays we hear about come from authoring and reconciling documents, not from the cloud itself. A team qualifies the infrastructure, validates the application, and then spends weeks stitching URS, risk assessment, protocols and traceability together by hand.
>
> We built Qualitum on the view that the evidence should be produced while the work happens. That is why every record is ALCOA+ checked when it is written and again when it is reviewed, and why signatures stay with your people. An agent drafts; a qualified human approves.
>
> We also think the validation platform should live where your most sensitive records live. Private deployment inside your infrastructure, customer-managed encryption and no data egress mean the platform does not become a new supplier risk you have to defend in the next audit.
>
> The question we would put to any Head of Validation: how long would it take today to show an inspector the full chain from requirement to executed test for one cloud system? If the answer is days, that is the work we aim to take off your team.
>
> *Matt*

## See it on one of your systems

Qualitum starts with a paid pilot, so you can run the platform against a real validation scope before committing to an annual agreement. Contracts are based on the number of agentic systems activated, with no per-seat pricing. The [platform page](https://qualitum.ai/platform) describes Validate·AI and Operate·AI, and you can start the conversation about a pilot from [qualitum.ai](https://qualitum.ai).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

If supplier selection is the immediate bottleneck, the [supplier comparison agent](https://qualitum.ai/agents/supplier-comparison) scores each offer against your URS, which keeps the assessment record tied to your stated requirements.

## FAQ

### Is a private cloud automatically GxP compliant?

No. Dedicated infrastructure helps with isolation, but compliance depends on qualified infrastructure, validated applications, controlled suppliers and intact data integrity. The regulated organization keeps final responsibility for demonstrating this, as the BfR cloud guidance states.

### Do I still run IQ/OQ/PQ on cloud infrastructure?

Often in a lighter form. ISPE's 2026 guidance says PaaS infrastructure is better controlled through risk-based service management, configuration and operational monitoring, incident management and continuous improvement than through conventional IQ/OQ/PQ alone. Applications you validate for intended use still need documented testing.

### What should the quality agreement with the provider cover?

Responsibilities (including subcontractors), change notification, incident communication, audit rights, data residency, documentation, archiving, training and validation support. MHRA also expects timely access to data, metadata and audit trails for you and for authorities, and readability for the full retention period.

### What triggers revalidation of a cloud system?

Provider service changes, material supplier events, incidents and your own configuration changes. Run a documented risk-based impact assessment each time and let it decide whether requalification is needed.

## Sources

- [Supplement 1 to OECD GLP Document 17: GLP and cloud computing (BfR, 2023)](https://www.bfr.bund.de/cm/349/no-17-supplement-1-advisory-document-on-glp-cloud-computing.pdf)
- [MHRA GxP Data Integrity Guidance (March 2018)](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/687246/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf)
- [ISPE GAMP 5: A Risk-Based Approach to Compliant GxP Computerized Systems, Second Edition](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571)
- [ISPE Pharmaceutical Engineering: Continuous Operational Control of PaaS in GxP Environments (July-August 2026)](https://ispe.org/index.php/pharmaceutical-engineering/july-august-2026/continuous-operational-control-paas-gxp-environments)
- [ISPE: From Cloud Migration to Validated Platform Engineering (September 2026)](https://ispe.org/index.php/pharmaceutical-engineering/ispeak/cloud-migration-validated-platform-engineering-practical-path-gxp)
- [Federal Register: Computer Software Assurance for Production and Quality System Software (24 September 2025)](https://www.federalregister.gov/documents/2025/09/24/2025-18468/computer-software-assurance-for-production-and-quality-system-software-guidance-for-industry-and)

## Recommended

- [Global GxP Requirements: What Applies Where and How to Prove It](https://blog.qualitum.ai/global-gxp-requirements)
- [Configurable vs Custom Validation in GxP Systems](https://blog.qualitum.ai/configurable-vs-custom-validation)
- [Cut Validation Authoring 70%: Audit Ready FDA Cloud Validation for QA](https://blog.qualitum.ai/cloud-validation-fda)
- [Role-Based Access Testing for GxP Systems: A Validation Guide](https://blog.qualitum.ai/role-based-access-testing)

## FAQ
### Is a private cloud automatically GxP compliant?
No. Dedicated infrastructure helps with isolation, but compliance depends on qualified infrastructure, validated applications, controlled suppliers and intact data integrity. The regulated organization keeps final responsibility for demonstrating this, as the BfR cloud guidance states.

### Do I still run IQ/OQ/PQ on cloud infrastructure?
Often in a lighter form. ISPE's 2026 guidance says PaaS infrastructure is better controlled through risk-based service management, configuration and operational monitoring, incident management and continuous improvement than through conventional IQ/OQ/PQ alone. Applications you validate for intended use still need documented testing.

### What should the quality agreement with the provider cover?
Responsibilities (including subcontractors), change notification, incident communication, audit rights, data residency, documentation, archiving, training and validation support. MHRA also expects timely access to data, metadata and audit trails for you and for authorities, and readability for the full retention period.

### What triggers revalidation of a cloud system?
Provider service changes, material supplier events, incidents and your own configuration changes. Run a documented risk-based impact assessment each time and let it decide whether requalification is needed.
