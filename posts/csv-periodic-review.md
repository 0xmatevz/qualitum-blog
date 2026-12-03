---
title: CSV Periodic Review: Scope, Frequency and Evidence
date: 2026-12-03
description: How to run a risk-based periodic review of a GxP computerized system: what regulators expect, how often to review, what to examine and how to close findings.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1796148094836_Quality-lead-reviews-pharmaceutical-system-records.jpeg
coverAlt: Quality lead reviews pharmaceutical system records
---

A periodic review of a computerized system is a planned, documented check that a system validated once is still validated today. The review does not repeat the original validation. It asks whether changes, incidents, upgrades and drift since the last review have left the system fit for its intended use. The teams that do this well keep the evidence live between reviews, so the review becomes a confirmation and not a fire drill before an audit. That is the approach we build Qualitum around: validation records that are traceable and ALCOA+ checked as they are written, so a periodic review starts from current evidence instead of a document hunt.

## TL;DR

- A periodic review confirms a system remains in a validated state and compliant. It looks backward over changes, deviations, incidents and performance, and forward at risk.
- No regulation sets a fixed interval. Frequency must be risk-based, justified and documented. Many sites use 12, 24 and 36 months for critical, direct-impact and indirect-impact systems, as common practice.
- The draft revision of EU Annex 11 (2025) adds a dedicated section on periodic reviews. It is not yet in force, but it shows where inspectors are heading.
- Findings need an owner, a CAPA where warranted, interim controls and a documented closure, not just a report that sits in a folder.
- Live traceability and audit-trail evidence make reviews faster and less disruptive.

## Table of Contents

- [What a periodic review is, and how it differs from validation](#what-a-periodic-review-is-and-how-it-differs-from-validation)
- [How the guidance fits together: Annex 11, PIC/S, FDA and GAMP 5](#how-the-guidance-fits-together-annex-11-pics-fda-and-gamp-5)
- [How often should you review?](#how-often-should-you-review)
- [What the review should cover](#what-the-review-should-cover)
- [Documenting conclusions and closing gaps](#documenting-conclusions-and-closing-gaps)
- [Why periodic review is where inspection readiness is won](#why-periodic-review-is-where-inspection-readiness-is-won)
- [Where automation helps](#where-automation-helps)
- [Qualitum for your review program](#qualitum-for-your-review-program)
- [Our perspective](#our-perspective)
- [FAQ](#faq)
- [Sources](#sources)

## What a periodic review is, and how it differs from validation

Initial computer system validation (CSV) proves, before go-live, that a system does what it is intended to do. A periodic review happens during the operational phase. Its question is different: given everything that has happened since the last review, is the system still doing what it should, and are its data integrity controls still working?

The EU GMP Annex 11 text from 2011, which Health Canada adopted in its [GUI-0050 guidance of August 2021](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html), says computerized systems should be evaluated periodically to confirm they remain valid and GMP-compliant. The evaluation covers, where appropriate, the current range of functionality, deviation records, incidents, problems, upgrade history, performance, reliability, security and validation status reports.

Three practical differences follow:

1. **Input.** Validation works from a requirements specification. A review works from operational history: change records, incident logs, deviations, audit trails and access records.
2. **Output.** Validation ends with a release decision. A review ends with a conclusion on validated status and a list of actions.
3. **Trigger.** Validation is event-driven. A review runs on a schedule you defined and justified, and it can also be pulled forward by a significant event.

The review is also not the same as change control. Each change was assessed when it happened. The review asks whether the changes taken together have shifted the risk profile. PIC/S PI 041-1 says the assessment should consider the [cumulative effect of changes since the last review](https://www.gmp-navigator.com/files/guidemgr/PI%20041-1.pdf), which is exactly what individual change assessments miss.

## How the guidance fits together: Annex 11, PIC/S, FDA and GAMP 5

Readers working across jurisdictions meet several documents. Here is how they line up for periodic review.

| Source | What it says about periodic review | Status |
|---|---|---|
| [EU GMP Annex 11 (2011) via Health Canada GUI-0050](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html) | Periodic evaluation to confirm valid state and GMP compliance; lists functionality, deviations, incidents, upgrades, performance, reliability, security | Health Canada guidance dated 10 Aug 2021 |
| [PIC/S PI 041-1](https://www.gmp-navigator.com/files/guidemgr/PI%20041-1.pdf) | Periodic evaluation for continued data integrity compliance; frequency from a documented risk assessment | Published 1 July 2021 |
| [Draft Annex 11 (2025)](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) | New Section 14 on periodic reviews, with a detailed scope and a final review at system retirement | Draft published by the European Commission in July 2025; EudraLex still lists the 2011 revision as of November 2026 |
| [FDA CSA guidance (Feb 2026 revision)](https://www.fda.gov/media/188844/download) | Risk-based approach to keep confidence that software is fit for intended use and in a validated state across its life cycle | United States |
| [EDQM core document on computerised systems](https://www.edqm.eu/documents/52006/128968/guidelines-omcl-computerised-systems-core-document-march2018.pdf/d219100d-db90-2907-4a7a-3966a93e32b4?t=1628491794338) | Policy to check systems periodically, frequency risk-based, covered by the internal audit strategy | In force since August 2018 |

On the CSV versus CSA question: computer software assurance is FDA's risk-based way to establish and maintain that confidence, with less burden on low-risk functions. It does not remove the need to stay in a validated state. A periodic review is one of the main ways you show you did. GAMP 5 is the industry framework that organizes the same lifecycle thinking around risk and system category, and most sites hang their periodic review procedure on it. Whichever label your quality system uses, the review logic is the same: risk sets the depth, evidence supports the conclusion.

For teams operating in several regions, our overview of [global GxP requirements](https://blog.qualitum.ai/global-gxp-requirements) shows how to map what applies where.

## How often should you review?

The honest answer is that no rule gives a number. The draft Annex 11 says the frequency should be established and justified based on the risk the system poses to product quality, patient safety and data integrity. PIC/S PI 041-1 says it should depend on system criticality and the cumulative effect of changes, and the assessment must be documented.

![How often should you review?](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796148130486_How-often-should-you-review-.jpeg)

The [draft Annex 11](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) also expects a final review when a system is taken out of use. Plan it in the retirement checklist, not after the fact.

A published academic guide on CSV notes that [regular assessments are typically annual](https://pmc.ncbi.nlm.nih.gov/articles/PMC11416705/), depending on the application, with validation records reviewed alongside change control to decide whether revalidation is needed. Many sites translate this into tiers:

| Tier | Typical examples | Common interval in practice |
|---|---|---|
| Critical | Systems that release batches, hold batch quality data or control critical process steps | 12 months |
| Direct impact | Systems that generate or process GxP data without being the final decision point | 24 months |
| Indirect impact | Supporting systems with limited GxP effect | 36 months |

Treat these as common practice, not a requirement. What inspectors want to see is that your intervals follow from a written rationale and that you can show the rationale was applied. Add triggers that pull a review forward: a major upgrade, a cluster of deviations, a security event, a supplier change or a change in regulation.

### Which systems come first

PIC/S PI 041-1 names the systems that deserve the closest attention: those controlling purchasing and status of products and materials, controlling and acquiring data for critical manufacturing processes, generating or storing data used to determine batch quality, generating data in batch processing or packaging records, and supporting product release decisions. If your inventory does not already flag these, start there. Our guide to a [computerized systems inventory](https://blog.qualitum.ai/computerized-systems-inventory) covers what to list and how to keep it current, because a review schedule is only as good as the inventory behind it.

![Five critical computerized system categories for review](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796148166620_Five-critical-computerized-system-categories-for-review.jpeg)

## What the review should cover

The draft Annex 11 is the most detailed list available. Its Section 14.2 scope includes:

- Changes since the last review to hardware, software, configuration, platform, infrastructure and interfaces, plus documentation updates and the combined effect of multiple changes.
- Follow-up on previous reviews, audits and CAPAs.
- Audit-trail and access reviews.
- Incidents, security threats, maintenance and service levels, and vendor KPIs.
- Backup and restore, disaster recovery and archival.
- Data integrity assessments and changes to regulatory requirements.

A practical way to run this is as a fixed pack of evidence, assembled the same way every cycle.

1. **Status and scope.** Confirm the system's classification, intended use and owner are current. Note any change in how the system is actually used, since scope creep is a common source of unvalidated functionality.
2. **Change history.** List every change since the last review, with its risk assessment and verification. Then ask the cumulative question: do these changes together affect any validated function?
3. **Deviations, incidents and CAPAs.** Look for patterns, not just counts. Repeated minor incidents on one function may signal a design weakness.
4. **Audit trail and access.** The [cefic APIC data integrity guide](https://apic.cefic.org/wp-content/uploads/2021/10/Data_Integrity_Best_Practices_Guide_for_API_FINAL_March-2019.pdf) states that an audit trail is only useful if its activity is regularly reviewed, with frequency rising with the criticality of the data. Check that those reviews actually happened. Our article on [log review frequency](https://blog.qualitum.ai/log-review-frequency) goes deeper, and [audit trail violations](https://blog.qualitum.ai/audit-trail-violations) lists what reviewers typically find.
5. **Performance, reliability and security.** Review uptime, response, supplier support performance and any vulnerabilities or patch status.
6. **Backup, restore and archival.** Confirm that restore was tested, not only that backups ran. See [backup validation records](https://blog.qualitum.ai/backup-validation-records) for what to capture.
7. **Regulatory change.** Check whether new or revised requirements, such as the Annex 11 revision, affect the system.

The same APIC guide's system lifecycle checklist expects the review to follow a prescribed, documented process. A template that mirrors the list above, with a named reviewer for each line, is the simplest way to meet that.

## Documenting conclusions and closing gaps

A review that ends with "no issues noted" and no evidence trail will not survive an inspection. The record should state:

- The scope and period covered, and the evidence examined.
- The conclusion on validated state and fitness for intended use, with the reasoning.
- Each finding, rated by its effect on product quality, patient safety and data integrity.
- The action for each finding: CAPA, change request, revalidation of specific functions, or a documented rationale for acceptance.
- Interim controls while actions are open.
- Owners, due dates, approval signatures and the date of the next review.

PIC/S tells inspectors to check that revalidation reviews are outlined in validation schedules and that issues are addressed with CAPA and interim controls. The draft Annex 11 expects findings to be analyzed for consequences on product quality, patient safety and data integrity.

For the evidence itself, FDA's [CSA guidance](https://www.fda.gov/media/188844/download) recommends that the assurance record capture the intended use, the risk-based analysis result and the assurance activities: what was tested, issues found, a conclusion statement, who did it and when, and review and approval. It also recommends digital records such as system logs and audit trails over paper or screenshots as objective evidence. Apply the same discipline to review records. Link each finding to the underlying log, ticket or test, so a reader can follow it without asking you.

Track remediation to closure inside the quality system, not in a spreadsheet beside it. When a CAPA is closed, check that it worked. Our piece on [CAPA effectiveness checks](https://blog.qualitum.ai/capa-effectiveness-check) shows one way to do it.

## Why periodic review is where inspection readiness is won

Inspectors read a periodic review as a sign of how well you control a system between audits. If the review is on schedule, its rationale is documented and its actions close, you have shown a living quality system. If reviews are late, copied forward from the last cycle or silent on cumulative changes, you have shown the opposite.

The weakness in most programs is not intent but effort. Each review means pulling change records from one tool, incident data from another and audit-trail exports from the system itself, then reconciling them by hand. That is a quiet tax on validation teams, paid again every cycle, and it grows with the number of systems. A [continuous audit readiness](https://blog.qualitum.ai/continuous-audit-readiness) approach spreads that effort across the year, so the review is a snapshot of evidence that already exists.

## Where automation helps

The steps above are where manual effort concentrates: assembling change history, checking traceability from requirement to test, reviewing executed evidence and keeping records consistent. Qualitum's platform is built for this part of the lifecycle. It maintains a live traceability matrix, handles deviation and CAPA workflows, integrates with major quality management systems, and checks every record against ALCOA+ at write time and at review time, while human signatures remain authoritative. In practice, that means the pack a reviewer needs is already traceable when the review starts.

The [AI Trace Agent](https://qualitum.ai/agents/trace) keeps a live trace graph that flags every change, which feeds directly into the cumulative-change question. The [executed protocol and evidence review](https://qualitum.ai/use-cases/evidence-review) use case covers review of executed tests before QA sees them, and the [AI Gap Agent](https://qualitum.ai/agents/gap) targets gaps before an auditor finds them.

## Qualitum for your review program

If your periodic reviews depend on assembling evidence by hand, the [Validate·AI and Operate·AI platform](https://qualitum.ai/platform) is designed to take that burden off your team. Qualitum is deployed privately within your infrastructure, with zero data egress, customer-managed encryption and out-of-the-box alignment with GxP, Annex 11 and 21 CFR Part 11. Our customers see more than 70% time savings in authoring. Engagements begin with a paid pilot, so you can apply the platform to a defined set of systems first.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

To discuss which of your systems to start with, see the [Qualitum site](https://qualitum.ai) and request a pilot.

## Our perspective

> Periodic review is often treated as paperwork owed to the auditor. We see it differently: it is the moment a quality system shows whether it actually knows its own state.
>
> The regulations are consistent on the principle. Frequency is a risk decision, the scope covers change, incidents, data integrity and security, and the conclusion must be documented. What they cannot do is make the evidence easy to gather. When that evidence lives in five tools, every review becomes a project, and projects get postponed.
>
> That is why we designed Qualitum around evidence that stays current. Every record is ALCOA+ checked when it is written and again when it is reviewed. The traceability matrix updates as things change. Human signatures stay authoritative, because accountability belongs to people. Agents do the assembling and checking, so your experts spend their time on judgment: is this system still fit for its intended use, and what do we do about it?
>
> If your review calendar keeps slipping, the fix is rarely more reminders. It is making the review cheap enough to run on time.
>
> *Matt*

## FAQ

### How often should a computerized system undergo periodic review?

No regulation fixes an interval. Frequency must be based on a documented risk assessment of system criticality and the cumulative effect of changes, as PIC/S PI 041-1 and the draft Annex 11 describe. Many sites use 12, 24 and 36 months for critical, direct-impact and indirect-impact systems, and add event triggers such as major upgrades.

### Is the draft Annex 11 already in force?

No. The European Commission published the revised draft in July 2025, and as of November 2026 EudraLex still lists the January 2011 revision. The draft adds a dedicated periodic review section, so many teams are aligning procedures with it now.

### Does CSA replace periodic review?

No. FDA's CSA guidance describes a risk-based approach to establishing and maintaining confidence that software is fit for intended use and in a validated state throughout its life cycle. Periodic review is a practical way to show that confidence is maintained over time.

### What evidence should a review record contain?

The scope and period, the records examined, a conclusion on validated state, rated findings, actions with owners and due dates, and interim controls. Prefer digital records such as logs and audit trails over screenshots, and link each finding to its source.

### What happens at the end of a system's life?

The draft Annex 11 calls for a final review when a system is taken out of use. Build it into your retirement procedure, including archival and data access for the required retention period.

## Sources

- [Annex 11: Computerised Systems, draft (European Commission, 2025)](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [PIC/S PI 041-1 Guidance on Data Integrity (2021)](https://www.gmp-navigator.com/files/guidemgr/PI%20041-1.pdf)
- [Health Canada GUI-0050, Annex 11 guide on computerized systems (2021)](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html)
- [FDA Computer Software Assurance guidance (2026)](https://www.fda.gov/media/188844/download)
- [EDQM Validation of Computerised Systems core document (2018)](https://www.edqm.eu/documents/52006/128968/guidelines-omcl-computerised-systems-core-document-march2018.pdf/d219100d-db90-2907-4a7a-3966a93e32b4?t=1628491794338)
- [The Essential Guide to Computer System Validation (PMC, 2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11416705/)
- [cefic APIC Practical Risk-Based Guide for Managing Data Integrity (2019)](https://apic.cefic.org/wp-content/uploads/2021/10/Data_Integrity_Best_Practices_Guide_for_API_FINAL_March-2019.pdf)

## Recommended

- [Log Review Frequency in GxP: How Often to Review](https://blog.qualitum.ai/log-review-frequency)
- [CSV Documentation Best Practices for GxP Teams](https://blog.qualitum.ai/csv-documentation-best-practices)
- [Change Impact Assessment for CSV/CSA: A Validation Lead's Guide](https://blog.qualitum.ai/change-impact-assessment)
- [Inspection Ready CSV Risk Assessment for QA: FDA CSA and ICH Q9\(R1\)](https://blog.qualitum.ai/csv-risk-assessment)

## FAQ
### How often should a computerized system undergo periodic review?
No regulation fixes an interval. Frequency must be based on a documented risk assessment of system criticality and the cumulative effect of changes, as PIC/S PI 041-1 and the draft Annex 11 describe. Many sites use 12, 24 and 36 months for critical, direct-impact and indirect-impact systems, and add event triggers such as major upgrades.

### Is the draft Annex 11 already in force?
No. The European Commission published the revised draft in July 2025, and as of November 2026 EudraLex still lists the January 2011 revision. The draft adds a dedicated periodic review section, so many teams are aligning procedures with it now.

### Does CSA replace periodic review?
No. FDA's CSA guidance describes a risk-based approach to establishing and maintaining confidence that software is fit for intended use and in a validated state throughout its life cycle. Periodic review is a practical way to show that confidence is maintained over time.

### What evidence should a review record contain?
The scope and period, the records examined, a conclusion on validated state, rated findings, actions with owners and due dates, and interim controls. Prefer digital records such as logs and audit trails over screenshots, and link each finding to its source.

### What happens at the end of a system's life?
The draft Annex 11 calls for a final review when a system is taken out of use. Build it into your retirement procedure, including archival and data access for the required retention period.
