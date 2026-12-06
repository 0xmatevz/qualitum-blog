---
title: Deviation vs CAPA: How They Differ and How They Connect
date: 2026-12-06
description: A deviation is the event, a CAPA is the fix for its cause. Learn when a deviation needs a CAPA, how to link and close both records, and what regulators expect.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1796401926083_Tablet-press-beside-a-quality-record-holder.jpeg
coverAlt: Tablet press beside a quality-record holder
---

A deviation is the event: something happened that departed from an approved instruction or established control. A CAPA (corrective and preventive action) is the response to the cause: a structured investigation that ends in actions meant to keep the event, or a similar one, from happening again. Every CAPA should trace back to something, but not every deviation earns a CAPA. Most audit findings in this area come from teams that blur the two, closing a deviation with a one-line "retrained operator" or opening a CAPA that nobody can tie back to the record that justified it. Qualitum builds validation and compliance workflows with deviation and CAPA handling in the same platform, so the link between the two records is part of the evidence rather than something rebuilt before an inspection.

## TL;DR

- A deviation records and contains an event; a CAPA removes its root cause or prevents a similar problem elsewhere.
- FDA's quality systems guidance splits CAPA into correction, corrective action and preventive action. Those are three different jobs with different owners.
- Risk decides whether a deviation needs a CAPA. One published SOP uses a score matrix: no CAPA below 10, QA discretion from 10 to 15, CAPA above 15.
- Link, escalate, trend and close both records on purpose. A deviation can close while its CAPA is still open, and the link must show that.
- Effectiveness checks are what turn a CAPA from paperwork into evidence.

## Table of Contents

- [What each record is for](#what-each-record-is-for)
- [Correction, corrective action and preventive action are not the same thing](#correction-corrective-action-and-preventive-action-are-not-the-same-thing)
- [When a deviation needs a CAPA](#when-a-deviation-needs-a-capa)
- [Investigating the deviation well](#investigating-the-deviation-well)
- [Linking, escalating and closing both records](#linking-escalating-and-closing-both-records)
- [Effectiveness checks decide whether the CAPA worked](#effectiveness-checks-decide-whether-the-capa-worked)
- [Where Qualitum fits](#where-qualitum-fits)
- [Perspective](#perspective)
- [FAQ](#faq)
- [Sources](#sources)

## What each record is for

The [NCI Biopharmaceutical Development Program deviations SOP](https://frederick.cancer.gov/media/1879/download?ext=pdf) defines a deviation as an event that departs from established controls for methods, facilities, manufacturing, testing, processing, packing or holding of a drug substance or product. It defines CAPA as a quality system built around a structured investigation: find the root cause, then implement corrective and/or preventive action.

The practical difference is time and scope. A deviation looks backward at one event: what happened, which batches, equipment or records are touched, and what to do with the product. A CAPA looks forward: why did the system allow this, and what changes so it doesn't?

An incident, in many quality systems, is the wider net: any unplanned event, including ones with no GMP impact. A site typically logs it first and promotes it to a formal deviation only when it affects, or could affect, a GMP-relevant control. Your SOP sets that line, so write it down before the argument happens on a live event.

| | Deviation | CAPA |
|---|---|---|
| Trigger | A single event departing from an approved instruction or control | A root cause, a trend, an audit finding, a complaint or a significant deviation |
| Question answered | What happened and what's the impact? | Why did it happen and how do we stop it recurring? |
| Timeframe | Contain now, close within a defined period | Often runs weeks or months, then needs an effectiveness check |
| Main output | Impact assessment, disposition, correction | Corrective and preventive actions, verified effective |
| Typical owner | Process or area owner, with QA review | QA-approved plan with named action owners |

## Correction, corrective action and preventive action are not the same thing

The word CAPA hides three activities. FDA's [Quality Systems Approach to Pharmaceutical CGMP Regulations](https://www.fda.gov/files/drugs/published/Quality-Systems-Approach-to-Pharmaceutical-Current-Good-Manufacturing-Practice-Regulations.pdf) describes remedial corrections of an identified problem, root cause analysis with corrective action to understand and potentially prevent recurrence of a deviation, and preventive action to avert recurrence of a similar potential problem. The NCI SOP makes the same split: containment or correction is the immediate control of a detected deviation, corrective action eliminates the root cause, and preventive action comes from risk or trend analysis and targets deviations that haven't happened yet.

A simple case shows why it matters. A balance fails its daily check and weighings from that morning are suspect. Quarantining the weighed material and re-weighing on a qualified balance is the correction. Finding that the calibration interval was too long for the usage and changing it is the corrective action. Reviewing every balance on site with the same interval is the preventive action. Only the first belongs inside the deviation; the other two are CAPA scope, with their own due dates and their own proof of effect.

![Three actions following a balance failure](https://media.ai-fast-cdn.com/blog-images/organization-48457/1796401960832_Three-actions-following-a-balance-failure.jpeg)

Teams that write all three into the deviation record usually get a clean-looking closure and a repeat event six months later.

## When a deviation needs a CAPA

Not every deviation justifies one, and regulators don't expect it. [ICH Q10](https://www.fda.gov/media/71553/download) asks for effort, formality and documentation commensurate with risk, in line with ICH Q9. Under PIC/S GMP Part I, [significant deviations must be fully recorded and investigated](https://www.tga.gov.au/sites/default/files/2026-10/pics-gmp-guide-part-i.pdf) to find the root cause, with appropriate corrective and preventive action. The word is significant, so your system needs a way to say what that means.

The NCI SOP shows one way: a risk matrix. A score of 1 to 9 needs no CAPA or issue review, 10 to 15 may or may not need one with QA's rationale recorded, and above 15 requires one. An [ICH Q10 training deck from CBE and DCVMN](https://dcvmn.org/wp-content/uploads/2015/07/cbe_-010_pqs_part_2_dcvmn_.pdf) describes a similar logic: assess potential impact on safety, quality, identity, purity and potency, and let QA decide on a CAPA from the risk of the main root causes. High means CAPA, low means none, medium is judged case by case. These are examples of how organizations draw the line, not thresholds you must copy; what you can't skip is having a documented, risk-based rule that QA applies consistently.

Two triggers deserve a CAPA regardless of the single-event score:

- Repetition. Three low-risk deviations with the same cause are one significant problem, and only trending shows it.
- A system cause. If the root cause sits in a procedure, a training design, a computerized system or a supplier arrangement, fixing the batch record fixes nothing.

Our article on [CAPA risk assessment for QA and compliance leads](https://blog.qualitum.ai/capa-risk-assessment) goes through a six-stage approach to scoring that decision so it holds up in an audit.

## Investigating the deviation well

The quality of the CAPA is set by the quality of the investigation underneath it. Australia's TGA lays out [seven investigation steps](https://www.tga.gov.au/sites/default/files/2023-04/presentation-gmp-performing-detailed-investigations.pdf): describe the event clearly and concisely, collect data, perform root cause analysis, assess impact and risk, determine CAPAs and document changes, form a conclusion, and initiate effectiveness checks.

Three places this goes wrong:

1. **Event description.** "Out of specification result obtained" says nothing. State what, where, when, which lot, which equipment, which procedure step, and who found it. Everything later depends on it.
2. **Root cause.** PIC/S requires an appropriate level of root cause analysis using quality risk management principles. Where the true cause can't be determined, the most likely causes must be identified and addressed. Human error has to be justified only after process, procedural and system causes have been excluded. "Operator error" as a first answer is the finding inspectors expect to challenge.
3. **Impact.** FDA's guidance, citing [21 CFR 211.192](https://www.fda.gov/files/drugs/published/Quality-Systems-Approach-to-Pharmaceutical-Current-Good-Manufacturing-Practice-Regulations.pdf), expects the investigation, conclusion and follow-up to be documented. It also expects the disposition of affected product (correct, proceed with justification, use for another application, or reject) to be recorded, and it expects significant nonconformities to be evaluated for how to prevent recurrence. The impact assessment has to reach other batches and products that share the cause, which is where lot-level tracing matters. For a refresher on following a lot back to its origin, see [tracing a lot to its source](https://blog.peptidevendorreviews.org/blog/peptide-product-traceability).

For the full path from containment to CAPA, read our [deviation investigation process](https://blog.qualitum.ai/deviation-investigation-process) guide.

## Linking, escalating and closing both records

The CBE/DCVMN material gives a useful sequence for the link. Deviations should be resolved before release of materials or product. Correction is required at release, but a CAPA is "if possible but not always feasible" by then. That leads to a two-point close-out: the deviation closes, and separately the CAPA is completed. The same deck uses example timelines of three working days to raise a deviation report, closure before batch release for deviations touching safety, quality, identity, purity or potency, and 30 calendar days for the rest. Your own timelines come from your SOPs and risk, but the structure is worth copying: two clocks, two owners, one link.

ICH Q10 lists what feeds a CAPA system: complaints, product rejections, nonconformances, recalls, deviations, audits, regulatory inspections and trends from process performance and product quality monitoring. Deviations are one input among several, which is why CAPA can't live as a sub-field of the deviation form. The ICH Q10 material also lists the elements a working system needs:

- risk assessment
- correction and containment
- CAPA plans and implementation
- verification of effectiveness
- trend analysis and escalation
- SOPs and standard forms
- a CAPA register

QA decides whether a CAPA is needed and reviews deviation reports at the point of release.

The failure mode is almost always the same: the deviation closes on time, the CAPA lives in another system or a spreadsheet, and when an inspector asks for the thread, someone assembles it by hand. Closure speed is a separate problem worth measuring; see [deviation closure time](https://blog.qualitum.ai/deviation-closure-time).

## Effectiveness checks decide whether the CAPA worked

ICH Q10 states that in commercial manufacturing CAPA should be used and the effectiveness of the actions evaluated. PIC/S says effectiveness must be monitored and assessed, and the [SFDA GMP guideline (V4.4, updated 2026)](https://sfda.gov.sa/sites/default/files/2026-10/SFDA%20GMP%20Guideline_%20V%204.4.pdf) repeats the same expectations on root cause analysis and effectiveness. A good check is written when the CAPA is approved, not when it's due: what metric, over what period, with what threshold, reviewed by whom. "No recurrence in 90 days" is weak if the event only happens twice a year. A defined sample of batches, a trend on the failure mode, or a re-audit of the changed procedure are stronger.

Our guide to the [CAPA effectiveness check](https://blog.qualitum.ai/capa-effectiveness-check) covers how to build that evidence for device QA, and [CAPA integration and validation](https://blog.qualitum.ai/capa-integration-validation) covers keeping it in one connected workflow.

## Where Qualitum fits

Qualitum is an automated validation and compliance platform for pharmaceutical, biotech and medical device companies. Its scope includes deviation and CAPA handling and a live traceability matrix. Every record is ALCOA+ checked at write-time and review-time, and human signatures remain authoritative, so the deviation, the CAPA and the evidence between them stay connected and attributable. The platform deploys privately inside the customer's infrastructure and integrates with major quality management systems, and contracts are based on the number of agentic systems activated, with an initial paid pilot.

If your deviation and CAPA records sit in different places and the thread between them is rebuilt for each audit, [Validate·AI and Operate·AI](https://qualitum.ai/platform) are where to start. Details on the commercial setup are on our [pricing page](https://qualitum.ai/pricing).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

For a look at the numbers behind automation of this workflow, see our write-up of [CAPA automation for pharma](https://blog.qualitum.ai/capa-automation-pharma) and the companion piece on [closing deviation and CAPA evidence gaps](https://blog.qualitum.ai/deviation-and-capa).

## Perspective

> The most useful habit we can recommend is to treat the deviation and the CAPA as one evidence chain with two owners. The deviation answers what happened. The CAPA answers what changed, and whether the change worked. An inspector wants to walk that chain without you narrating it.
>
> That's why we built Qualitum so that every record is ALCOA+ checked when it's written and again when it's reviewed. A gap in attribution or contemporaneous recording is far cheaper to fix at write-time than in the week before an audit, the fire drill nobody enjoys.
>
> Our position is that agents should do the drafting, tracing and checking, and people should keep the judgment and the signature. Root cause is a human call. Assembling the trail that supports it shouldn't consume a quality lead's week, and deployed privately in your own infrastructure with zero data egress, it doesn't need to leave your walls.
>
> *Matt*

## FAQ

### Does every deviation need a CAPA?

No. ICH Q10 ties effort and formality to risk, and PIC/S asks for root cause investigation and CAPA for significant deviations. Many sites use a risk score so that minor events get correction and documentation only, while high-risk or recurring ones get a CAPA. QA records the rationale either way.

### Can a deviation be closed while its CAPA is still open?

Yes, if your procedure allows it and the product disposition is settled. The ICH Q10 training material uses a two-point close-out, with the deviation and the CAPA closing separately. The link between them must stay visible so the open CAPA is tracked to completion and an effectiveness check.

### What are the three types of deviations?

Most systems grade them as critical, major and minor, based on potential impact on product quality, patient safety and data integrity. The labels and definitions come from your own quality system, so use the ones in your approved SOP rather than a generic list.

### What is the difference between correction and corrective action?

Correction deals with the detected problem itself, such as quarantining or reworking affected material. Corrective action addresses the root cause so the problem doesn't return. FDA's quality systems guidance treats them, along with preventive action, as separate concepts within CAPA.

## Sources

- [NCI Biopharmaceutical Development Program: Deviations SOP](https://frederick.cancer.gov/media/1879/download?ext=pdf)
- [FDA: Quality Systems Approach to Pharmaceutical CGMP Regulations (2006)](https://www.fda.gov/files/drugs/published/Quality-Systems-Approach-to-Pharmaceutical-Current-Good-Manufacturing-Practice-Regulations.pdf)
- [FDA: ICH Q10 Pharmaceutical Quality System guidance (2009)](https://www.fda.gov/media/71553/download)
- [PIC/S GMP Guide Part I (PE 009-17), published by TGA](https://www.tga.gov.au/sites/default/files/2026-10/pics-gmp-guide-part-i.pdf)
- [TGA: Performing detailed investigations (2023)](https://www.tga.gov.au/sites/default/files/2023-04/presentation-gmp-performing-detailed-investigations.pdf)
- [CBE/DCVMN: ICH Q10 Pharmaceutical Quality System training material](https://dcvmn.org/wp-content/uploads/2015/07/cbe_-010_pqs_part_2_dcvmn_.pdf)
- [SFDA GMP Guideline V4.4](https://sfda.gov.sa/sites/default/files/2026-10/SFDA%20GMP%20Guideline_%20V%204.4.pdf)
- [Peptide Product Traceability: How to Trace a Lot to Its Source](https://blog.peptidevendorreviews.org/blog/peptide-product-traceability)

## Recommended

- [CAPA Integration and Validation: One Connected Workflow](https://blog.qualitum.ai/capa-integration-validation)
- [Deviation Investigation Process: Steps From Containment to CAPA](https://blog.qualitum.ai/deviation-investigation-process)
- [FDA Ready CAPA Effectiveness Check for Device QA With Automation](https://blog.qualitum.ai/capa-effectiveness-check)
- [Six Stage Audit Ready CAPA Risk Assessment for QA and Compliance Leads](https://blog.qualitum.ai/capa-risk-assessment)

## FAQ
### Does every deviation need a CAPA?
No. ICH Q10 ties effort and formality to risk, and PIC/S asks for root cause investigation and CAPA for significant deviations. Many sites use a risk score so that minor events get correction and documentation only, while high-risk or recurring ones get a CAPA. QA records the rationale either way.

### Can a deviation be closed while its CAPA is still open?
Yes, if your procedure allows it and the product disposition is settled. The ICH Q10 training material uses a two-point close-out, with the deviation and the CAPA closing separately. The link between them must stay visible so the open CAPA is tracked to completion and an effectiveness check.

### What are the three types of deviations?
Most systems grade them as critical, major and minor, based on potential impact on product quality, patient safety and data integrity. The labels and definitions come from your own quality system, so use the ones in your approved SOP rather than a generic list.

### What is the difference between correction and corrective action?
Correction deals with the detected problem itself, such as quarantining or reworking affected material. Corrective action addresses the root cause so the problem doesn't return. FDA's quality systems guidance treats them, along with preventive action, as separate concepts within CAPA.
