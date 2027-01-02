---
title: Configuration Management in CSV: Stay Validated and Audit Ready
date: 2027-01-02
description: How configuration management works in computer system validation: baselines, change steps, drift reviews, traceability and what inspectors expect to see.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1798729349568_Pharmaceutical-QC-workstation-beside-analytical-instrument.jpeg
coverAlt: Pharmaceutical QC workstation beside analytical instrument
---

Configuration management in computer system validation (CSV) is how you prove that the system running today is the system you validated, or that every difference between the two was assessed, approved and tested. It takes a defined baseline, controlled changes, a status record and regular verification. The hard part is keeping requirements, specifications, tests and change records in step after go-live, which is why they belong in one connected, traceable flow of validation evidence.

## TL;DR

- Configuration management identifies what makes up a validated system, controls changes to it, records status and verifies that the records match reality.
- A usable baseline covers software, hardware, operating system, platform, interfaces and every setting that changes GxP behavior.
- Each change needs an impact assessment, approval before implementation, testing proportionate to risk and an updated baseline.
- Periodic review should actively look for undocumented changes by comparing the live system with its approved specification.
- Live traceability from requirement to test keeps you able to answer an inspector without rebuilding the story first.

## Table of Contents

- [What configuration management means in CSV](#what-configuration-management-means-in-csv)
- [What belongs in a controlled configuration baseline](#what-belongs-in-a-controlled-configuration-baseline)
- [How to change a validated configuration](#how-to-change-a-validated-configuration)
- [Finding configuration drift before an inspector does](#finding-configuration-drift-before-an-inspector-does)
- [Traceability, data integrity and audit readiness](#traceability-data-integrity-and-audit-readiness)
- [What regulators and industry guidance expect now](#what-regulators-and-industry-guidance-expect-now)
- [Our perspective: configuration evidence should stay connected](#our-perspective-configuration-evidence-should-stay-connected)
- [Put your next configuration change on a connected trail](#put-your-next-configuration-change-on-a-connected-trail)
- [FAQ](#faq)
- [Sources](#sources)

## What configuration management means in CSV

PIC/S, the international cooperation scheme for GMP inspectorates, describes [four configuration management activities](https://academy.gmp-compliance.org/guidemgr/files/PICS/PI%20011-3%20RECOMMENDATION%20ON%20COMPUTERISED%20SYSTEMS.PDF) in its 2007 guidance PI 011-3: identifying and defining the configuration items in a system, controlling their release and change through the life cycle, recording and reporting the status of items and change requests, and verifying that the items are complete and correct.

![Four configuration management activities from PIC/S guidance](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798729377961_Four-configuration-management-activities-from-PIC-S-guidance.jpeg)

A configuration item is anything you've decided to control individually: an application version, a database, a server image, an interface mapping, a report template, a role matrix. The configuration is the documented set of their physical and functional characteristics, and a change turns one configuration into another.

The OECD's 2022 advisory document on computerised systems in Good Laboratory Practice (No. 17) adds the test that matters during an inspection. The [configuration should be known at any point](https://www.bfr.bund.de/cm/349/No17_Application-of-GLP-Principles-to-Computerised-Systems_2022.pdf) from initial development through retirement, so that a study result can be traced to the validated configuration that produced it. That document is written for GLP, but the question travels well. If a batch was released 14 months ago, can you show which software version, which limits and which user roles were in force that day?

Change control and configuration management are closely linked and do different jobs. Change control decides whether a change may happen, under what conditions and with whose approval. Configuration management tells you what exists, what the change touches and what the system looks like afterward. PI 011-3 expects the formal change control procedure to cover its interface with configuration management, and teams often leave that handover vague. The change record gets closed, the specification stays at the old revision, and nobody notices until someone asks for both.

Scope starts one level up, with knowing which systems you have. If that list is shaky, fix your [GxP computerized systems inventory](https://blog.qualitum.ai/computerized-systems-inventory) first, because a baseline can't exist for a system nobody has recorded.

## What belongs in a controlled configuration baseline

The revised EU GMP Annex 11, published as a [draft for consultation in 2025](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en), is unusually direct here. Clause 6.6 says it should be clear which functionality is added or modified by configuration, the available options should be described in the requirements specification, and the chosen configuration should be documented in a controlled configuration specification.

That last document is the one to get right. A vendor's installation guide tells you what could be set. Your configuration specification has to say what you set, on which environment, at which revision and why.

| Baseline layer | Typical items | What tends to go missing |
|---|---|---|
| Infrastructure | Servers, virtual machines, storage, network zones | Changes made by IT under a routine ticket |
| Platform | Operating system, database, middleware, patch level | Patches applied after installation qualification |
| Application | Version, modules, licensed features, custom code | Features switched on by a vendor release |
| Business configuration | Workflows, limits, calculations, master data rules | Edits made directly by an administrator |
| Access | Roles, permissions, segregation of duties, e-signature settings | Temporary rights that stayed |
| Interfaces | Field mappings, transfer schedules, error handling | A change on the other system's side |
| Records | Audit trail settings, retention, backup configuration | Settings assumed to be vendor defaults |

Decide the level of detail by risk. A field that changes a release decision, a calculation or the content of an audit trail deserves its own line and its own test. A dashboard color doesn't. The same logic separates a configured function from custom code, which usually calls for deeper specification and testing, as covered in our guide to [configurable versus custom validation](https://blog.qualitum.ai/configurable-vs-custom-validation).

Clinical teams have an extra boundary to watch. When trial or site data passes through a healthcare provider's software, find out who controls its forms, roles and interfaces, since those settings also fall under the provider's own [healthcare compliance duties](https://sania.ingenia.cloud/blog/compliance-sanitaria). Write that ownership into the baseline, along with how you'll hear about changes.

The tools that manage your configuration need a sensible place in the picture too. ISPE distinguishes GxP records that support the medicinal product life cycle from IT process records, and notes that the latter, including configuration and change management records, may be held in [GAMP Category 1 tools](https://ispe.org/pharmaceutical-engineering/january-february-2025/gampr-approach-computerized-system-life-cycle-and) as described in GAMP 5 Second Edition, Appendix D9. Category 1 is the infrastructure software category, so your configuration repository generally doesn't need to be treated like the LIMS it describes.

## How to change a validated configuration

Take a realistic case. QC asks for a tighter specification limit in the LIMS, plus a new review step before results are approved. It sounds like 20 minutes of administrator work, and the clicking probably is.

### 1. Describe the change against the baseline

Name the configuration items affected, their current values and the proposed values. Here that's the limit on a named test method, the approval workflow and the role allowed to perform the new review. A request that only says "update LIMS workflow" can't be assessed, and it leaves your reviewer guessing later what was actually altered.

### 2. Assess impact and risk

Follow the change outward. The new limit may affect open samples, trend reports, the interface to your ERP and the SOP analysts work from. The review step changes the role matrix and possibly the audit trail entries. Trace from each item to its requirements and tests, and the regression scope falls out of the links. Without them, teams either retest everything (slow) or retest the obvious screen (risky).

### 3. Approve before anyone touches production

Approval should cover the change, the planned testing, the rollback route and the documents to be revised. [Health Canada's Annex 11 guide](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html) says changes to a computerized system, configurations included, should only be made in a controlled manner under a defined procedure.

### 4. Test in an environment that matches the baseline

A US federal resource guide on configuration and change management from CISA describes [testing changes in an isolated environment](https://www.cisa.gov/sites/default/files/c3vp/crr%5Fresources%5Fguides/CRR%5FResource%5FGuide-CCM.pdf) identical to the approved baseline before production, and rolling back unsuccessful changes immediately, followed by a post-mortem. The common failure is a test environment that's two patches behind, so the evidence describes a system you don't run.

The draft Annex 11 also wants installation and configuration [verified before testing starts](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) (clause 9.3), with supported operating system versions and security patches in place, and test cases traceable to requirements through a traceability matrix (clause 9.5).

### 5. Implement, verify and update the records

Deploy the approved change, confirm the production values match what was tested, then revise the configuration specification, traceability matrix, SOP and training records. Close the change only when those are done. Under the draft's clause 3.1, a significant change that may affect product quality, patient safety or data integrity is also subject to re-qualification and validation.

Routine IT work isn't exempt. OECD No. 17 expects [operating system patches and virus protection updates](https://www.bfr.bund.de/cm/349/No17_Application-of-GLP-Principles-to-Computerised-Systems_2022.pdf) to sit under formal change control or configuration management, for hardware and software alike. You can give them a pre-approved, lighter route, as long as the route is written down and each execution leaves a record. For approval roles and records in more detail, see these [six steps for inspector-ready change control](https://blog.qualitum.ai/validation-change-control).

## Finding configuration drift before an inspector does

Drift is the gap between the approved baseline and the installed system. It builds up through emergency fixes, vendor updates, administrator edits and temporary access that nobody removed. Each one seemed reasonable that afternoon.

Periodic review is where you catch it. Clause 14.2 of the draft Annex 11 expects the review to cover changes to hardware, software, configuration, platform, infrastructure and interfaces since the previous one, to confirm they're reflected in documentation, and to [identify undocumented changes](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en), for example through configuration auditing. Clause 14.3 sets the frequency by risk and calls for a final review at retirement.

Reading the closed change records and confirming they're signed won't find an unrecorded change. You have to compare in the other direction:

1. Export or capture the live settings, versions, roles and interface mappings.
2. Compare them item by item with the approved configuration specification.
3. Check audit trails and system logs for administrator actions with no matching change record.
4. Raise each unexplained difference as a deviation, assess what data it may have affected, then correct the system or approve the new state retrospectively with justification.

For a high-risk system, don't leave all of this to the scheduled review. The CISA guide pairs ongoing scanning for differences between authorized and installed baselines with log monitoring for unauthorized changes.

The Health Canada guide lists what a periodic evaluation should look at, including current functionality, deviation records, incidents, upgrade history, performance, reliability, security and validation status. It also expects an up-to-date system inventory and, for critical systems, system descriptions.

## Traceability, data integrity and audit readiness

An inspector's configuration question usually arrives as a chain. Which requirement does this setting meet? Where is it specified? Which test proved it? Who changed it since, and why? PI 011-3 tells inspectors to [ask for change control and configuration management details](https://academy.gmp-compliance.org/guidemgr/files/PICS/PI%20011-3%20RECOMMENDATION%20ON%20COMPUTERISED%20SYSTEMS.PDF) and to expect records that are readily available and well organized.

The draft Annex 11 asks for documented traceability between requirements, design specifications and test cases (clauses 6.5 and 9.5). Clause 12 calls for audit trails that capture who, what, when and why for manual user interactions, enabled and locked at all times.

Data integrity depends on this more than many teams expect. A changed calculation, a disabled audit trail setting or a widened permission can alter what a record means without anyone editing the record itself. That's why ALCOA+ (the expectation that data is attributable, legible, contemporaneous, original and accurate, and also complete, consistent, enduring and available) has to reach the settings around the data.

Try a simple drill on one critical system. Pick a setting that was changed in the past year and time how long it takes to produce the requirement, the specification revision, the change approval, the test result and the audit trail entry. If the answer involves a shared drive, two inboxes and the one engineer who remembers, you've found the work to do. Our article on [defensible validation evidence](https://blog.qualitum.ai/defensible-validation-evidence) shows what a complete chain looks like.

The chain also breaks where systems meet. Change and deviation records often live in the QMS while specifications and tests live elsewhere, so a [two-way QMS integration](https://blog.qualitum.ai/bi-directional-qms-integration) matters: the change record and the validation evidence it triggered should point to each other.

![Traceability, data integrity and audit readiness](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798729419955_Traceability-data-integrity-and-audit-readiness.jpeg)

## What regulators and industry guidance expect now

The direction across these documents is consistent: know the configuration, change it under procedure, and show the evidence.

| Source | Status | What it means for configuration |
|---|---|---|
| PIC/S PI 011-3 | Guidance, 2007 | Four configuration management activities and change control across all life cycle phases |
| Health Canada GUI-0050 | Canadian guide, 2021 | Changes, including configurations, made under a defined procedure |
| OECD GLP No. 17 | Advisory document, 2022 | Configuration known at any point in the life cycle |
| GAMP 5 Second Edition | Industry guide, 2022 | [Appendix M8](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571) covers project change and configuration management |
| Revised EU GMP Annex 11 | Draft, 2025 | Controlled configuration specification and periodic checks for undocumented changes |

The most notable recent movement is the Annex 11 revision, consulted on from July 7 to October 7, 2025. Treat its clause numbers as draft text and check the European Commission's final version before you cite them in an SOP. Preparing for it is still time well spent, since a configuration specification and a real drift check are sound practice under the older documents too. If you supply several markets, map which rules apply to which system, starting from this overview of [global GxP requirements](https://blog.qualitum.ai/global-gxp-requirements).

## Our perspective: configuration evidence should stay connected

> We think most configuration problems in CSV are documentation problems that surface late. The administrator knows what changed. The specification, the matrix and the test protocol don't, because updating each one by hand is a separate job that waits for a quiet week.
>
> That's why we built Qualitum as a multi-agent platform for the validation life cycle. Agents author the lifecycle documents, from URS and FS through IQ, OQ and PQ, and the traceability matrix is live. Every record is ALCOA+ checked when it's written and when it's reviewed, and human signatures remain authoritative. Your quality people keep the judgment calls: what's significant, what needs retesting, what gets approved.
>
> We also believe this evidence belongs under your control. Our platform is deployed privately within your infrastructure, with zero data egress and customer-managed encryption.
>
> *Matt*

## Put your next configuration change on a connected trail

Qualitum's [Validate·AI and Operate·AI platform](https://qualitum.ai/platform) brings agent-authored validation documents, live traceability, deviation and CAPA handling and integrations with major quality management systems to regulated life sciences teams. Our platform is designed to save more than 70% of authoring time, which is time your validation engineers can spend on impact assessment and review.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

A good place to begin is one system whose specification you already suspect is behind. You can [start a Qualitum pilot](https://qualitum.ai) on it, or see how we approach [agentic CSV and CQV from URS to PQ](https://qualitum.ai/industries/life-sciences).

## FAQ

### What is an example of configuration management in a GxP system?

A LIMS team keeps an approved specification listing the application version, specification limits, approval workflow, user roles and ERP interface mapping. When QC requests a new limit, the change is assessed against that list, approved, tested and deployed, and the specification moves to a new revision. A later review compares the live settings with it.

### What's the difference between configuration management and change control?

Configuration management defines what the system consists of and records its state over time. Change control governs how that state is allowed to change, including assessment and approval. You need a defined link between the two so that no change closes while the baseline is still out of date.

### Does a SaaS or vendor-configured system need a configuration specification?

Yes, document the settings you chose and the functions they add or modify, even when the vendor runs the software. Record vendor release versions as configuration items too, and assess each release for new or altered behavior before relying on it for GxP work.

### Is CSV still used?

Yes. Regulated companies still have to show that computerized systems are fit for intended use and stay in a validated state. Risk-based assurance approaches change how much testing and documentation you produce for a given function, and you still need a known, controlled configuration underneath.

## Sources

- [PIC/S PI 011-3: Good practices for computerised systems in regulated GxP environments](https://academy.gmp-compliance.org/guidemgr/files/PICS/PI%20011-3%20RECOMMENDATION%20ON%20COMPUTERISED%20SYSTEMS.PDF)
- [OECD GLP Advisory Document No. 17 on computerised systems](https://www.bfr.bund.de/cm/349/No17_Application-of-GLP-Principles-to-Computerised-Systems_2022.pdf)
- [European Commission: draft revised EU GMP Annex 11](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [Health Canada: Annex 11 guide, computerized systems (GUI-0050)](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html)
- [CISA: CRR Resource Guide, Configuration and Change Management](https://www.cisa.gov/sites/default/files/c3vp/crr%5Fresources%5Fguides/CRR%5FResource%5FGuide-CCM.pdf)
- [ISPE: A GAMP approach to computerized system life cycle and IT process records](https://ispe.org/pharmaceutical-engineering/january-february-2025/gampr-approach-computerized-system-life-cycle-and)
- [ISPE GAMP 5: A Risk-Based Approach to Compliant GxP Computerized Systems, Second Edition](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571)

## Recommended

- [7 Inspection Ready CSV Best Practices for Validation Managers](https://blog.qualitum.ai/csv-best-practices)
- [Seven Phase CSV Lifecycle for QA: CSA Risk and Automation](https://blog.qualitum.ai/csv-lifecycle)
- [Making DevOps CSV Compliance Audit-Ready in Regulated Pipelines](https://blog.qualitum.ai/devops-csv-compliance)
- [ALM Validation in CSV: Connecting Your Lifecycle Records](https://blog.qualitum.ai/alm-validation-csv)

## FAQ
### What is an example of configuration management in a GxP system?
A LIMS team keeps an approved specification listing the application version, specification limits, approval workflow, user roles and ERP interface mapping. When QC requests a new limit, the change is assessed against that list, approved, tested and deployed, and the specification moves to a new revision. A later review compares the live settings with it.

### What's the difference between configuration management and change control?
Configuration management defines what the system consists of and records its state over time. Change control governs how that state is allowed to change, including assessment and approval. You need a defined link between the two so that no change closes while the baseline is still out of date.

### Does a SaaS or vendor-configured system need a configuration specification?
Yes, document the settings you chose and the functions they add or modify, even when the vendor runs the software. Record vendor release versions as configuration items too, and assess each release for new or altered behavior before relying on it for GxP work.

### Is CSV still used?
Yes. Regulated companies still have to show that computerized systems are fit for intended use and stay in a validated state. Risk-based assurance approaches change how much testing and documentation you produce for a given function, and you still need a known, controlled configuration underneath.
