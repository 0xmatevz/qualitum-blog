---
title: Equipment Qualification Documentation: What Inspectors Expect
date: 2026-11-29
description: What equipment qualification documentation must contain across DQ, IQ, OQ and PQ, how to approve, trace and maintain it, and how to cut authoring time.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1795797058829_Qualification-record-beside-GMP-process-equipment.jpeg
coverAlt: Qualification record beside GMP process equipment
---

Equipment qualification documentation is the documented evidence that equipment is suitable for its intended use: a URS, a design qualification (DQ), installation, operational and performance qualification (IQ, OQ, PQ) protocols with executed results, deviations, and a final report that releases the equipment. Done well, it is also traceable and ALCOA+ compliant from the first draft. Our view at Qualitum is that the real cost sits in authoring, reviewing and tracing these records by hand, and that is where agent-authored validation pays back.

## TL;DR

- Qualification documentation proves fitness for intended use, and every protocol and report must trace back to the URS.
- Protocols need unique IDs, predefined acceptance criteria, trained executors and Quality Unit approval before use.
- Failed criteria and mid-execution changes are deviations, not edits.
- After release, change control and periodic review keep the record valid.
- Qualitum's Validate·AI authors the protocols and checks every record against ALCOA+ at write-time and review-time.

## Table of Contents

- [What the documentation has to prove](#what-the-documentation-has-to-prove)
- [The document set, stage by stage](#the-document-set-stage-by-stage)
- [What each protocol must contain](#what-each-protocol-must-contain)
- [Approving, executing and reviewing](#approving-executing-and-reviewing)
- [Traceability and data integrity](#traceability-and-data-integrity)
- [Keeping the record valid after release](#keeping-the-record-valid-after-release)
- [Right-sizing the effort](#right-sizing-the-effort)
- [Where Qualitum fits](#where-qualitum-fits)
- [Our perspective](#our-perspective)
- [FAQ](#faq)
- [Sources](#sources)

## What the documentation has to prove

[PIC/S PI 006-4](https://picscheme.org/docview/11277) describes qualification as documentary evidence that facilities, utilities, equipment and systems are suitable for their intended use, established by verifying documentation and records and by testing that the equipment functions as intended. [FDA's process validation guidance](https://www.fda.gov/files/drugs/published/Process-Validation%2D%2DGeneral-Principles-and-Practices.pdf) frames it the same way for US manufacturers: installation checked against design specifications, and operation shown across anticipated ranges under loads comparable to routine production.

The practical consequence is a chain. The URS states what the equipment must do. DQ shows the design meets it. IQ, OQ and PQ each link back to that URS. If one link is missing, an inspector cannot follow the argument. For the distinction between qualification and the wider validation program, see our [qualification vs validation guide](https://blog.qualitum.ai/qualification-vs-validation).

![URS-to-PQ qualification evidence traceability chain](https://media.ai-fast-cdn.com/blog-images/organization-48457/1795797126377_URS-to-PQ-qualification-evidence-traceability-chain.jpeg)

## The document set, stage by stage

[WHO TRS 1019 Annex 3](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1019-annex3-gmp-validation.pdf) gives a clear summary of what each stage documents.

| Stage | What it documents | Typical records |
|---|---|---|
| URS | Required functions, limits, GMP needs | Approved URS, supplier comparison |
| DQ | Design meets the URS and GMP | DQ protocol and report, risk assessment |
| IQ | Correct installation | Drawing checks, component and material verification, calibration, supplier manuals |
| OQ | Operation within specifications, normal ranges and limits | Test results, upper and lower limit or worst-case tests |
| PQ | Consistent performance under intended use | Multi-run or time-based study, sampling data |
| Report | Conclusion and release | Summary report, deviation list |

### Design qualification

[EU GMP Annex 15](https://nvza.nl/wp-content/uploads/Annex15-GMPZ-Herziening-2018-Kwalificatie-en-validatie-akkoord-IGJ.pdf) expects DQ to demonstrate documented compliance of the design with GMP and to verify the URS requirements. The usual failure is a DQ written after purchase, so it only restates the vendor's specification. Tracing URS evidence into PQ is the discipline here; our note on [DQ protocol automation](https://blog.qualitum.ai/dq-protocol-automation) shows how that trace is built.

### Installation qualification

Annex 15 asks for verification of components, instrumentation, pipework and services against engineering drawings and specifications, collection of supplier operating and maintenance instructions, calibration of instrumentation and verification of materials of construction. Each check needs a predefined criterion, not a tick box that says "installed."

### Operational qualification

OQ must include tests confirming upper and lower operating limits or worst-case conditions, according to Annex 15. A successful OQ lets you finalize operating and cleaning procedures, operator training and preventive maintenance requirements, so those documents depend on OQ results being clean and approved.

### Performance qualification

PIC/S PI 006-4 says PQ should cover a period that reflects normal operating conditions: adjustments, stoppages, personnel changes, material replenishment and seasonal variation, with the rationale documented. Sampling should exceed routine in-process control frequency. Its example is 15-minute sampling where routine control is hourly. Statistical tools such as Cpk or Ppk may support the conclusion.

## What each protocol must contain

WHO Annex 3 (paragraphs 8.1 and 8.2) sets the minimum content of a protocol:

- a unique document and version number
- objective and scope, and the site
- responsible personnel and SOP references
- equipment and instruments, with standards
- the qualification stage
- parameters, sampling, testing and monitoring requirements
- calibration requirements
- predetermined acceptance criteria
- change control and deviation provisions
- attachments, archiving and retention details

Annex 15 allows documents to be combined where appropriate, for example IQ and OQ. It also requires that a vendor-supplied protocol be confirmed as suitable and consistent with your internal procedures before approval. That second point is where time disappears: vendor documents arrive in a different format and must be reconciled to your templates and your URS.

## Approving, executing and reviewing

The approval and execution rules are consistent across regulators:

1. **Approve before use.** WHO Annex 3 (paragraphs 8.4 and 8.5) requires approval by responsible persons including the quality unit before the protocol is used, and approval of any change before it is implemented.
2. **Execute with trained people.** Training and assessment records are retained.
3. **Record every result against the criterion.** A result that fails a predefined criterion is a deviation that must be fully investigated, with implications discussed in the report (Annex 15).
4. **Treat mid-run changes as deviations.** A significant change to an approved protocol during execution, such as altered acceptance criteria or operating parameters, is documented as a deviation and scientifically justified.
5. **Release formally.** Annex 15 requires authorized release to the next stage, and permits conditional approval where a documented assessment shows no significant impact.
6. **Close with a report.** The [ECA Foundation guide](https://www.gmp-compliance.org/files/guidemgr/ECA_Integrated_QV_GPG_Main-Document-and-Appendices_vers3_0.pdf) recommends a System Acceptance and Release Report approved by QA, with a clear conclusion on fitness for the URS.

Step 3 is where manual review is slowest. Reviewers read executed pages for missing signatures, unmatched units, blank fields and criteria that were never compared to the result. Our [executed protocol and evidence review](https://qualitum.ai/use-cases/evidence-review) use case is built so that every executed test is reviewed before QA sees it.

## Traceability and data integrity

The ECA guide states that data integrity for qualification documentation, paper or electronic, rests on ALCOA++ principles, and that electronic records are managed under EU GMP Annex 11. PIC/S PI 006-4 adds that data integrity confirmation in qualification reports is completed independently by people who did not execute the work. Our summary of [what each ALCOA+ principle requires](https://blog.qualitum.ai/alcoa-compliance) maps these to everyday record keeping, and our [data integrity guide for US teams](https://blog.qualitum.ai/mhra-data-integrity) covers the inspection angle.

For traceability, the [ISPE C&Q Baseline QRM Addendum](https://ispewebassets.org/files/publications/guidance-documents/general-docs/ISPE-BGvol5-CQ2_Addendum.pdf) describes two accepted approaches: referencing test data back to the approved URS, risk assessment and DQ, or using a traceability matrix across the project lifecycle. A matrix maintained in a spreadsheet drifts as soon as a requirement changes. Read more on [risk to test traceability](https://blog.qualitum.ai/risk-to-test-traceability).

The Annex 15 validation master plan sits above all this. It defines policy, responsibilities, an equipment status summary, change control, acceptance criteria guidance and the requalification strategy.

![Traceability and data integrity](https://media.ai-fast-cdn.com/blog-images/organization-48457/1795797155101_Traceability-and-data-integrity.jpeg)

## Keeping the record valid after release

Qualification does not end at the report. PIC/S PI 006-4 requires that modifications be assessed, documented and approved in change control. Like-for-like changes may be handled in planned preventive maintenance only if documented, justified and approved by the Quality Unit. Periodic reviews at risk-justified intervals look at changes, maintenance records and deviation trends, because a series of minor changes can add up to a major one.

Annex 15 adds that where requalification is done at a fixed period, the period must be justified and the evaluation criteria defined. The ECA guide notes that equipment categorization after release can set review and requalification frequency. Practical guides on [validation change control](https://blog.qualitum.ai/validation-change-control) and [CMMS validation](https://blog.qualitum.ai/cmms-validation) cover the maintenance link.

## Right-sizing the effort

PIC/S PI 006-4, effective 1 October 2026, says qualification effort should reflect complexity and criticality: an autoclave warrants more than a packaging leaflet insertion machine. It also allows FAT and SAT results to reduce the scope of IQ and OQ testing, with justification. For software-driven equipment, [FDA's February 2026 Computer Software Assurance guidance](https://www.gmp-compliance.org/files/guidemgr/guidance-computer-software-assurance-production-quality-system.pdf) recommends a risk-based, least-burdensome approach and allows assurance to draw on supplier testing, while Part 11 still applies to the electronic records that evidence a validated state.

The point for your team: the regulators allow proportionate documentation. What they do not allow is gaps in the trail.

## Where Qualitum fits

Validate·AI is our agent-authored platform for the validation lifecycle, covering URS, FS, DQ, IQ, OQ, PQ, risk assessment and a live traceability matrix. The [AI Drafting Agent](https://qualitum.ai/agents/drafting) produces IQ/OQ/PQ and test specifications in your templates, and the [Supplier Comparison Agent](https://qualitum.ai/agents/supplier-comparison) scores offers against your URS. Every record is ALCOA+ checked at write-time and review-time, human signatures remain authoritative, and deployment is private inside your infrastructure with zero data egress. Teams see over 70% time savings in authoring.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

If you are qualifying a new line or clearing a backlog, see the [Validate·AI platform](https://qualitum.ai/platform) or start with a [paid pilot](https://qualitum.ai). For cleanrooms and utilities, there is a dedicated [cleanroom and utility qualification](https://qualitum.ai/platform/validate-ai/cleanroom) module.

## Our perspective

> Most qualification delays are not technical. The equipment works. The hours go into reformatting vendor protocols, chasing signatures, and rebuilding the URS-to-test trace before an audit, a fire drill we have all lived through.
>
> The regulators are clear that documentation should be proportionate and that integrity applies equally to paper and electronic records. That is an argument for generating documents from the URS in the first place, with integrity checks at the moment a record is written, not weeks later at review.
>
> That is why we built Validate·AI around agents that draft, trace and check, while people approve and sign. The evidence stays defensible, and your engineers spend their time on the judgments only they can make.
>
> *Matt*

## FAQ

### Do I need separate IQ, OQ and PQ documents?

Not necessarily. Annex 15 allows documents to be combined where appropriate, for example IQ and OQ. Each stage must still have its own predefined acceptance criteria and results.

### Can I reuse the vendor's FAT and SAT results?

PIC/S PI 006-4 allows FAT and SAT testing to reduce the scope of IQ and OQ testing with appropriate justification. Vendor protocols must also be confirmed as suitable and consistent with your procedures before approval, per Annex 15.

### Who approves a qualification protocol?

WHO Annex 3 requires approval by responsible persons, including the quality unit, before use. Any change must also be approved before it is implemented.

### When is requalification needed?

When change control, periodic review or deviation trends show the equipment may no longer be in a state of control. Any fixed requalification interval must be justified, with defined evaluation criteria.

## Sources

- [PIC/S PI 006-4, Qualification and Validation](https://picscheme.org/docview/11277)
- [FDA, Process Validation: General Principles and Practices](https://www.fda.gov/files/drugs/published/Process-Validation%2D%2DGeneral-Principles-and-Practices.pdf)
- [WHO TRS 1019, Annex 3, GMP validation](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1019-annex3-gmp-validation.pdf)
- [EU GMP Annex 15, Qualification and validation](https://nvza.nl/wp-content/uploads/Annex15-GMPZ-Herziening-2018-Kwalificatie-en-validatie-akkoord-IGJ.pdf)
- [ECA Foundation, Integrated Qualification and Validation Guide](https://www.gmp-compliance.org/files/guidemgr/ECA_Integrated_QV_GPG_Main-Document-and-Appendices_vers3_0.pdf)
- [ISPE Baseline Guide C&Q, QRM Addendum](https://ispewebassets.org/files/publications/guidance-documents/general-docs/ISPE-BGvol5-CQ2_Addendum.pdf)
- [FDA, Computer Software Assurance guidance](https://www.gmp-compliance.org/files/guidemgr/guidance-computer-software-assurance-production-quality-system.pdf)

## Recommended

- [Inspector Ready Annex 11 Compliance: Build Inspector Evidence With Automation](https://blog.qualitum.ai/annex-11-compliance)
- [Inspection Readiness Dashboard: What to Build and Show](https://blog.qualitum.ai/inspection-readiness-dashboard)
- [Cleanroom & utility qualification](https://qualitum.ai/platform/validate-ai/cleanroom)
- [Operational Qualification \(OQ\): Protocols and Best Practices](https://blog.qualitum.ai/operational-qualification-oq)

## FAQ
### Do I need separate IQ, OQ and PQ documents?
Not necessarily. Annex 15 allows documents to be combined where appropriate, for example IQ and OQ. Each stage must still have its own predefined acceptance criteria and results.

### Can I reuse the vendor's FAT and SAT results?
PIC/S PI 006-4 allows FAT and SAT testing to reduce the scope of IQ and OQ testing with appropriate justification. Vendor protocols must also be confirmed as suitable and consistent with your procedures before approval, per Annex 15.

### Who approves a qualification protocol?
WHO Annex 3 requires approval by responsible persons, including the quality unit, before use. Any change must also be approved before it is implemented.

### When is requalification needed?
When change control, periodic review or deviation trends show the equipment may no longer be in a state of control. Any fixed requalification interval must be justified, with defined evaluation criteria.
