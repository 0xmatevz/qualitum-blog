---
title: URS vs FS: What Each Spec Does in GxP Validation
date: 2026-12-21
description: URS vs FS in GxP validation: who writes each, what belongs in them, how they trace to tests, and how to resolve conflicts between them before they hit execution.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797705129806_Quality-professional-comparing-validation-specification-documents.jpeg
coverAlt: Quality professional comparing validation specification documents
---

The URS says what you need the system to do. The FS says how the system will behave to meet each of those needs. The URS belongs to the user, the FS to the supplier or developer, and the traceability between them is what a validation test later proves. When the two drift apart, you find out during execution, when a test passes against one document and fails against the other. We built Qualitum's [Validate·AI](https://qualitum.ai/platform) around keeping that link live from URS to PQ.

## TL;DR

- A URS is the user's statement of intended use, constraints and acceptance expectations. An FS is the answer: functions, performance and interfaces, one response per requirement.
- The two should not duplicate each other. They have different authors and different jobs.
- Every URS item should map to at least one FS item, and every test script should relate to both.
- Conflicts are cheapest to fix before execution. After that, they become deviations and change control.
- For commercial off-the-shelf systems, the FS is often the vendor's document, and you judge its fit against your URS.

## Table of Contents

- [What each document is for](#what-each-document-is-for)
- [Who writes what, and who owns it](#who-writes-what-and-who-owns-it)
- [What belongs in a URS and what belongs in an FS](#what-belongs-in-a-urs-and-what-belongs-in-an-fs)
- [Tracing URS to FS to tests](#tracing-urs-to-fs-to-tests)
- [When the URS and FS disagree](#when-the-urs-and-fs-disagree)
- [Where the manual approach breaks](#where-the-manual-approach-breaks)
- [How Qualitum handles the URS to FS chain](#how-qualitum-handles-the-urs-to-fs-chain)
- [Perspective](#perspective)
- [FAQ](#faq)
- [Sources](#sources)

## What each document is for

The user requirements specification (URS) defines what the user needs the system to do: intended use, functions, constraints, interfaces and performance expectations, without prescribing the design. [PIC/S PI 011-3](https://picscheme.org/docview/3444) calls the establishment and agreement of requirements of paramount importance. It also says a properly documented URS should be complete, realistic, definitive and testable, with each requirement reviewed, authorised and uniquely catalogued, no conflicts between requirements, and a clear distinction between mandatory regulatory requirements and optional features.

The functional specification (FS) responds to it. According to the same guidance, the supplier (in-house developers included) develops the functional specifications from the URS, giving a precise and detailed description of each essential requirement, including functions, performances and, where applicable, design constraints. Put plainly, the URS is a need and the FS is the answer to it.

The guidance also notes that for particular types and levels of systems, a combined URS and FS may be appropriate. That is a decision to document, based on system complexity and risk. It isn't a shortcut to take by default.

| | URS | FS |
|---|---|---|
| Question answered | What must the system do for us? | How will the system behave to do it? |
| Owner | The user or process owner | The supplier or developer |
| Level | Intended use, constraints, regulatory and data integrity needs | Functions, performance, interfaces, design constraints |
| Written | First, before selection or build | After the URS, from it |
| Basis for | Acceptance testing and PQ | Operational testing and design verification |

## Who writes what, and who owns it

The URS is the user's responsibility, although it may be completed after consulting suppliers or experts. The [ISBT validation guidelines](https://www.csbt.org.cn/uploads/soft/231008/3_1129475011.pdf) describe supplier responses and system functional specifications being compared with the URS during selection, to see which systems might qualify.

Ownership stays with you even when someone else holds the pen. The [EMA guideline on computerised systems in clinical trials](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf) says the responsible party must take full ownership of the user requirements even when a vendor documented them. It also says requirements should be kept up to date through the lifecycle as functionality changes.

The split depends on what you're buying. The Swiss [AGIT guideline v4.0](https://www.anmeldestelle.admin.ch/dam/en/sd-web/J4vLWuiKpaQY/2025_Good%20Laboratory%20Practice%20(GLP)%20AGIT%20%E2%80%93%20Validation%20of%20Computerised%20Systems%20V4.0.pdf) (April 2025) says that for custom-built systems the supplier translates the URS into the FS. For commercial products, the user determines whether the offered functionality meets the URS. PIC/S calls this the "degree of fit" between your requirements and the package, with any configuration, modification or coding then controlled and validated.

A practical consequence: with a configurable commercial system, the vendor's FS is not something you write, but you do review it. The Japanese [JPMA ER/ES CSV Q&A](https://www.jpma.or.jp/information/evaluation/results/allotment/nmeom8000000fgfb-att/EI_20260302_eresqa.pdf) (March 2026) advises that when a vendor produces CSV documents, the user checks the URS for omissions and ambiguity and confirms the FS reflects it. It also recommends writing your own URS from a business-process view and mapping each item into the FS.

## What belongs in a URS and what belongs in an FS

The most common failure is a URS that quietly turns into a design document. The ISBT guidelines, citing GAMP-recommended rules, say each requirement should carry a unique reference, stay within 250 words, avoid duplicating or contradicting other statements, be a requirement and not a design solution, and be testable and traceable.

A URS typically covers scientific, business, regulatory, security, data integrity and audit trail, performance and quality aspects, according to the AGIT guideline. Health Canada's [Annex 11 guide GUI-0050](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html) adds that URS content should rest on a documented risk assessment and GMP impact, with requirements traceable through the lifecycle.

Here is a worked example for a batch record system.

- URS: "Electronic batch records must record the identity of the operator and the time of each critical entry, and prevent changes without a reason being captured."
- FS: "On saving a critical entry, the system stamps it with the authenticated user ID and a server-generated timestamp. Editing a saved entry opens a mandatory reason-for-change field and writes the prior value to the audit trail."

The URS line says nothing about user IDs, servers or fields. The FS line says nothing about why the operator matters. If your URS names a database or a screen layout, it is already doing the FS's job, and a supplier can't propose a better design. For more on how these slip, see our piece on [URS writing mistakes](https://blog.qualitum.ai/urs-writing-mistakes).

## Tracing URS to FS to tests

Traceability is the reason the split exists. [PIC/S section 13.4](https://picscheme.org/docview/3444) says test scripts should be formally documented and related to both the URS and the FS. The Annex 11 draft goes further: requirements should be maintained throughout the lifecycle, form the basis for qualification and validation, and be [traceable to design specifications and test cases](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en).

In practice that means a matrix with at least these links: URS item, FS item, test case, result. Two gaps show up in audits. A URS item with no FS item means nobody designed for it. An FS item with no URS item means the system does something nobody asked for, which is a risk in itself. The second gap is easy to miss and is the one that tends to surprise a team during inspection.

![Traceability links between requirements specifications and tests](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797705187495_Traceability-links-between-requirements-specifications-and-tests.jpeg)

Risk assessment hooks in here too. PIC/S section 9.4 says evaluating the URS and FS should identify the GxP requirements the system covers, that the URS should form the basis of the risk assessment, and that the assessment may be based on the FS where it is related to the URS. Requirements ranked critical get the deepest testing.

For US readers, the FDA's [General Principles of Software Validation](https://www.fda.gov/media/73141/download) expects each requirement to be evaluated for accuracy, completeness, consistency, testability, correctness and clarity. It also expects a traceability analysis between software requirements, system requirements and risk analysis results. It cites 21 CFR 820.30(c) for a mechanism to deal with incomplete, ambiguous or conflicting requirements. The FDA's [Computer Software Assurance guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/computer-software-assurance-production-and-quality-management-system-software), issued 3 February 2026, describes a risk-based approach for production and quality system software and aligns with the amended Part 820 QMSR that took effect 2 February 2026. The risk-based logic still depends on clear requirements underneath.

Our article on [one test per requirement](https://blog.qualitum.ai/functional-specification-validation) goes into how to write FS statements a test can actually verify, and [FS vs DS validation](https://blog.qualitum.ai/fs-vs-ds-validation) covers the next layer down.

## When the URS and FS disagree

Disagreement is normal. The skill is catching it early and settling it by rule.

PIC/S treats the URS as the definitive statement of what the system must or must not do, and the FS should define a system that meets it. So when they conflict, the default is that the URS wins and the FS is corrected, unless the requirement itself was wrong. If the requirement was wrong, change the URS through controlled review, then realign the FS. Either way, the change is documented and approved.

During execution, a failed test can point at three things. The ISBT guidelines require every failure to be investigated to decide whether the test case was badly written, the user erred, or there was a specification error or system limitation. The fix is documented, and a risk-based decision determines whether only that test is rerun or a wider regression is needed.

The Annex 11 draft allows conditional approval when acceptance criteria are not met or deviations stay open, provided a documented assessment finds no impact on product quality, patient safety or data integrity. The approval is recorded in the validation report and outstanding actions are followed up.

Changes after go-live follow the same logic. The JPMA Q&A says to analyze the impact of a change, check whether a design specification change touches the FS or URS, and update only what is affected. Depending on impact, that is no update, an FS-only update or both. It also says an upgrade's testing scope follows functional risk and the URS: a module addition may need only that module tested, while a full version upgrade needs overall testing. PIC/S adds that changes need stakeholder review and authorisation, with testing before release and the URS and system description updated as lifecycle evidence. Our guide to [validation change control](https://blog.qualitum.ai/validation-change-control) lays out the steps for QA leads.

![When the URS and FS disagree](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797705227385_When-the-URS-and-FS-disagree.jpeg)

## Where the manual approach breaks

Most URS and FS problems are bookkeeping problems. Requirement IDs get renumbered in a Word revision, the matrix lives in a spreadsheet, and the FS gets updated without anyone reopening the URS. The matrix is correct on the day it's signed and stale a month later. That is the fire drill before an audit.

Two habits help regardless of tooling. Give each requirement a unique, permanent ID, and make every change to either document go through the same review as the original. For global programs, also check which authority's expectations apply to which site, which our overview of [global GxP requirements](https://blog.qualitum.ai/global-gxp-requirements) maps out.

## How Qualitum handles the URS to FS chain

Qualitum's platform covers the validation lifecycle from URS and FS through DQ, IQ, OQ and PQ, with a live traceability matrix, protocol authoring, and deviation and CAPA handling. Every record is ALCOA+ checked at write-time and review-time, and human signatures remain authoritative. It deploys privately within the customer's infrastructure and integrates with major quality management systems. Teams that want to see how it handles requirements can read about [URS automation](https://blog.qualitum.ai/urs-automation), then look at the [life sciences page](https://qualitum.ai/industries/life-sciences) or the [platform](https://qualitum.ai/platform). Engagements begin with a paid pilot.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

Contracts are based on the number of agentic systems activated, on annual agreements, with no per-seat pricing.

## Perspective

> The URS and FS are where validation time is won or lost, and most of it is lost on upkeep, not on writing. The first draft takes days. Keeping every requirement, specification line and test aligned through six revisions takes months.
>
> We built Qualitum so the link between a requirement and its evidence is maintained as the work happens. Our agents author and trace, our ALCOA+ checks run when a record is written and again when it is reviewed, and a human signature stays authoritative. The reviewer's job becomes judgment: is this the right requirement, is this the right risk ranking. It is not hunting for the orphaned line item.
>
> Our position is that traceability should be a by-product of the work, not a document assembled before an inspection. Teams that work this way tell us less about their matrix and more about their products, which is the point.
>
> *Matt*

## FAQ

### Is FS the same as FRS or FDS?

In most organizations, yes: functional specification, functional requirements specification and functional design specification all name the document that answers the URS. Check how your quality system defines each term, because some firms use FDS for a more design-level document. Whatever the label, the content test is the same: it describes behavior in response to specific requirements.

### Can a URS and FS be one document?

PIC/S PI 011-3 says a combined URS and FS may be appropriate for particular types and levels of systems. Document the rationale. Keep the requirement statements and the functional responses separately identifiable so each can be traced and tested.

### Who approves the URS?

The process owner and quality approve it, and the supplier should understand and agree to it, per PIC/S. The user keeps ownership even when a vendor drafts it, as the EMA clinical trial guideline states.

### Does the URS or the FS set the acceptance criteria?

The URS is the basis for user acceptance testing and PQ, according to the AGIT guideline. FS statements drive the functional tests that show the system behaves as designed. Acceptance criteria should still trace back to a URS item.

## Sources

- [PIC/S PI 011-3, Good Practices for Computerised Systems in Regulated GxP Environments](https://picscheme.org/docview/3444)
- [EMA, Guideline on computerised systems and electronic data in clinical trials](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf)
- [Swiss AGIT, Validation of Computerised Systems v4.0](https://www.anmeldestelle.admin.ch/dam/en/sd-web/J4vLWuiKpaQY/2025_Good%20Laboratory%20Practice%20(GLP)%20AGIT%20%E2%80%93%20Validation%20of%20Computerised%20Systems%20V4.0.pdf)
- [Health Canada, Annex 11 guide GUI-0050](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html)
- [ISBT Guidelines for Validation of Automated Systems in Blood Establishments](https://www.csbt.org.cn/uploads/soft/231008/3_1129475011.pdf)
- [JPMA ER/ES CSV Q&A, March 2026](https://www.jpma.or.jp/information/evaluation/results/allotment/nmeom8000000fgfb-att/EI_20260302_eresqa.pdf)
- [European Commission, Annex 11 draft](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [FDA, General Principles of Software Validation](https://www.fda.gov/media/73141/download)
- [FDA, Computer Software Assurance for Production and Quality Management System Software](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/computer-software-assurance-production-and-quality-management-system-software)

## Recommended

- [FS vs DS Validation: What Each Spec Proves and Where They Differ](https://blog.qualitum.ai/fs-vs-ds-validation)
- [URS Writing Mistakes: 9 Errors That Break Validation](https://blog.qualitum.ai/urs-writing-mistakes)
- [URS Automation: Draft, Trace and Approve Requirements Faster](https://blog.qualitum.ai/urs-automation)
- [CSV Deliverables List: What a GxP System Needs, URS to VSR](https://blog.qualitum.ai/csv-deliverables-list)

## FAQ
### Is FS the same as FRS or FDS?
In most organizations, yes: functional specification, functional requirements specification and functional design specification all name the document that answers the URS. Check how your quality system defines each term, because some firms use FDS for a more design-level document. Whatever the label, the content test is the same: it describes behavior in response to specific requirements.

### Can a URS and FS be one document?
PIC/S PI 011-3 says a combined URS and FS may be appropriate for particular types and levels of systems. Document the rationale. Keep the requirement statements and the functional responses separately identifiable so each can be traced and tested.

### Who approves the URS?
The process owner and quality approve it, and the supplier should understand and agree to it, per PIC/S. The user keeps ownership even when a vendor drafts it, as the EMA clinical trial guideline states.

### Does the URS or the FS set the acceptance criteria?
The URS is the basis for user acceptance testing and PQ, according to the AGIT guideline. FS statements drive the functional tests that show the system behaves as designed. Acceptance criteria should still trace back to a URS item.
