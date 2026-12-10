---
title: SaaS Vendor Audit Questions for GxP Teams
date: 2026-12-10
description: The questions to ask a SaaS vendor in a GxP audit, from intended use and change control to data integrity, exit terms and ongoing oversight.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1796767276133_Pharma-team-discussing-SaaS-vendor-audit-evidence.jpeg
coverAlt: Pharma team discussing SaaS vendor audit evidence
---

A SaaS vendor audit in a regulated company comes down to one problem: you can't delegate accountability, but you can only see part of the system. The questions below are built to close that gap. They cover what to settle before you audit, what to ask about the vendor's quality system and change control, how to test data integrity, what the contract must say, and what evidence to keep asking for after go-live. We also show where a privately deployed platform, which is how Qualitum delivers its software, makes several of these questions easier to answer.

## TL;DR

- Define intended use and GxP impact first. The vendor's answers only mean something against your own requirements.
- Audit depth follows risk. Regulators expect a documented, risk-based assessment, and an onsite visit is one option among several.
- Ask about release and change control more than anything else. In SaaS, the system changes under you on the vendor's schedule.
- Put every agreed responsibility, including exit and inspection support, into a quality agreement.
- Ask for evidence you can verify (reports, records, test traces), then repeat the assessment on a schedule tied to risk.

## Table of Contents

- [Settle intended use and responsibilities before you audit](#settle-intended-use-and-responsibilities-before-you-audit)
- [How deep should the audit go?](#how-deep-should-the-audit-go)
- [Questions about the quality system, development and change control](#questions-about-the-quality-system-development-and-change-control)
- [Data integrity, audit trails and security](#data-integrity-audit-trails-and-security)
- [Hosting, backup, recovery and availability](#hosting-backup-recovery-and-availability)
- [Contract terms: the quality agreement and the exit](#contract-terms-the-quality-agreement-and-the-exit)
- [Evidence to request and oversight after go-live](#evidence-to-request-and-oversight-after-go-live)
- [Where a private deployment changes the audit](#where-a-private-deployment-changes-the-audit)
- [See it in your own environment](#see-it-in-your-own-environment)
- [FAQ](#faq)
- [Sources](#sources)

## Settle intended use and responsibilities before you audit

An audit questionnaire sent cold produces polished answers to the wrong questions. Start from your own side: what the system will be used for, which GxP records it creates or touches, and how a failure would affect product quality, patient safety or data integrity. ISPE's guidance says the regulated company should [understand its GxP intended-use requirements, compare them with the provider's quality system, and document how provider deliverables will be leveraged and retrieved](https://ispe.org/pharmaceutical-engineering/march-april-2022/quality-agreements-saas-solutions-intended-gxp-use). Without that, you can't tell whether a vendor's standard controls are enough or merely impressive.

The responsibility question is settled in the rules. Section 7.1 of the European Commission's [draft Annex 11 (July 2025)](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) says that relying on a vendor's qualification or operation of a GMP system doesn't change the requirements, and the regulated user stays fully responsible based on risk to product quality, patient safety and data integrity. The ECA Academy puts it the same way: the SaaS application is a black box you validate like any other software, and [accountability stays with you](https://www.gmp-compliance.org/gmp-news/cloud-computing-validation-of-saas-who-is-accountable), realized through qualifying the provider and validating the solution.

Also decide early what you'll do if the vendor refuses an audit. ISPE's 2017 white paper warns that public cloud and multi-tenant suppliers may be [less willing to be audited by their regulated customers](https://ispe.org/pharmaceutical-engineering/white-papers/using-saas-regulated-environment-life-cycle-approach-risk-management), which leaves a take-it-or-leave-it choice. Better to know your fallback (additional controls, a different vendor, a different deployment model) before the vendor says no than after the project is half funded.

## How deep should the audit go?

There's no rule that says every SaaS vendor gets an onsite audit. The DSAG position paper notes that supplier audits [aren't prescribed in GxP requirements](https://impulsant.dsag.de/wp-content/uploads/2026/04/DSAG-PositionPaper_SupplierQualification_English.pdf): the cited guidelines stress qualification and documentation and leave whether and how far to audit to your risk assessment. Draft Annex 11 section 7.2 asks for an audit or thorough assessment according to risk and criticality, to judge the adequacy of the vendor's procedures and deliverables and whether you can leverage them instead of repeating work.

The FDA takes a similar line. Its Computer Software Assurance guidance of [3 February 2026](https://www.fda.gov/media/188844/download) acknowledges that an onsite audit may not be feasible and lists alternative evidence: SOC reports and ISO certifications, the vendor's development, quality assurance and cybersecurity practices (security risk assessments, threat modeling, software bills of materials, testing), and data integrity controls. It treats the vendor's existing development and validation work as a starting point, with extra activity only where risk calls for it.

A practical way to apply this:

- **High risk** (the system holds or generates GxP records, or a release could change a validated function): a full audit, onsite or remote, plus a quality agreement.
- **Medium risk:** a remote audit or detailed documentary assessment, with certifications checked.
- **Low risk:** a documented assessment of certifications and public evidence, recorded with the reasoning.

Certifications need checking, not just collecting. The German ZLG audit guide says certificates [must be checked for standard, scope, currency and validity](https://www.zlg.de/index.php?eID=dumpFile&f=2601&t=f&token=587fd3625e2d3b9ad2956f334ef67bdd913123eb), and that a purely commercial evaluation of a supplier is unacceptable. An ISO 27001 certificate that doesn't cover the product's hosting environment tells you nothing about your system.

## Questions about the quality system, development and change control

This is where most findings come from, so spend most of your audit time here. The ECA ITIG cloud SaaS checklist is a good skeleton. It asks whether a documented quality system and a formal, management-endorsed software development life cycle exist, how releases are documented and communicated, and how much time customers get for [impact assessment before a change](https://www.gmp-navigator.com/files/guidemgr/ECA_ITIG_Cloud_SaaS_Audit_Checklist.pdf). It also asks whether changes follow the same methodology as initial development, and what happens when post-release testing fails for one customer but passes for another.

Turn those into questions you can put on a call:

1. Which SOP governs development, and when was it last revised? Show me the last three releases traced through it.
2. How are test cases traced to requirements, and do the records include inputs, outputs, error logs and approvals?
3. How are change requests initiated, reviewed, approved and tracked, and is regression testing used?
4. How much notice do we get before a release, and can we test it in a non-production environment first?
5. Can you restore a previous version of a work item, and do version schemas link documentation and records to software versions?

Question 4 deserves the most pressure. Draft Annex 11 section 7.5 lists the contract elements for service providers, and the last one is the process for releasing new versions [with the user's ability to test them before release](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en). The FDA's worked SaaS example describes a risk-based assessment of each automatic update, so your side needs a process for triaging vendor releases, not only the vendor's own process.

Ask for the vendor's validation package too. Section 9.9 of the draft allows qualification and validation documentation to come from the vendor in parts or in whole, but you must review and authorize it and check whether it covers the version you actually run. A package written for last year's release is a finding waiting to happen.

ISPE recommends that the provider's SOPs cover 19 areas, and it's worth turning that list into your scope check: physical and environmental security, logical security, monitoring and maintenance, data retention, classification, access policy, protection and confidentiality, software development, computer system verification, change management, incident management, risk management, documentation management, asset inventory, training, backup, disaster recovery, business continuity and vendor management. If an SOP is missing, that's an observation; if the vendor says it doesn't need one, ask how the same risk is controlled.

## Data integrity, audit trails and security

For a GxP SaaS service, data integrity questions have to be answered against records, not policies. The ECA checklist asks whether client-data integrity is verified through a documented process, whether key data can be encrypted at database level, how application-level privacy is provided, and how [multi-tenant data are protected from unauthorized access or tampering](https://www.gmp-navigator.com/files/guidemgr/ECA_ITIG_Cloud_SaaS_Audit_Checklist.pdf).

The FDA's guidance lists what good looks like for the controls themselves: retaining records, generating accurate and complete copies, secure time-stamped audit trails, encryption, and access and electronic signature controls. It also confirms that SaaS used as part of production or the quality system is in scope, and that for cloud storage holding quality records, assurance should focus on features protecting record integrity and 21 CFR Part 11 requirements.

Questions worth asking, and what a good answer contains:

- **Audit trail:** can the vendor show a live audit trail for a record you create during the audit, with user, time, old and new values? Watch it happen rather than reading a description.
- **Access control:** how are roles defined, who at the vendor can reach your data, and how is that access logged and reviewed?
- **Electronic signatures:** how is a signature linked to its record, and what stops it being copied or reused?
- **Segregation:** in a multi-tenant design, how is your data separated from other customers', and has that separation been tested?
- **Security KPIs:** ISPE suggests the quality agreement carry [penetration testing frequency, known breaches, time to resolve incidents and the maximum time before a breach is reported](https://ispe.org/pharmaceutical-engineering/march-april-2022/quality-agreements-saas-solutions-intended-gxp-use) to you.

The suppliers in other regulated sectors face similar questions, for instance [laboratory quality and testing standards](https://purepeptide.co/peptide-laboratory) for materials, where purity claims have to be backed by documented methods. The principle is the same for software: a claim counts when a record supports it.

## Hosting, backup, recovery and availability

This is the part of the audit with the thinnest official guidance, so build it from the principles above. Backup, disaster recovery and business continuity are among the 19 SOP areas ISPE expects a provider to cover, and the FDA's SaaS example expects the service agreement to address availability, data integrity, change management and business continuity. From those, ask:

- Where is the data hosted, in which regions, and can it move without notice?
- What are the recovery time and recovery point objectives, and when was the last restore actually tested, with what result?
- Are backups encrypted, and who holds the keys?
- How are incidents classified and reported, and what is the agreed notification window?
- What availability is committed, how is it measured, and what happens when it's missed?
- Which subcontractors (infrastructure, support, subprocessors) touch your data, and how does the vendor qualify them?

The last question matters more than it looks. The ECA lists the update and deployment strategy, supplier activities and the exit strategy among the five SaaS-specific attention areas, because the provider stores and manages your data. Ask for the restore test record, not the DR plan. A plan that has never been exercised is a document, not a capability.

## Contract terms: the quality agreement and the exit

An SLA or master services agreement can't do the job of a quality agreement. ISPE's position is that the quality agreement is the single document that holds all agreed quality responsibilities, since SLAs and enterprise agreements [may list elements but can't substitute for it](https://ispe.org/pharmaceutical-engineering/march-april-2022/quality-agreements-saas-solutions-intended-gxp-use). Use plain SaaS terminology if both sides mean the same thing by it.

Draft Annex 11 section 7.5 gives a checklist of what the contract should contain: the activities and documentation provided, the regulatory requirements to be met, regular, ad hoc and incident reporting with SLAs and KPIs, conditions for supplier audits, support during regulatory inspections, resolution of issues, communication of quality and security issues, an exit strategy by which you keep control of your data, and the release process described above.

Two of those get negotiated away most often. Inspection support: ask in writing who from the vendor will answer an inspector's questions and within what time. Exit: ask for the export format, the retention period after termination, and how audit trails travel with the records. Data you can export without its audit trail isn't the same data.

Supplier information should also be available to inspectors on request, a point the ECA checklist raises directly. Make sure the vendor agrees to that before you sign, because it's much harder to ask afterward.

## Evidence to request and oversight after go-live

A vendor's answer is a statement; evidence is something you can check. For each high-risk answer, ask for the artifact: the SOP and its approval record, the last internal audit report and its closure, the SOC 2 Type 2 report (ISPE lists [SOC 2 Type 2, ISO 9001 and ISO 27001](https://ispe.org/pharmaceutical-engineering/march-april-2022/quality-agreements-saas-solutions-intended-gxp-use) among the documents a review can rest on), a sample release package with its test records, and the latest restore test.

![Five types of evidence to request from vendors](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796767303062_Five-types-of-evidence-to-request-from-vendors.jpeg)

Then keep looking. Qualification isn't a one-time gate. ISPE suggests tracking metrics such as the number of audit observations and how quickly the vendor responds to them. The Society of Quality Assurance, commenting on the draft Annex 11 in October 2025, asked that audits be [explicitly risk-based and documented](https://sqa.org/common/Uploaded%20files/1-regulatory%20resources/regulatory%20communications/2021%20-/RRT_EMA-PICs_Annex11Rev_FINAL_2025-10-06.pdf), and that reliance on a vendor not transfer or reduce the regulated user's ultimate responsibility. Set a reassessment frequency by risk class, and trigger an early review after a major release, an incident or a change of hosting provider.

For deeper checklists on this topic, our guides on [risk-based SaaS vendor audits in GxP](https://blog.qualitum.ai/vendor-audit-saas) and [asking for audit proof during vendor qualification](https://blog.qualitum.ai/saas-vendor-qualification) go through the process end to end, and [vendor audit preparation](https://blog.qualitum.ai/vendor-audit-preparation) covers the view from the vendor's side of the table.

## Where a private deployment changes the audit

![Where a private deployment changes the audit](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796767344193_Where-a-private-deployment-changes-the-audit.jpeg)

Many of the hardest questions above exist because the vendor's environment is shared and out of your sight: multi-tenancy, data location, key custody, subprocessors. Qualitum is deployed privately within the customer's infrastructure, with zero data egress, customer-managed encryption and LLM-agnosticism. For an auditor, that moves several questions (who can reach the data, where it sits, who holds the keys) from the vendor's assurances to your own environment, where you already have controls and evidence. The [Privacy & Security page](https://qualitum.ai/security) sets out the model, and the [technology overview](https://qualitum.ai/technology) describes how the decision support is built so QA and InfoSec can sign off.

The platform also checks every record against ALCOA+ principles at write time and at review time, and human signatures remain authoritative. That gives you an answer to the audit trail and electronic signature questions that you can test live in the audit.

> ## Our view
>
> We think the audit questionnaire is the wrong place to start. The better starting point is the architecture: if the vendor's software runs in your infrastructure, with your keys and no data leaving it, half the questionnaire answers itself. That's why we deploy Qualitum privately and validate it there.
>
> We also believe evidence should be produced as the work happens. Every record in Qualitum is ALCOA+ checked when it's written and again when it's reviewed, and people sign off, not the agents. Teams that work this way spend their audit week answering questions instead of assembling documents, and the platform is designed to cut authoring time by more than 70%.
>
> So when you evaluate any SaaS vendor, ask what you'd be able to verify yourself, without taking anyone's word for it. That's the standard we hold ourselves to.
>
> *Matt*

## See it in your own environment

Qualitum's Validate·AI and Operate·AI cover agent-authored validation lifecycle work (URS through PQ, CSV/CSA, traceability, deviations and CAPA), integrate with major quality management systems and run as a validated private deployment. You can see the product lines on the [platform page](https://qualitum.ai/platform), or start with a paid [pilot](https://qualitum.ai) to run a real system through it before committing to an annual agreement.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

If your audit calendar is the bottleneck, the [AI Gap Agent](https://qualitum.ai/agents/gap) is built to find gaps before an auditor does.

## FAQ

### Do we have to audit every SaaS vendor onsite?

No. GxP requirements leave the decision on whether and how deeply to audit to your risk assessment, and the FDA's February 2026 guidance recognizes that onsite audits may not be feasible. Document the reasoning and match the method (onsite, remote, documentary) to the system's criticality.

### Can the vendor's validation documents replace ours?

They can be leveraged, not adopted blindly. Draft Annex 11 section 9.9 allows vendor documentation, but you must review and authorize it and confirm it covers the version you use. You remain fully accountable for the validated state.

### What if a vendor won't allow an audit?

Fall back on the evidence the vendor will provide: certifications checked for scope and validity, reports, SOPs and test records, and contractual commitments. If the standard controls still don't meet your intended-use requirements, ISPE's guidance is that you may have to look elsewhere or add controls of your own.

### How often should we reassess a SaaS vendor?

Set the interval by risk class and trigger an early review after a major release, incident or hosting change. Track observations raised and the vendor's responsiveness over time, as ISPE suggests.

## Sources

- [ISPE: Quality Agreements for SaaS Solutions Intended for GxP Use](https://ispe.org/pharmaceutical-engineering/march-april-2022/quality-agreements-saas-solutions-intended-gxp-use)
- [ISPE: Using SaaS in a Regulated Environment, a Life Cycle Approach](https://ispe.org/pharmaceutical-engineering/white-papers/using-saas-regulated-environment-life-cycle-approach-risk-management)
- [European Commission: Annex 11 Computerised Systems (draft, July 2025)](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [ECA Academy: Cloud Computing, Validation of SaaS](https://www.gmp-compliance.org/gmp-news/cloud-computing-validation-of-saas-who-is-accountable)
- [ECA ITIG: Audit Checklist for SaaS Cloud Service Providers](https://www.gmp-navigator.com/files/guidemgr/ECA_ITIG_Cloud_SaaS_Audit_Checklist.pdf)
- [FDA: Computer Software Assurance for Production and Quality System Software](https://www.fda.gov/media/188844/download)
- [DSAG: Position Paper on Supplier Qualification](https://impulsant.dsag.de/wp-content/uploads/2026/04/DSAG-PositionPaper_SupplierQualification_English.pdf)
- [ZLG: Audit guide](https://www.zlg.de/index.php?eID=dumpFile&f=2601&t=f&token=587fd3625e2d3b9ad2956f334ef67bdd913123eb)
- [Society of Quality Assurance: Comments on Annex 11 Computerised Systems](https://sqa.org/common/Uploaded%20files/1-regulatory%20resources/regulatory%20communications/2021%20-/RRT_EMA-PICs_Annex11Rev_FINAL_2025-10-06.pdf)
- [Pure Peptide: Laboratory quality and testing standards](https://purepeptide.co/peptide-laboratory)

## Recommended

- [SaaS Vendor Audits in GxP: A Risk-Based Guide for QA](https://blog.qualitum.ai/vendor-audit-saas)
- [SaaS Vendor Qualification for Life Sciences: Ask for Audit Proof](https://blog.qualitum.ai/saas-vendor-qualification)
- [Vendor Audit Preparation: A Practical Guide for Pharma QA](https://blog.qualitum.ai/vendor-audit-preparation)
- [Part 11 Compliance: Inspection-Ready Checklist for QA Teams](https://blog.qualitum.ai/part-11-compliance)

## FAQ
### Do we have to audit every SaaS vendor onsite?
No. GxP requirements leave the decision on whether and how deeply to audit to your risk assessment, and the FDA's February 2026 guidance recognizes that onsite audits may not be feasible. Document the reasoning and match the method (onsite, remote, documentary) to the system's criticality.

### Can the vendor's validation documents replace ours?
They can be leveraged, not adopted blindly. Draft Annex 11 section 9.9 allows vendor documentation, but you must review and authorize it and confirm it covers the version you use. You remain fully accountable for the validated state.

### What if a vendor won't allow an audit?
Fall back on the evidence the vendor will provide: certifications checked for scope and validity, reports, SOPs and test records, and contractual commitments. If the standard controls still don't meet your intended-use requirements, ISPE's guidance is that you may have to look elsewhere or add controls of your own.

### How often should we reassess a SaaS vendor?
Set the interval by risk class and trigger an early review after a major release, incident or hosting change. Track observations raised and the vendor's responsiveness over time, as ISPE suggests.
