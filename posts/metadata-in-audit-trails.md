---
title: Metadata in Audit Trails: What GxP Records Must Capture
date: 2026-12-18
description: What metadata a GxP audit trail must hold for every change, how FDA, MHRA, WHO and EMA expect it to be secured and reviewed, and how to keep it inspection-ready.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797454883883_HPLC-system-beside-its-data-workstation.jpeg
coverAlt: HPLC system beside its data workstation
---

An inspector opens a batch record, sees a result, and asks one question: who changed it, when, from what, and why? If the answer lives in a spreadsheet, an email or someone's memory, you have a data integrity finding. The answer should come from the audit trail metadata attached to the record itself. Regulators treat that metadata as part of the original record, and the practical way to keep it complete is to check it at the moment each record is written, which is how we built Qualitum to work.

## TL;DR

- Metadata is the context that gives data meaning (user, date and time, instrument, units, parameters). An audit trail is a form of metadata that records creation, modification and deletion.
- Every regulator you answer to expects the same core fields for a change: who, what (old and new value), when and, where applicable, why.
- Audit trails must be switched on, locked against users, and reviewed on a risk basis, with a documented procedure.
- Gaps usually appear in legacy systems, supplier systems and administrator actions, not in the audit trail screen itself.
- Checking each record against ALCOA+ at write time and review time removes the pre-inspection fire drill.

## Table of Contents

- [What metadata means in a GxP audit trail](#what-metadata-means-in-a-gxp-audit-trail)
- [The fields every change must carry](#the-fields-every-change-must-carry)
- [Controls that keep the metadata trustworthy](#controls-that-keep-the-metadata-trustworthy)
- [Reviewing the metadata](#reviewing-the-metadata)
- [Where the metadata gaps usually are](#where-the-metadata-gaps-usually-are)
- [Checking at write time instead of before the audit](#checking-at-write-time-instead-of-before-the-audit)
- [Our perspective](#our-perspective)
- [How Qualitum fits](#how-qualitum-fits)
- [FAQ](#faq)
- [Sources](#sources)

## What metadata means in a GxP audit trail

The [MHRA GxP data integrity guidance](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf) (March 2018) defines metadata as data that describe the attributes of other data and give them context and meaning. It treats an audit trail as one form of metadata, holding information about creation, modification or deletion of GxP records. Metadata is an integral part of the original record, and without it the data has no meaning.

The [WHO guideline on data integrity](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf) (TRS 1033, Annex 4, 2021) makes the point with a simple case: the number 8 means nothing until you know whether it is mg, g or kg. It lists time and date stamps, operator ID, instrument ID, processing parameters, sequence files and audit trails as examples, and says metadata needed to evaluate the data should be securely linked to it and subject to adequate review.

The [FDA's data integrity Q&A](https://www.fda.gov/media/119267/download) (December 2018) goes in the same direction. It calls metadata the contextual information required to understand data, and expects data to be kept for the full retention period with all the metadata needed to reconstruct the CGMP activity, with the relationships preserved in a secure and traceable manner.

So two things sit side by side. The record holds the value. The metadata, including the audit trail, holds the story of that value. Lose the link between them and the record is no longer defensible, even if the number is right. If you want a plain-language definition of metadata for regulated records outside pharma, [this explainer on audit logs and metadata in healthcare](https://meddle.com.au/blog/audit-logs-healthcare) covers the basics.

## The fields every change must carry

The regulators word it differently, but the list converges. This is what each asks to see for a change to a GxP record.

| Source | Who | What | When | Why |
|---|---|---|---|---|
| [MHRA, 2018](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf) | Person making the change | All changes or deletions, with previous and original data retained | Date and time stamp, time zone where applicable | Reason recorded |
| [FDA clinical investigations Q&A, October 2024](https://www.fda.gov/media/166215/download) | User ID and user role | Old value and new value | Date and time of entry or modification | Reason, if applicable |
| [EMA clinical trials guideline, 2023](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf) | Username, role, organisation | Field and data identifiers, previous and current value | Date and timestamp | Where applicable |
| [Draft revised EU GMP Annex 11, 12.2](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) | User, including role | Old and new value | Date and time, time zone if applicable, recorded at the time of the event | System prompts for and registers the reason |
| [PIC/S PI 041-1, 2021](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf) | User who took the action | Action, old and new values | Date and time | Reason, plus the name of anyone authorising a change |

Two details trip teams up. First, the EMA wants changes captured per field, not per page, and visible at data-point level in the live system, exportable as a dynamic data file. A page-level log that says "form edited" fails that. Second, PIC/S adds the person who authorized the change, which many electronic systems never capture because approval happens by email.

### Examples from the lab and the clinic

For an HPLC run, the FDA expects the audit trail to show the user name, the date and time of the run, the integration parameters used, and any reprocessing with its justification. [WHO's chromatography guideline](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/trs1025/trs1025-annex4.pdf) (TRS 1025, Annex 4) wants full audit trails enabled from software installation and kept on for the system's life, stored as part of the data set for every chromatographic analysis.

In clinical systems, the EMA treats access logs, event logs and queries as metadata too. For ePRO (electronic patient-reported outcome) tools, the timestamp of entry in the capture device and of saving to the hard drive should both be recorded, and the gap between local capture and central upload should be short and traceable.

How much is enough? Not everything. The MHRA says audit trail review doesn't need to cover every system activity such as log on and log off or keystrokes. The FDA clinical Q&A agrees that keystrokes aren't required, but deliberate actions like save or submit are, along with edits to completed fields. When an edit check prompts a correction, keep the original response, the fact that the check fired, and the change made.

![Examples from the lab and the clinic](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797454968004_Examples-from-the-lab-and-the-clinic.jpeg)

## Controls that keep the metadata trustworthy

A complete field list means little if someone can switch the trail off. The expectations are consistent:

- **On and locked.** The draft Annex 11 says audit trail functionality should be enabled and locked at all times, with no user able to edit its data. WHO paragraph 11.11 wants GxP-relevant audit trails enabled at installation, kept on, with evidence of enabling and periodic verification across the data life cycle.
- **Administrator actions are logged.** Under the MHRA text, users can't amend or switch off the trail, and if an administrator does, a record of that action must be kept. Draft Annex 11 adds that changes to settings or system time, or deactivation, create their own entry and are limited to an administrator not involved in GMP activities.
- **Protected and readable.** The EMA wants entries protected against change, deletion and access modification, stored in the system in human-readable form. The FDA clinical Q&A asks for searchable, sortable retention where practical and inspection availability for at least as long as the underlying records.
- **Legacy systems need a stated mitigation.** Where a system can't support ALCOA+ by design, WHO paragraph 11.12 accepts add-on software or paper-based controls for defined temporary periods, with the justification documented within set timelines.

The FDA also separates two layers worth keeping in mind: trails that track data (processing parameters, results) and trails that track record or system actions (access attempts, renaming or deleting a file). Designing so data can't be modified without leaving a record is the stated expectation.

Our [guide to GxP audit trail design](https://blog.qualitum.ai/audit-trail-design) walks through seven design elements, and the piece on [audit trail violations](https://blog.qualitum.ai/audit-trail-violations) shows how these controls fail in practice.

## Reviewing the metadata

Collecting metadata is half the job. Under the FDA's data integrity Q&A, the people reviewing a record review its audit trail as part of it, and the quality unit must review and approve all production and control records including audit trails (21 CFR 211.192). Where the regulations set a review frequency, for example after each significant step or before batch release, audit trail review follows the same frequency. Otherwise you set it by risk: data criticality, control mechanisms, effect on product quality.

Draft Annex 11 asks for a documented procedure saying who reviews, what is reviewed and when. Reviews should be independent, targeted, risk-based and timely, normally before batch release, with release-relevant reviews available to the Qualified Person. The MHRA allows review as a list of relevant data or by exception reporting, meaning a validated search that flags predetermined abnormal data or actions, and expects reviewers to have enough system knowledge and access to see the audit trail, raw data and metadata together.

What should a reviewer be hunting for? The EMA lists missing data, signs of manipulation, outliers, entries at unexpected hours, incorrect processing, unauthorized access, device malfunction and training needs. That list makes a workable exception report: filter for edits after approval, entries outside shift patterns, repeated reprocessing, and administrator changes to settings.

The usual failure is volume. A reviewer facing thousands of lines per batch skims, and skimming is what inspectors find. Our [audit trail review guide](https://blog.qualitum.ai/audit-trail-review) covers how to scope a review so it is targeted and still defensible, and the [ALCOA+ primer](https://blog.qualitum.ai/alcoa-data-integrity) shows what each principle asks of the metadata.

![Reviewing the metadata](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797454988189_Reviewing-the-metadata.jpeg)

## Where the metadata gaps usually are

In a validation context, three areas deserve a look before an inspector does it for you.

Supplier and cloud systems: you own the compliance of the record even when the vendor owns the software. Before you buy, confirm which fields the trail captures and whether you can export it. See [what to demand from supplier audit trails](https://blog.qualitum.ai/supplier-audit-trails).

Retention: the metadata has to survive as long as the record and stay linked to it after migrations and archiving. [Data retention validation](https://blog.qualitum.ai/data-retention-validation) explains what to prove.

Multiple jurisdictions: FDA, EMA, MHRA, PIC/S and WHO overlap heavily but not completely, for example on the named authorizer or on access logging for unblinded data. The [global GxP requirements overview](https://blog.qualitum.ai/global-gxp-requirements) maps what applies where.

## Checking at write time instead of before the audit

Most teams find metadata problems late, during a periodic review or the weeks before an inspection. By then the record has been signed, the person has moved on, and the fix is a deviation. Checking each record against ALCOA+ when it is written and again when it is reviewed moves the finding to the day it can still be corrected. The idea is laid out in our piece on [real-time data integrity](https://blog.qualitum.ai/real-time-data-integrity), and the broader programme is in the [data integrity compliance playbook](https://blog.qualitum.ai/data-integrity-compliance).

## Our perspective

> Validation teams don't lose time because audit trails are hard to understand. They lose it because the evidence behind them is assembled by hand: screenshots, exports, cross-references, a reviewer retyping what the system already knows. That is a quiet tax on every validation cycle, and it grows with every system you add.
>
> We built Qualitum around the opposite idea. Validation evidence is authored by agents inside the customer's own infrastructure, every record is ALCOA+ checked at write time and again at review time, and human signatures stay authoritative. The metadata an inspector asks for is produced with the record, not reconstructed afterwards.
>
> If your audit trail review still depends on someone's free afternoon, that is the first process we would automate.
>
> *Matt*

## How Qualitum fits

Qualitum is an automated validation and compliance platform for pharmaceutical, biotech and medical device companies. [Validate·AI and Operate·AI](https://qualitum.ai/platform) cover agent-authored validation lifecycle work, audit trails, a live traceability matrix and data integrity enforcement, deployed privately with integrations to major quality management systems. If you want to see it against one of your own systems, the [Pilot](https://qualitum.ai) is the starting point.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

For evidence review specifically, see how [executed protocols are reviewed before QA sees them](https://qualitum.ai/use-cases/evidence-review).

## FAQ

### What information should be included in an audit trail?

At minimum: who made the change (with role), what changed (old and new value), when (date, time and time zone where applicable) and why, where a reason applies. PIC/S also expects the name of anyone who authorized the change. The record should let a reviewer reconstruct the course of events.

### What is the difference between metadata and an audit trail?

Metadata is the broad category of contextual data: timestamps, user IDs, instrument IDs, units, parameters. An audit trail is a specific form of metadata that records creation, modification and deletion of records. Both must stay securely linked to the original data.

### Do we have to review every audit trail entry?

No. The MHRA says review needn't cover every system activity such as log on and log off or keystrokes. Review is risk-based and targeted, with frequency tied to the process step where the regulations set one, for example before batch release.

### What if a legacy system has no audit trail?

WHO paragraph 11.12 allows mitigation such as add-on software or paper-based controls for a defined temporary period, with the choice justified and documented within set timelines. Plan the replacement or upgrade inside that window.

## Sources

- [MHRA GxP Data Integrity Guidance, March 2018](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf)
- [WHO Guideline on Data Integrity, TRS 1033 Annex 4](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)
- [FDA Data Integrity and Compliance With Drug CGMP, December 2018](https://www.fda.gov/media/119267/download)
- [FDA Electronic Systems, Electronic Records, and Electronic Signatures in Clinical Investigations, October 2024](https://www.fda.gov/media/166215/download)
- [EMA Guideline on computerised systems and electronic data in clinical trials, 2023](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf)
- [Draft revised EU GMP Annex 11](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [PIC/S Guidance on Data Integrity PI 041-1](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf)
- [WHO Guideline on Good Chromatography Practices, TRS 1025 Annex 4](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/trs1025/trs1025-annex4.pdf)
- [Audit logs and metadata in healthcare](https://meddle.com.au/blog/audit-logs-healthcare)

## Recommended

- [Audit Trail Violations in GxP: What They Are and How to Prevent Them](https://blog.qualitum.ai/audit-trail-violations)
- [Pass Inspections: GxP Audit Trail Design for Procurement, 7 Elements](https://blog.qualitum.ai/audit-trail-design)
- [Supplier Audit Trails in GxP: What to Demand and Review](https://blog.qualitum.ai/supplier-audit-trails)
- [Audit Trail Management: Four Layer Architecture for Regulated Teams](https://blog.qualitum.ai/audit-trail-management)

## FAQ
### What information should be included in an audit trail?
At minimum: who made the change (with role), what changed (old and new value), when (date, time and time zone where applicable) and why, where a reason applies. PIC/S also expects the name of anyone who authorized the change. The record should let a reviewer reconstruct the course of events.

### What is the difference between metadata and an audit trail?
Metadata is the broad category of contextual data: timestamps, user IDs, instrument IDs, units, parameters. An audit trail is a specific form of metadata that records creation, modification and deletion of records. Both must stay securely linked to the original data.

### Do we have to review every audit trail entry?
No. The MHRA says review needn't cover every system activity such as log on and log off or keystrokes. Review is risk-based and targeted, with frequency tied to the process step where the regulations set one, for example before batch release.

### What if a legacy system has no audit trail?
WHO paragraph 11.12 allows mitigation such as add-on software or paper-based controls for a defined temporary period, with the choice justified and documented within set timelines. Plan the replacement or upgrade inside that window.
