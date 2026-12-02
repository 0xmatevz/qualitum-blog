---
title: Contemporaneous Records Enforcement in GxP: What Inspectors Cite
date: 2026-12-02
description: How regulators enforce contemporaneous, legible and attributable records in GxP, what recent FDA warning letters cite, and how to control late entries and attachments.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1796061728076_Operator-records-a-production-step-as-performed.jpeg
coverAlt: Operator records a production step as performed
---

Contemporaneous records enforcement comes down to one question an inspector asks of every entry: was it made when the work happened, by an identifiable person or system, in a form that can still be read and verified? Regulators enforce it through audit trails, timestamps, review of raw data and, when those fail, warning letters. The most reliable control is a record checked against ALCOA+ at the moment it is written and again at review, which is how Qualitum's platform is built.

## TL;DR

- Contemporaneous means entries are made as the task is performed or observed. [FDA's good documentation practices material](https://www.fda.gov/media/185615/download) says entries must not be backdated, postdated or pre-completed, and late entries must be fully justified and supported by other documents.
- Attribution depends on metadata: user, timestamp, values before and after a change, and the reason for the change.
- Recent FDA warning letters cite backdated signatures, destroyed originals, shared administrator access and disabled audit trails.
- Attachments such as scans, images and instrument outputs fall under the same data-integrity expectations as the entries around them.
- Checking each record at write-time and review-time catches problems before an inspector does.

## Table of Contents

- [What "contemporaneous" means in an inspection](#what-contemporaneous-means-in-an-inspection)
- [How regulators enforce it: what recent warning letters cite](#how-regulators-enforce-it-what-recent-warning-letters-cite)
- [Controls for late entries, corrections and timestamps](#controls-for-late-entries-corrections-and-timestamps)
- [Attributable and legible records: what the controls look like](#attributable-and-legible-records-what-the-controls-look-like)
- [ALCOA+ for attachments](#alcoa-for-attachments)
- [Why checking at write-time and review-time works](#why-checking-at-write-time-and-review-time-works)
- [Where Qualitum fits](#where-qualitum-fits)
- [FAQ](#faq)
- [Sources](#sources)

## What "contemporaneous" means in an inspection

ALCOA+ is the set of data-integrity attributes regulators use. [WHO's 2021 data integrity guideline (TRS 1033, Annex 4)](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf) lists them as attributable, legible, contemporaneous, original, accurate, complete, consistent, enduring and available throughout the retention period. It applies to paper, electronic and hybrid GxP records.

Contemporaneous is the one most often broken, because it is a matter of timing, not format. FDA's guidance says records are signed and dated with the date and/or time the data are collected or entered, and that entries are made as the task is performed or observed. A late entry is not forbidden, but it must be fully justified and supported by other documents.

![On-time entries compared with justified late entries](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796061759752_On-time-entries-compared-with-justified-late-entries.jpeg)

For clinical work, [FDA's September 2025 E6(R3) guidance](https://www.fda.gov/media/169090/download) says investigators should maintain source records that are attributable, legible, contemporaneous, original, accurate and complete. Changes should be traceable, should not obscure the original and should be explained where necessary. In the EU, [the EMA page for ICH E6(R3)](https://www.ema.europa.eu/en/scientific-guidelines/ich-e6-good-clinical-practice) states that the overarching principles and Annex 1 took effect on 23 July 2025, with Annex 2 scheduled for 15 January 2027.

## How regulators enforce it: what recent warning letters cite

Enforcement rarely names "contemporaneous" alone. It shows up as falsified timing, missing originals and controls that could not have caught either. The patterns below come from FDA warning letters.

| Case | What FDA cited |
|---|---|
| [MMC Healthcare, 2024](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/mmc-healthcare-ltd-684644-09242024) | Data added, signatures backdated and pages replaced in a process-validation report; a second report also had backdated approval marks |
| [Jiangsu Hengrui, 2024](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/jiangsu-hengrui-pharmaceuticals-co-ltd-679790-07112024) | Original CGMP records discarded and production documents replaced after reported errors |
| [Cipla, 2023](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/cipla-limited-660904-11172023) | Destruction of CGMP records, including torn printer weigh slips; the response was inadequate because it did not assess wider scope or product impact |
| [Miami University laboratory, 2022](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/miami-university-department-chemistry-and-biochemistry-623494-04202022) | Arbitrary analytical values entered over several years, shared administrator access, no audit trails or backups, unvalidated software |
| [BBC Group, 2021](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/bbc-group-limited-614659-08042021) | Lost GC data, static records, disabled audit trails and uncontrolled spreadsheets; no evidence that controls were effective |
| [Pritam International, 2026](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/pritam-international-private-limited-738079-10272026) | Inconsistent microbiological plates and sample labels; FDA asked for sample custody, unique labels, signatures, timestamps and time-stamped plate images |

Three lessons recur.

**Backdating is a leadership problem as well as a records problem.** In the MMC letter, several managers admitted taking part. A system that only records what people type cannot stop that. It needs checks at the point of writing.

**Periodic raw-data review matters.** The Miami letter said raw analytical data had not been reviewed since CGMP testing began, and arbitrary values were entered over multiple years. Review that never looks behind the report will not see a pattern like that.

**The response is judged too.** FDA faulted both BBC Group and Cipla for responses that lacked proof of effective controls or a wider scope assessment. A fix for one record does not answer a systemic finding.

## Controls for late entries, corrections and timestamps

A practical control set follows directly from the guidance.

1. **Record at the point of work.** [EMA's 2023 guideline on computerised systems in clinical trials](https://www.ema.europa.eu/system/files/documents/regulatory-procedural-guideline/guideline_on_computerised_systems_and_electronic_data_in_clinical_trials_en.pdf) says data should be captured at the time of observation, with observation and storage times held as metadata.
2. **Take the clock out of human hands.** The same guideline says accurate date and time should be captured automatically and linked to an external standard. WHO adds that time-zone synchronization should be configured and verified, and that changes to dates and times should be restricted.
3. **Define a late-entry route.** Allow it, require a justification, and link supporting documents. Never allow pre-completion.
4. **Correct without obscuring.** Per FDA's guidance, the original stays visible and the correction identifies who changed it and when.
5. **Protect the audit trail.** [FDA's October 2024 Q&A on electronic records in clinical investigations](https://www.fda.gov/media/166215/download) says audit trails should capture changes, who made them, date and time, old and new values and reasons where applicable. They should be protected from modification or disabling and kept at least as long as the related record. WHO says to restrict the ability to enable or disable them.

Our own guides go further on [trusted timestamps in GxP](https://blog.qualitum.ai/trusted-timestamp-compliance) and [audit trail violations and how to prevent them](https://blog.qualitum.ai/audit-trail-violations).

## Attributable and legible records: what the controls look like

### Attribution

EMA's guideline says metadata such as user, timestamp, before-and-after values and the reason for a change are integral to the original record. Losing them can compromise integrity or make data unusable. In practice this means unique accounts, no shared logins and no shared administrator access, which is exactly what the BBC Group and Miami letters cited.

Signatures need the same care. WHO says an electronic signature should be attributable to an individual, protected from alteration, permanently linked to the record and date- and time-stamped. A pasted signature image is inadequate unless it comes from a validated electronic-signature process.

### Legibility

Legible is more than handwriting. EMA says data should remain readable for review in their original context, and that changes such as compression, encryption and coding should be completely reversible. A record that cannot be opened, or that loses its context when migrated, fails the test even if it was perfectly written.

## ALCOA+ for attachments

Attachments are where contemporaneous evidence often breaks: a scan uploaded days later, a screenshot with no source, an instrument printout stapled to a form. WHO treats photographs, videos, imagery and other media as subject to data-integrity considerations, and says a true copy should be verified as holding the same information, including context, content and structure.

A workable attachment rule has four parts:

- The attachment is linked to the entry it supports, with its own user and timestamp.
- A scan is verified as a true copy by a named person.
- Instrument outputs keep their dynamic data and metadata, not only a static printout. See our note on [static versus dynamic data](https://blog.qualitum.ai/static-vs-dynamic-data).
- Time-stamped images are captured at the time of the observation, as FDA asked for plate images in the Pritam letter.

If an activity is outsourced, responsibility stays with you: WHO says contract givers remain ultimately responsible for the integrity of data supplied by contract acceptors. A [data security and responsibility overview from another sector](https://zibadesk.com/au/data-security) shows the same principle in outsourced settings.

For teams reviewing the way work is recorded in documents, a piece on [document version control for SOPs](https://boss.healthcare/post/document-version-control) covers the basics of tracking changes in working documents.

## Why checking at write-time and review-time works

Most of what inspectors cite could have been caught earlier. A date that precedes the work, a signature without a user, an attachment with no linked entry: each is detectable when the record is written. Waiting for periodic review turns every one into a finding.

That is the design behind Qualitum. Every record is ALCOA+ checked at write-time and at review-time, and human signatures remain authoritative. Our write-time approach is explained in [five audit fields validation teams must test](https://blog.qualitum.ai/write-time-alcoa), and the wider method in the [data integrity compliance playbook](https://blog.qualitum.ai/data-integrity-compliance).

> ## Perspective
>
> We built Qualitum on a simple observation: the cheapest place to fix a record is the moment it is written. Validation evidence, from URS through IQ, OQ and PQ, is a chain of records, and a chain is only as defensible as its weakest entry. A fire drill before an audit is a quiet tax on every validation team, paid in hours spent reconstructing what should have been captured once.
>
> That is why every record in our platform is ALCOA+ checked at write-time and review-time, and why human signatures stay authoritative. Agents author the documentation burden away, and people keep the decisions. Deployed privately inside your infrastructure, with zero data egress, the evidence stays yours and stays traceable.
>
> The warning letters above describe failures of timing, attribution and review. We think those are the failures software should catch before a person has to.
>
> *Matt*

## Where Qualitum fits

If your validation records live in documents, spreadsheets and manual review cycles, [Validate·AI and Operate·AI](https://qualitum.ai/platform) bring agent-authored validation lifecycle management, a live traceability matrix and data-integrity enforcement under one roof, with integrations to major quality management systems. Teams start with a [paid pilot](https://qualitum.ai) before an annual rollout.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

To see how evidence is reviewed before it reaches QA, read about [executed protocol and evidence review](https://qualitum.ai/use-cases/evidence-review).

## FAQ

### Can a late entry ever be acceptable?

Yes, if it is clearly marked as late, fully justified and supported by other documents, per FDA's good documentation practices. It must never be backdated or presented as if made at the time of the work.

### What makes a record attributable?

It identifies who or which system created or changed it, through metadata including user, timestamp, old and new values and the reason for change. Shared accounts and pasted signature images do not meet that standard unless produced by a validated e-signature process.

### Do scans and instrument outputs need ALCOA+ too?

Yes. WHO applies data-integrity considerations to images and other media, and expects true copies to be verified as holding the same content, context and structure as the original.

### How long must audit trails be kept?

FDA's October 2024 Q&A says audit trails should be retained at least as long as the related electronic record, and protected from modification or disabling.

## Sources

- [FDA, Good Documentation Practices](https://www.fda.gov/media/185615/download)
- [WHO TRS 1033, Annex 4: data integrity guideline](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)
- [FDA, E6(R3) Good Clinical Practice guidance](https://www.fda.gov/media/169090/download)
- [EMA, ICH E6 Good clinical practice](https://www.ema.europa.eu/en/scientific-guidelines/ich-e6-good-clinical-practice)
- [EMA, Guideline on computerised systems and electronic data in clinical trials](https://www.ema.europa.eu/system/files/documents/regulatory-procedural-guideline/guideline_on_computerised_systems_and_electronic_data_in_clinical_trials_en.pdf)
- [FDA, Electronic Systems, Electronic Records, and Electronic Signatures in Clinical Investigations](https://www.fda.gov/media/166215/download)
- [FDA warning letter, MMC Healthcare, 2024](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/mmc-healthcare-ltd-684644-09242024)
- [FDA warning letter, Jiangsu Hengrui, 2024](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/jiangsu-hengrui-pharmaceuticals-co-ltd-679790-07112024)
- [FDA warning letter, Cipla, 2023](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/cipla-limited-660904-11172023)
- [FDA warning letter, Miami University, 2022](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/miami-university-department-chemistry-and-biochemistry-623494-04202022)
- [FDA warning letter, BBC Group, 2021](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/bbc-group-limited-614659-08042021)
- [FDA warning letter, Pritam International, 2026](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/pritam-international-private-limited-738079-10272026)

## Recommended

- [Audit Trail Violations in GxP: What They Are and How to Prevent Them](https://blog.qualitum.ai/audit-trail-violations)
- [Pass Inspections: GxP Audit Trail Design for Procurement, 7 Elements](https://blog.qualitum.ai/audit-trail-design)
- [Continuous Audit Readiness in GxP: A Practical Guide](https://blog.qualitum.ai/continuous-audit-readiness)
- [Static vs Dynamic Data: What GxP Records Really Require](https://blog.qualitum.ai/static-vs-dynamic-data)

## FAQ
### Can a late entry ever be acceptable?
Yes, if it is clearly marked as late, fully justified and supported by other documents, per FDA's good documentation practices. It must never be backdated or presented as if made at the time of the work.

### What makes a record attributable?
It identifies who or which system created or changed it, through metadata including user, timestamp, old and new values and the reason for change. Shared accounts and pasted signature images do not meet that standard unless produced by a validated e-signature process.

### Do scans and instrument outputs need ALCOA+ too?
Yes. WHO applies data-integrity considerations to images and other media, and expects true copies to be verified as holding the same content, context and structure as the original.

### How long must audit trails be kept?
FDA's October 2024 Q&A says audit trails should be retained at least as long as the related electronic record, and protected from modification or disabling.
