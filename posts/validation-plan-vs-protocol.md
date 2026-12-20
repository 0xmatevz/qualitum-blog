---
title: Validation Plan vs Protocol: What Each Document Does
date: 2026-12-20
description: A validation plan sets strategy and scope; a protocol defines the test and its acceptance criteria. See how they, the report and deviations fit together.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797620549021_Validation-documents-beside-pharmaceutical-qualification-equipment.jpeg
coverAlt: Validation documents beside pharmaceutical qualification equipment
---

A validation plan says what will be validated, by whom, in what order and under which strategy. A validation protocol says exactly how one piece of that work will be tested and what result counts as a pass. The plan is the map for the programme. The protocol is the pre-approved script for a single qualification or validation run. Mixing them up is how teams end up with protocols that carry strategy nobody can find, or plans that carry test steps nobody can execute. We built Qualitum so that the link between the two is held in the record itself instead of in someone's head, and the sections below show where that link matters.

## TL;DR

- The validation master plan (VMP) is the high-level document covering philosophy, scope, responsibilities, timelines and the work programme. Protocols sit underneath it.
- A protocol is a written plan stating how validation will be conducted, with test parameters, decision points and predetermined acceptance criteria. It must be approved, including by the quality unit, before execution.
- The report closes the loop: results, deviations and a conclusion measured against the protocol.
- Changing acceptance criteria after the fact is the failure regulators look for first. Any change goes through deviation or change control with scientific justification.
- Traceability between plan, protocol, evidence and report is where most of the authoring time goes, and where automation pays off.

## Table of Contents

- [Why the two documents get confused](#why-the-two-documents-get-confused)
- [What the validation plan carries](#what-the-validation-plan-carries)
- [What the protocol carries](#what-the-protocol-carries)
- [Side by side](#side-by-side)
- [How they work with the report](#how-they-work-with-the-report)
- [When the results or the protocol change](#when-the-results-or-the-protocol-change)
- [Where the authoring time goes](#where-the-authoring-time-goes)
- [Our perspective](#our-perspective)
- [Take the plan-to-protocol chain further](#take-the-plan-to-protocol-chain-further)
- [FAQ](#faq)
- [Sources](#sources)

## Why the two documents get confused

The terminology is loose. WHO's 2006 guidance defined a validation protocol ["(or plan)"](https://www.gmp-compliance.org/files/guidemgr/WHO_TRS937_Annex4_Validation.pdf) as the document describing the activities of a validation, and some inspection guidance still calls the qualification protocol a qualification plan. Site SOPs add their own names: validation plan, project validation plan, qualification plan, test plan. A "validation plan" for a single chromatography data system might be a three-page strategy; at another company the same title covers a full test script.

So the useful question is what job a document does, not what it is called. Strategy, scope, roles and scheduling belong in a plan. Test steps, parameters, sampling and acceptance criteria belong in a protocol. If one document does both, you have a hybrid, and it will be harder to approve, harder to change and harder to defend in an inspection.

![Validation plan and protocol responsibilities compared](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797620642782_Validation-plan-and-protocol-responsibilities-compared.jpeg)

## What the validation plan carries

WHO's 2019 guidance describes the VMP as a [high-level document](https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/guidelines/production/who-good-manufacturing-practices-guidelines-on-validation.pdf?download=true&sfvrsn=9440a5c_0) summarizing the manufacturer's overall philosophy and approach, with the qualification and validation work programme, timelines and responsibilities. It should cover policy, approach, roles, resources, scope, documentation requirements, how acceptance criteria are established, life-cycle management, deviation management, change control and risk management.

PIC/S PI 006-4, in force from 1 October 2026, adds that the VMP serves [two audiences](https://www.pcs-nl.com/en/downloads/pi-006-4-recommendations-on-qualification-and-validation.pdf?language=en): the validation team, who need to understand their tasks, and GMP inspectors, who need to understand your approach and how projects are planned and managed. The same document lists minimum VMP topics, including the worst-case rationale, the list of items to be qualified or validated with their status, required SOPs, planning and scheduling, and a confirmation that data integrity is checked independently of the people executing the work.

One point from that text deserves attention: a worst-case approach is meant to give enough robustness to accommodate the boundaries of process variation, not to validate to the edge of failure. That reasoning belongs in the plan, so every protocol under it inherits one defensible position.

PIC/S also notes the VMP can be used for large projects such as a new facility, where a master planning approach coordinates many qualification activities. In that case it tracks completion rather than rewriting the strategy. If you want the full structure, our [validation master plan guide](https://blog.qualitum.ai/validation-master-plan) walks through it.

## What the protocol carries

PIC/S defines a validation protocol as a [written plan stating how validation will be conducted](https://picscheme.org/docview/11277), including test parameters, product characteristics, production equipment and decision points on what constitutes acceptable results. The VMP is the template from which these are developed, so a protocol should never contradict the plan's strategy.

WHO's 2019 text lists what a protocol should contain:

- a unique document and version number
- objective and scope
- site and responsible personnel
- SOP references
- equipment or instruments, and calibration requirements
- the validation stage
- processes or parameters, with sampling, testing and monitoring requirements
- predetermined acceptance criteria
- change-control and deviation provisions
- attachments, plus archiving and retention

For process performance qualification (PPQ), FDA's [2011 process validation guidance](https://www.fda.gov/media/71021/download) expects the protocol to discuss operating parameters, data to be collected and how it is evaluated, tests and acceptance criteria for each significant step, the sampling plan, statistical methods, and provisions for deviations. PIC/S goes further for process validation protocols: a reference to the risk assessment, a traceability matrix, the number of consecutive batches with justification, bracketing justification, and the procedure for release of validation batches.

An equipment or computerized system protocol (IQ, OQ, PQ) follows the same logic at a smaller scale: a requirement, a test, an expected result and a place to record the actual one. Our piece on [qualification vs validation](https://blog.qualitum.ai/qualification-vs-validation) covers how those terms divide the work.

## Side by side

| | Validation plan (VMP or project plan) | Validation protocol |
|---|---|---|
| Question answered | What, why, who, when | How, with what pass/fail criteria |
| Level | Site, programme or project | One system, process or qualification stage |
| Core content | Policy, scope, roles, schedule, risk approach, list of items and status | Objective, steps, parameters, sampling, acceptance criteria |
| Approval | Validation and quality leadership | Responsible persons, including the quality unit, before execution |
| Changes | Revised through document control as strategy shifts | Approved before implementation; significant changes during execution handled as deviations |
| Output | Direction for all downstream documents | Executed record feeding the report |

## How they work with the report

The sequence is plan, protocol, execution, report. WHO's 2019 guidance requires qualification and validation to follow predetermined protocols, with results documented in reports that reflect the protocols and procedures followed. Reports include the objective, a reference to the protocol and risk assessment, equipment and methods, data, changes and deviations, out-of-specification results with traceability, and a conclusion on whether the outcome was successful.

For PPQ, PIC/S asks the report to state whether execution followed the protocol or had deviations, list all validation batches including aborted or rejected ones, summarize data against predefined criteria, and evaluate each deviation scientifically. FDA expects a clear conclusion on whether the process met protocol conditions and is in a state of control.

The three stages of process validation in FDA's model (process design, process qualification, continued process verification) show where each document lives. The plan spans all three. Protocols mostly live in stage 2, where facility and equipment qualification and PPQ happen, and PIC/S lists an approved process validation protocol among the prerequisites before PPQ starts.

## When the results or the protocol change

This is where the distinction earns its keep. EU GMP Annex 15 says significant changes to an [approved protocol during execution](https://nvza.nl/wp-content/uploads/Annex15-GMPZ-Herziening-2018-Kwalificatie-en-validatie-akkoord-IGJ.pdf), such as acceptance criteria or operating parameters, must be documented as a deviation and scientifically justified. Results that fail predefined criteria are recorded as a deviation and fully investigated, with the implications discussed in the report.

FDA says execution should not begin until the protocol is reviewed and approved by all appropriate departments including the quality unit, and departures must be justified and approved before implementation. Health Canada's [GUI-0029](https://www.canada.ca/content/dam/hc-sc/documents/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/validation/gui-0029-eng.pdf) adds that changing acceptance criteria to justify a successful study is generally not acceptable unless it is shown not to affect patient safety or product quality.

Practically: the plan should say how deviations and changes are handled, and the protocol should point to that route. A failed step at 2 a.m. during OQ should never lead to someone editing the criterion on the spot. The deviation has to be visible in your deviation system, which PIC/S spells out for both unexecuted steps and failed criteria. Our [deviation investigation process](https://blog.qualitum.ai/deviation-investigation-process) article covers the path from containment to CAPA.

![When the results or the protocol change](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797620607425_When-the-results-or-the-protocol-change.jpeg)

## Where the authoring time goes

The plan is written once per programme. Protocols are written dozens or hundreds of times, and each one must trace back to a requirement, a risk assessment and the plan's strategy, then forward to executed evidence and the report. That manual cross-referencing is the quiet tax on validation teams, and it's the part that fails in audits when a matrix goes stale.

The same traceability logic applies outside pharma manufacturing. [Lot-to-source traceability](https://blog.peptidevendorreviews.org/blog/peptide-product-traceability) shows the same discipline of tying a product back to its origin through documented links.

For protocol authoring, a requirement-to-test chain is easiest to keep intact when design qualification evidence feeds the later stages, as we describe in [DQ protocol automation](https://blog.qualitum.ai/dq-protocol-automation).

## Our perspective

> We treat the plan and the protocol as one chain of evidence, not two documents written by two people at two different times. The plan fixes the strategy; each protocol inherits it; each executed record points back to both.
>
> That's why Qualitum is built around agents that author the validation lifecycle (URS, FS, DQ, IQ, OQ, PQ, risk assessment) with a live traceability matrix, and why every record is ALCOA+ checked at write-time and review-time. Human signatures remain authoritative. The agents remove the copy-and-paste, and your people keep the judgment calls on risk, acceptance criteria and release.
>
> The platform is deployed privately inside your infrastructure, so validation content doesn't leave your environment. Teams that use it report over 70% savings in authoring time, which is the difference between a protocol set that's ready for the audit and a fire drill before it.
>
> *Matt*

## Take the plan-to-protocol chain further

Validate·AI authors protocols under your approved plan, keeps the traceability matrix live and checks each record against ALCOA+ as it is written and reviewed. Operate·AI supports the ongoing side, including deviations and audit preparedness. A paid pilot on one system is how most teams start; see the [platform](https://qualitum.ai/platform) or [talk to us about a pilot](https://qualitum.ai).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

## FAQ

### What is the difference between a validation master plan and a validation protocol?

The VMP sets the overall philosophy, scope, responsibilities and schedule for qualification and validation. A protocol defines how one specific activity is tested, with parameters and predetermined acceptance criteria. Protocols are developed under the VMP.

### Can one document serve as both plan and protocol?

For a small, low-risk system some sites combine them into a single approved document, and WHO's older wording treated "protocol (or plan)" as interchangeable. Whatever the title, the content must still cover strategy and responsibilities as well as steps and acceptance criteria, and it must be approved before execution.

### Who approves a validation protocol?

Responsible persons, including the quality unit, must approve the protocol before use, per WHO's 2019 guidance and FDA's process validation guidance. Changes need approval before they're implemented.

### What happens if a protocol step fails?

A result that misses predefined acceptance criteria is recorded as a deviation and investigated, and the implications are discussed in the report. You don't rewrite the criterion to make the run pass.

## Sources

- [WHO Annex 3, Guidelines on validation (TRS 1019, 2019)](https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/guidelines/production/who-good-manufacturing-practices-guidelines-on-validation.pdf?download=true&sfvrsn=9440a5c_0)
- [WHO Annex 4, Supplementary guidelines on validation (TRS 937, 2006)](https://www.gmp-compliance.org/files/guidemgr/WHO_TRS937_Annex4_Validation.pdf)
- [PIC/S PI 006-4, Qualification and Validation](https://www.pcs-nl.com/en/downloads/pi-006-4-recommendations-on-qualification-and-validation.pdf?language=en)
- [PIC/S PI 006-4 document page](https://picscheme.org/docview/11277)
- [FDA, Process Validation: General Principles and Practices (2011)](https://www.fda.gov/media/71021/download)
- [EU GMP Annex 15 (2018 revision)](https://nvza.nl/wp-content/uploads/Annex15-GMPZ-Herziening-2018-Kwalificatie-en-validatie-akkoord-IGJ.pdf)
- [Health Canada, Guide to validation GUI-0029](https://www.canada.ca/content/dam/hc-sc/documents/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/validation/gui-0029-eng.pdf)
- [Peptide product traceability](https://blog.peptidevendorreviews.org/blog/peptide-product-traceability)

## Recommended

- [70% Faster Protocol Authoring: Checklist for Validation Teams](https://blog.qualitum.ai/protocol-authoring-guidelines)
- [Validation Master Plan Guide for QA and Validation Leads](https://blog.qualitum.ai/validation-master-plan)
- [Risk-Based Test Design Techniques for IQ/OQ/PQ Validation](https://blog.qualitum.ai/test-design-techniques)
- [DQ Protocol Automation for GMP Teams: Trace URS Evidence to PQ](https://blog.qualitum.ai/dq-protocol-automation)

## FAQ
### What is the difference between a validation master plan and a validation protocol?
The VMP sets the overall philosophy, scope, responsibilities and schedule for qualification and validation. A protocol defines how one specific activity is tested, with parameters and predetermined acceptance criteria. Protocols are developed under the VMP.

### Can one document serve as both plan and protocol?
For a small, low-risk system some sites combine them into a single approved document, and WHO's older wording treated "protocol (or plan)" as interchangeable. Whatever the title, the content must still cover strategy and responsibilities as well as steps and acceptance criteria, and it must be approved before execution.

### Who approves a validation protocol?
Responsible persons, including the quality unit, must approve the protocol before use, per WHO's 2019 guidance and FDA's process validation guidance. Changes need approval before they're implemented.

### What happens if a protocol step fails?
A result that misses predefined acceptance criteria is recorded as a deviation and investigated, and the implications are discussed in the report. You don't rewrite the criterion to make the run pass.
