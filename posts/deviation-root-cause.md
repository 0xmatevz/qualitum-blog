---
title: Deviation Root Cause: How to Find the Real One
date: 2026-12-15
description: How to find the root cause of a pharma deviation: reconstruct the event, test every candidate cause, avoid the human error trap, and prove the CAPA worked.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797141975088_QA-team-investigates-a-pharmaceutical-tablet-press.jpeg
coverAlt: QA team investigates a pharmaceutical tablet press
---

A deviation root cause is the factor that set the chain of events in motion, and it is rarely the first thing the team finds. Investigations go wrong when the first plausible answer, usually an operator, gets written down as the cause and the record is closed. The reliable approach is to reconstruct the event from evidence, test every candidate cause on its own, and check later that the fix held. Teams that keep that evidence connected to the deviation, CAPA and validation records, as [Qualitum](https://qualitum.ai/platform) does with ALCOA+ checks at write-time and review-time, spend their effort on the thinking and not on chasing documents.

## TL;DR

- Document the event fully before you analyze it: product, batch, site, time, how it was detected, linked records.
- Investigate each potential cause individually. There is often more than one, and testing only the first hypothesis can hide the real one.
- Cite human error only after every system and process variable has been ruled out.
- A CAPA needs an effectiveness check that goes beyond routine sampling and testing, with a long enough window for recurrence.
- If the root cause cannot be proven, identify and address the most likely one and say so in the record.

## Table of Contents

- [What a root cause is, and what it isn't](#what-a-root-cause-is-and-what-it-isnt)
- [Reconstruct before you analyze](#reconstruct-before-you-analyze)
- [Test every candidate cause](#test-every-candidate-cause)
- [The human error trap](#the-human-error-trap)
- [Impact assessment and the investigation report](#impact-assessment-and-the-investigation-report)
- [Prove the fix worked](#prove-the-fix-worked)
- [Why documentation is the investigation](#why-documentation-is-the-investigation)
- [Perspective](#perspective)
- [Qualitum for validation and CAPA evidence](#qualitum-for-validation-and-capa-evidence)
- [FAQ](#faq)
- [Sources](#sources)

## What a root cause is, and what it isn't

The NCI/NIH Biopharmaceutical Development Program's [deviation SOP](https://frederick.cancer.gov/media/1879/download?ext=pdf) defines a deviation as an event that departs from established controls for methods, facilities, manufacturing, testing, processing, packing or holding of a drug substance or product. It defines the root cause as the factor that caused or set in motion the cause-and-effect chain behind the deviation. Corrective actions then address that factor so the event doesn't come back.

FDA's [2006 quality systems guidance](https://www.fda.gov/files/drugs/published/Quality-Systems-Approach-to-Pharmaceutical-Current-Good-Manufacturing-Practice-Regulations.pdf) splits CAPA into three ideas: remediation of the identified problem, root cause analysis with corrective action, and preventive action for similar potential problems. It also notes that the investigation, conclusion and follow-up must be documented under 21 CFR 211.192. So the root cause sits in the middle of the CAPA logic: fix the symptom now, fix the cause so it stays fixed.

The distinction matters in practice. A tablet weight variation traced to "training deficiency" has a cause that is really a symptom of something upstream: a procedure that was unclear, a setting that wasn't controlled, or a machine that can't hold the parameter.

## Reconstruct before you analyze

Most failed investigations jump straight to causes. The [IPA non-conformity guideline](https://www.ipa-india.org/sites/default/files/2025-08/Investigations-for-Non-Conformities-Guideline_0.pdf) asks for the event to be documented first: product and batch or lot numbers, the quality-system and process problem, site, date and time, circumstances, how it was detected, the area affected and the linked source documents.

In practice that means pulling the batch record, equipment logs, calibration and maintenance status, environmental data, training records and any related change controls before the first interview. Scattered across an eQMS, a LIMS, spreadsheets and paper, this takes days. It is also where gaps appear: a time stamp that doesn't match, an instrument record without an audit trail entry, a procedure version nobody can place. Those gaps become findings of their own.

The TGA's [investigation workshop](https://www.tga.gov.au/sites/default/files/2025-01/presentation-session-12-performing-detailed-investigations-workshop.pdf) describes seven steps: describe the event clearly and concisely, collect data, perform root cause analysis, perform impact and risk assessments, determine CAPAs and document changes, form a conclusion, and start effectiveness checks. Root cause is step three, not step one.

![Seven stages of a deviation investigation](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797142009551_Seven-stages-of-a-deviation-investigation.jpeg)

## Test every candidate cause

FDA's [March 2026 draft guidance on Form 483 responses](https://www.fda.gov/media/191427/download) directs a methodical approach: list the potential causes (there may be several), investigate each individually, and verify with scientifically supported testing of product or systems. It warns that testing which only supports the first hypothesis may exclude the real or complete root cause. This is a draft, so check FDA's site for the final text.

The working tools are well established. The IPA guideline names cause-and-effect (fishbone) diagrams, FMEA, 5 Whys and fault tree analysis, plus data techniques such as trend analysis, histograms, Pareto charts and regression. The MHRA Inspectorate [recommends](https://mhrainspectorate.blog.gov.uk/2020/09/14/a-fresh-look-at-an-old-topic-investigations-in-the-gmdp-environment/) Ishikawa diagrams, 5 whys and PQS trend data. My verdict: use a fishbone to widen the list of candidates, then 5 Whys on each candidate that survives, and keep trend data open in a second window the whole time. A 5 Whys run alone tends to follow whichever chain the first person to speak suggested.

Write down, for each candidate, what evidence would confirm it and what would rule it out. Then go and get that evidence: talk to the people involved, walk the area, and review earlier events. The MHRA specifically lists speaking to colleagues, visiting the areas and reviewing previous incidents.

### Example: the white tablet in the purple sachet

The TGA workshop describes a white tablet found in a sachet of purple Product X tablets. The first investigation concluded poor line clearance and retrained the operator. Further analysis showed the procedure was inadequate: tablets could be trapped in certain spots, nothing instructed staff to strip the machine, and the machine couldn't be stripped at all. The equipment was unsuitable. Retraining would have closed the record and left the mix-up risk in place.

## The human error trap

The MHRA reports that roughly 10% of deficiencies raised in 2018 were directly attributable to poor investigations, some of them Critical. Its warning signs include investigations raised long after the event, root cause analysis opened as a CAPA to allow early closure of the deviation, many overdue or extended CAPAs, and human error listed again and again as the cause.

Its rules are blunt: cite human error only when all other system and process variables have been ruled out; if the same problem recurs with different people, human error is unlikely to be the cause; and "remind or retrain the operator" is unlikely to be an effective CAPA. PIC/S GMP Guide [PE 009-17](https://www.ppbhk.org.hk/eng/files/PIC-S_GMP_Guilde_eng.pdf), at 1.4(xiv), asks that human error be justified only after checking that process, procedural or system errors weren't overlooked.

If you do land on human error, the IPA guideline expects you to evaluate clarity of instructions, training adequacy, supervision, experience, the person's history over the past two years, fatigue, circumstantial triggers and infrastructure support. The TGA's framing helps here: ask how and why it happened, not who did it.

Sometimes the true root cause can't be proven. PIC/S says the most likely root causes should then be identified and addressed. Record that reasoning plainly rather than forcing a certainty the data doesn't support.

![The human error trap](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797142041733_The-human-error-trap.jpeg)

## Impact assessment and the investigation report

The IPA guideline requires a product-quality impact assessment that covers the same product and related products still within shelf life, with a risk assessment of hazards and exposure. PIC/S 8.10 to 8.14 adds checking other batches and products that may contain portions of the affected batch, and reviewing earlier defect reports for recurrence.

The report should hold the findings, evidence, impact assessment, immediate measures and CAPA requirements. If no CAPA is recommended, the guideline requires a scientific justification. The NCI/NIH SOP also ties the root cause to a predetermined category (Machine, Man, Materials, Measurement, Method, Environment) so trending works, and that category must match what the investigation actually concluded.

For timing, the IPA guideline sets 30 working days from detection, with extensions only on a QA-approved rationale and an interim report. US rules don't set one universal figure for every deviation, so follow your own SOP and the applicable regulation. Where FDA has issued a Form 483, the March 2026 draft recommends a response within 15 business days, with a CAPA plan and timeframe for complex items. The [Qualitum guide to the investigation process](https://blog.qualitum.ai/deviation-investigation-process) walks through the steps from containment to CAPA.

## Prove the fix worked

The FDA draft says an adequate effectiveness check should consist of more than routine sampling and testing. If the results show the CAPA doesn't address the issue, revisit the investigation: the root cause may have been misidentified, or there may be more than one.

A [2022 systematic review](https://iiardjournals.org/get/IJHPR/VOL.%207%20NO.%202%202022/Corrective%20and%20Preventive%20Action%20Effectiveness%2078-111.pdf) breaks effectiveness into causal accuracy, action adequacy and verification. Recurrence is the most direct measure, but it lags and needs a baseline rate and a window long enough for the problem to have a realistic chance of coming back. Leading indicators include adherence to the new control and post-change capability studies. Where attribution can't be established, the review says the honest conclusion is that effectiveness is unconfirmed and monitoring continues.

This is where connected records pay off. Our articles on [CAPA effectiveness checks](https://blog.qualitum.ai/capa-effectiveness-check) and [proving a fix works in an FDA 483 response](https://blog.qualitum.ai/fda-483-response-validation) cover the evidence you need to assemble.

## Why documentation is the investigation

A June 2026 [IJSDR paper](https://ijsdr.org/papers/IJSDR2606113.pdf) argues that documentation in an OOS investigation is the evidence on which every regulatory and legal decision about the batch rests. It notes ALCOA+ was formally included in the EU GMP definition in 2023, that the July 2025 draft of EU GMP Chapter 4 would include the full ALCOA++ framework, and that EU GMP Annex 11 is under revision. Original data, including failed results, raw instrument files and communications, can't be selectively disclosed or deleted.

That expectation is why an evidence trail built after the fact is weak. Our post on [closing deviation and CAPA evidence gaps](https://blog.qualitum.ai/deviation-and-capa) covers how to keep it intact.

## Perspective

> We think the root cause problem is mostly an evidence problem. Investigators know the tools. What slows them down is assembling batch records, system logs, change controls and prior events from five places, and then writing it up in a format that survives an inspector reading it cold.
>
> Our platform is built so that every record is ALCOA+ checked when it's written and again when it's reviewed, and human signatures remain authoritative. It deploys privately in your infrastructure, with zero data egress, and it integrates with major quality management systems. The aim is to take manual documentation off the team so the hours go into testing hypotheses and ruling causes in or out.
>
> The investigation that convinces an inspector is the one where each candidate cause has its evidence attached and the CAPA's effectiveness is traceable to the same record.
>
> *Matt*

## Qualitum for validation and CAPA evidence

Qualitum is an automated validation and compliance platform for pharmaceutical, biotech and medical device companies. It covers deviation and CAPA handling, audit trails, a live traceability matrix and data integrity enforcement, with contracts based on the number of agentic systems activated and an initial paid pilot. See the [Validate·AI and Operate·AI platform](https://qualitum.ai/platform) or [start with a pilot](https://qualitum.ai).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

## FAQ

### What is the difference between a deviation and an incident in pharma?

A deviation is a departure from established controls, such as an approved procedure, specification or process parameter. FDA's guidance notes that terms like non-conformity, defect, deviation, out-of-specification and out-of-trend are often used for a discrepancy. Your own SOP defines how your site separates an incident from a formal deviation.

### How long does a root cause investigation take?

The IPA guideline sets 30 working days from detection, with QA-approved extensions and an interim report. The MHRA treats investigations that take unreasonable time as a sign of a system out of control. Your SOP should set the target by deviation classification.

### Which root cause tool should I use?

Use a fishbone diagram to widen the list of candidate causes, 5 Whys to follow each one down, and FMEA or fault tree analysis for complex process failures. Add trend and Pareto analysis of past events to see whether the problem is recurring.

### When can I cite human error?

Only after all system and process variables have been ruled out. If it keeps recurring with different people, the cause is probably elsewhere, and retraining alone is unlikely to be an effective CAPA.

## Sources

- [NCI/NIH Biopharmaceutical Development Program deviation SOP](https://frederick.cancer.gov/media/1879/download?ext=pdf)
- [FDA Quality Systems Approach guidance, 2006](https://www.fda.gov/files/drugs/published/Quality-Systems-Approach-to-Pharmaceutical-Current-Good-Manufacturing-Practice-Regulations.pdf)
- [IPA Investigations for Non-Conformities Guideline](https://www.ipa-india.org/sites/default/files/2025-08/Investigations-for-Non-Conformities-Guideline_0.pdf)
- [TGA workshop: Performing Detailed Investigations](https://www.tga.gov.au/sites/default/files/2025-01/presentation-session-12-performing-detailed-investigations-workshop.pdf)
- [FDA draft guidance on Form 483 responses, March 2026](https://www.fda.gov/media/191427/download)
- [MHRA Inspectorate blog on investigations](https://mhrainspectorate.blog.gov.uk/2020/09/14/a-fresh-look-at-an-old-topic-investigations-in-the-gmdp-environment/)
- [PIC/S GMP Guide PE 009-17](https://www.ppbhk.org.hk/eng/files/PIC-S_GMP_Guilde_eng.pdf)
- [CAPA effectiveness systematic review, 2022](https://iiardjournals.org/get/IJHPR/VOL.%207%20NO.%202%202022/Corrective%20and%20Preventive%20Action%20Effectiveness%2078-111.pdf)
- [IJSDR dual-loop CAPA paper, June 2026](https://ijsdr.org/papers/IJSDR2606113.pdf)

## Recommended

- [Deviation Investigation Process: Steps From Containment to CAPA](https://blog.qualitum.ai/deviation-investigation-process)
- [Deviation vs CAPA: How They Differ and How They Connect](https://blog.qualitum.ai/deviation-vs-capa)
- [Deviation Closure Time: What It Is and How to Shorten It](https://blog.qualitum.ai/deviation-closure-time)
- [Stop Warning Letters: 7 Steps to Deviation Trending for Pharma QA](https://blog.qualitum.ai/deviation-trending)

## FAQ
### What is the difference between a deviation and an incident in pharma?
A deviation is a departure from established controls, such as an approved procedure, specification or process parameter. FDA's guidance notes that terms like non-conformity, defect, deviation, out-of-specification and out-of-trend are often used for a discrepancy. Your own SOP defines how your site separates an incident from a formal deviation.

### How long does a root cause investigation take?
The IPA guideline sets 30 working days from detection, with QA-approved extensions and an interim report. The MHRA treats investigations that take unreasonable time as a sign of a system out of control. Your SOP should set the target by deviation classification.

### Which root cause tool should I use?
Use a fishbone diagram to widen the list of candidate causes, 5 Whys to follow each one down, and FMEA or fault tree analysis for complex process failures. Add trend and Pareto analysis of past events to see whether the problem is recurring.

### When can I cite human error?
Only after all system and process variables have been ruled out. If it keeps recurring with different people, the cause is probably elsewhere, and retraining alone is unlikely to be an effective CAPA.
