---
title: ALCOA+ Data Integrity: What Each Principle Demands of Your GxP Records
date: 2026-12-12
description: What ALCOA+ requires of GxP records, where audit trails and electronic data fail, and how to keep evidence inspection-ready without manual rework.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1796929426764_Analyst-reviewing-a-chromatographic-run-history.jpeg
coverAlt: Analyst reviewing a chromatographic run history
---

ALCOA+ data integrity means every GxP record is attributable, legible, contemporaneous, original and accurate, and also complete, consistent, enduring and available for its whole retention period. Most findings don't come from teams who've never heard of the acronym. They come from records that were fine when written and can't be reconstructed when an inspector asks. At Qualitum, every record is ALCOA+ checked at write-time and again at review-time, so the check happens when the evidence is created and not in the fire drill before an audit.

## TL;DR

- ALCOA+ has nine attributes, defined by [WHO in TRS 1033, Annex 4](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf), and they apply across the whole data life cycle, not just to the final value.
- Electronic systems are where most failures sit: audit trails that are off, never reviewed, or can't show old values.
- Controls should scale to data criticality: a documented data-integrity risk assessment comes first, then the controls.
- Checking at write-time and at review-time catches gaps while they are cheap to fix.

## Table of Contents

- [What the nine attributes require in practice](#what-the-nine-attributes-require-in-practice)
- [Where electronic records go wrong](#where-electronic-records-go-wrong)
- [Checking your own integrity: a risk-based approach](#checking-your-own-integrity-a-risk-based-approach)
- [Corrections, retention and retrieval](#corrections-retention-and-retrieval)
- [Where the time goes, and what changes it](#where-the-time-goes-and-what-changes-it)
- [Perspective](#perspective)
- [See it on your own validation records](#see-it-on-your-own-validation-records)
- [FAQ](#faq)
- [Sources](#sources)

## What the nine attributes require in practice

WHO's 2021 guideline lists the attributes as [attributable, legible, contemporaneous, original and accurate, plus complete, consistent, enduring and available](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf) across the data life cycle and the defined retention period. The useful way to read them is as questions you can put to any record.

Attributable: who did this, and when? In an electronic system that means individual log-ins. Shared accounts break this attribute immediately, and so does an operator who signs for a colleague's work.

Legible and enduring: can someone read it in year eight? WHO recommends indelible ink and controlled forms on paper, and records that stay readable for the whole retention period. For electronic data that includes the viewer, not only the file.

Contemporaneous and original: was it recorded at the time of the activity, in the first capture? Transcribing from a scrap of paper or a sticky note into the official record fails both. WHO recommends automated data capture where possible and avoiding unnecessary transcription.

Accurate, complete, consistent: do the values match the activity, with nothing missing, and does the sequence of dates and times make sense? A test run that was aborted and then repeated is the classic completeness problem. FDA's 2018 guidance says [finished, incomplete and aborted chromatographic injections](https://www.fda.gov/media/119267/download) should be saved to durable media at each step, and that aborted or incomplete injections should be investigated and justified.

Available: can you retrieve it, with its metadata, when an inspector asks? Retrievability for the full retention period is part of the definition, which is why backup and restore are validation topics too (see our note on [what to capture in backup validation records](https://blog.qualitum.ai/backup-validation-records)).

EMA goes one step further. Its 2023 [guideline on computerised systems in clinical trials](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf) uses ALCOA++, adding traceability of data and of changes throughout the life cycle. For clinical research managers this matters: it's the change history, not just the final value, that gets examined. For a deeper walk through each letter, see our guide to [what each ALCOA+ principle requires](https://blog.qualitum.ai/alcoa-compliance).

## Where electronic records go wrong

Paper failures are visible: overwritten numbers, missing initials. Electronic failures hide. The system looks tidy while the history behind a result is gone.

FDA defines an audit trail as a [secure, computer-generated, time-stamped record](https://www.fda.gov/media/119267/download) that lets you reconstruct events in the creation, modification or deletion of an electronic record. For an HPLC run the same guidance expects the user, run date and time, integration parameters and any reprocessing details, with a justification for reprocessing. Take a typical case: an analyst reintegrates a peak after a result comes out near the limit. If the audit trail is disabled, or nobody reads it, you can't show why the second value replaced the first. That is an attributable, original and complete failure in one event.

Typical audit trail problems fall into a handful of patterns: trails switched off for convenience, shared administrator accounts, clocks that drift, and review that is signed without anyone opening the trail. Our piece on [audit trail violations in GxP](https://blog.qualitum.ai/audit-trail-violations) catalogs them, and [seven design elements for audit trails](https://blog.qualitum.ai/audit-trail-design) covers what to specify when you buy or build a system.

Who reviews? Under FDA's guidance, personnel who review the associated CGMP record also review the relevant audit trail. Where a regulation sets review timing, the audit trail follows it; otherwise frequency is risk-based. That makes audit trail review part of normal batch or study record review, not a separate annual project.

Static and dynamic data cause a related trap. A PDF printout of a chromatogram is not the dynamic record you can reprocess. If your procedure treats the printout as the original, you've lost the data an inspector will ask for. We explain the distinction in [static vs dynamic data](https://blog.qualitum.ai/static-vs-dynamic-data).

## Checking your own integrity: a risk-based approach

WHO recommends a documented risk assessment that maps the processes and systems that generate or obtain data, plus regular review of paper and electronic records, data, metadata and audit trails. MHRA's March 2018 guidance likewise asks for a [documented, risk-based state of control](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf), for example a data-integrity risk assessment mapping processes, data formats, controls, criticality and inherent risks. The same guidance says routine forensic checking is not expected; periodic audits are how you find opportunities for failure. If you work with UK sites, our [MHRA data integrity guide for US teams](https://blog.qualitum.ai/mhra-data-integrity) shows how it lines up with FDA practice.

A workable sequence looks like this:

1. List every system and paper process that creates GxP data: instruments, LIMS, MES, eQMS, spreadsheets, logbooks.
2. Rate each by the criticality of its data and by inherent risk, such as whether a user can delete or overwrite.
3. Check the controls on each: individual access, enabled audit trails, accurate system time, validated backup and restore.
4. Rank the gaps and close the high-criticality ones first.

The same logic applies to risk-based oversight outside pharma. A [healthcare audit trail explainer](https://myltcapps.com/blog/audit-trail-healthcare) shows what a trail proves and what it can't, which is a useful frame when you decide how deep review should go for lower-risk data. For pharma-specific ranking, see [how to find, rank and close data integrity gaps](https://blog.qualitum.ai/data-integrity-gaps).

## Corrections, retention and retrieval

Corrections are where original and complete meet. On paper, WHO describes a transparent single-line correction that leaves the original readable and records who corrected it, when and why. Electronically, the change should preserve the old value and capture the user, time and reason in an audit trail.

Retention needs the metadata that lets you reconstruct the activity, not only the result. Define retention periods in procedures, protect backups and archives, validate restoration, and make sure records stay readable and retrievable for the full period. Destruction at the end is itself controlled and documented. Practical examples of all this are collected in [ALCOA+ examples every pharma team should know](https://blog.qualitum.ai/alcoa-examples).

## Where the time goes, and what changes it

The controls above are not hard to understand. They are hard to evidence at scale. Validation packages (URS, FS, IQ, OQ, PQ) contain hundreds of records, and each has to be attributable, complete and consistent with the others. Checking that by hand at review time means a reviewer rereads executed protocols for missing signatures, unexplained edits and mismatched dates. It's a quiet tax on every validation cycle, and it grows with the number of systems.

![Where the time goes, and what changes it](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796929491848_Where-the-time-goes-and-what-changes-it.jpeg)

That is the problem a write-time check addresses. When a record is checked as it's authored, a missing reason for change or an inconsistent date is flagged before it enters the package, and the second check at review catches what slipped through. The wider approach is laid out in our [data integrity by design playbook](https://blog.qualitum.ai/data-integrity-by-design) and the [data integrity compliance playbook](https://blog.qualitum.ai/data-integrity-compliance).

## Perspective

> We think ALCOA+ is best treated as a property of how records are made, not a review step bolted on at the end. A checklist applied before an inspection finds problems when they're expensive: the person who made the entry has moved on, the system has been upgraded, and the reason for a change can't be recovered.
>
> So we built Qualitum around two checks on every record, one at write-time and one at review-time. Human signatures remain authoritative, and the platform is deployed privately inside the customer's infrastructure with zero data egress, so the evidence stays where your quality system expects it. Our customers see over 70% time savings in authoring, and the checks are the reason the faster cycle doesn't cost defensibility.
>
> If your team spends its audit preparation reading its own records for gaps, that effort is better spent on the decisions only your people can make.
>
> *Matt*

## See it on your own validation records

Qualitum's [Validate·AI and Operate·AI](https://qualitum.ai/platform) cover the validation lifecycle from URS through PQ, with a live traceability matrix, audit trails and deviation and CAPA handling, integrated with existing quality management systems. Contracts are annual and begin with a paid pilot, so you can see ALCOA+ checking run on your own documentation before an enterprise rollout. [Start with a pilot](https://qualitum.ai).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

## FAQ

### What is the difference between ALCOA, ALCOA+ and ALCOA++?

ALCOA covers attributable, legible, contemporaneous, original and accurate. ALCOA+ adds complete, consistent, enduring and available. EMA's 2023 clinical-trial guideline uses ALCOA++, which also adds traceability of data and changes across the life cycle.

### How do I check the integrity of data?

Start with a documented risk assessment of the systems and processes that generate data. Then review records, metadata and audit trails on a risk basis, and confirm controls such as individual access, accurate system time and validated backup and restore.

### Who reviews audit trails?

Under FDA's 2018 guidance, the people who review the associated CGMP record review the relevant audit trail. Timing follows any regulation that specifies it, and is otherwise risk-based.

### Can you give an example of ALCOA+ in practice?

A corrected paper entry shows it well: a single line through the old value, with the original still readable, plus the corrector's initials, the date and the reason. The electronic equivalent keeps the previous value and logs the user, time and reason in the audit trail.

## Sources

- [WHO TRS 1033, Annex 4: Guideline on data integrity (2021)](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)
- [FDA, Data Integrity and Compliance With Drug CGMP: Questions and Answers (December 2018)](https://www.fda.gov/media/119267/download)
- [EMA, Guideline on computerised systems and electronic data in clinical trials (2023)](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf)
- [MHRA, GxP Data Integrity Guidance and Definitions (March 2018)](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf)
- [What an Audit Trail in Healthcare Actually Proves](https://myltcapps.com/blog/audit-trail-healthcare)

## Recommended

- [ALCOA+ Compliance: What Each Principle Requires in Practice](https://blog.qualitum.ai/alcoa-compliance)
- [Data Integrity Compliance for Pharma: A Practical Playbook](https://blog.qualitum.ai/data-integrity-compliance)
- [ALCOA+ Examples Every Pharma Team Should Know](https://blog.qualitum.ai/alcoa-examples)
- [Static vs Dynamic Data: What GxP Records Really Require](https://blog.qualitum.ai/static-vs-dynamic-data)

## FAQ
### What is the difference between ALCOA, ALCOA+ and ALCOA++?
ALCOA covers attributable, legible, contemporaneous, original and accurate. ALCOA+ adds complete, consistent, enduring and available. EMA's 2023 clinical-trial guideline uses ALCOA++, which also adds traceability of data and changes across the life cycle.

### How do I check the integrity of data?
Start with a documented risk assessment of the systems and processes that generate data. Then review records, metadata and audit trails on a risk basis, and confirm controls such as individual access, accurate system time and validated backup and restore.

### Who reviews audit trails?
Under FDA's 2018 guidance, the people who review the associated CGMP record review the relevant audit trail. Timing follows any regulation that specifies it, and is otherwise risk-based.

### Can you give an example of ALCOA+ in practice?
A corrected paper entry shows it well: a single line through the old value, with the original still readable, plus the corrector's initials, the date and the reason. The electronic equivalent keeps the previous value and logs the user, time and reason in the audit trail.
