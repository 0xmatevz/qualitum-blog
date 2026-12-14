---
title: Supplier Audit Trails in GxP: What to Demand and Review
date: 2026-12-14
description: How GxP teams get, review and contract for supplier audit trails: what they must capture, what regulators expect, and what to do when vendor records are missing.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797100347673_Quality-team-reviewing-a-supplier-data-audit-trail.jpeg
coverAlt: Quality team reviewing a supplier data audit trail
---

A supplier audit trail is the secure, time-stamped record of who created, changed or deleted GxP data inside a vendor's system, and your company stays responsible for it even though the vendor holds it. The practical test is simple: during an inspection, can you get that trail, read it, and explain it? Qualitum's platform is built around that test. It runs inside the customer's own infrastructure, and every record is ALCOA+ checked at write-time and review-time. That keeps the evidence in your hands rather than a vendor's.

## TL;DR

- An audit trail records the who, what, when and why of changes to GxP records. A supplier audit is a separate event that checks whether the trail exists and works.
- Access to vendor audit trails has to be written into the contract or quality agreement before you rely on the system. Retrofitting it after a finding is slow.
- Review data audit trails (changes to GxP records), not every system log. Scope and frequency come from risk assessment.
- When a vendor's records are incomplete, document the gap, the mitigation and the remediation plan with dates.
- Evidence that lives in your own environment avoids most access problems.

## Table of Contents

- [What a supplier audit trail is, and what it isn't](#what-a-supplier-audit-trail-is-and-what-it-isnt)
- [What the trail must capture](#what-the-trail-must-capture)
- [Getting vendor audit trail access into the contract](#getting-vendor-audit-trail-access-into-the-contract)
- [Reviewing the trail without drowning in it](#reviewing-the-trail-without-drowning-in-it)
- [When vendor records are incomplete or out of reach](#when-vendor-records-are-incomplete-or-out-of-reach)
- [How Qualitum approaches it](#how-qualitum-approaches-it)
- [Perspective](#perspective)
- [FAQ](#faq)
- [Sources](#sources)

## What a supplier audit trail is, and what it isn't

The UK MHRA's data integrity guidance [defines the audit trail](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf) as metadata about the creation, modification or deletion of GxP records. It has to be recorded securely, without obscuring or overwriting the original, so someone can reconstruct who did what, when and why. The FDA's [data integrity Q&A](https://www.fda.gov/media/119267/download) describes it as a secure, computer-generated, time-stamped record, and gives an HPLC run as the example. That trail should show the user name, the date and time of the run, the integration parameters used, and any reprocessing along with its justification.

People mix up three things that sound alike. A supplier audit is a planned visit or remote assessment of the vendor. A system log records technical events such as logins, password changes and configuration adjustments. A data audit trail records what happened to the GxP data itself. ISPE notes that failing to separate [data audit trails from technical logs](https://ispe.org/pharmaceutical-engineering/march-april-2026/audit-trail-review-regulation-and-practice-gxp) leads to two bad outcomes: exhausting reviews of irrelevant events, or shallow reviews that miss changes to regulated records. It traces this to SOPs that don't define review scope and to QA, IT and business users who aren't aligned.

The supplier angle is the contract-giver's problem. WHO's data integrity guideline (TRS 1033, Annex 4) says the [contract giver is ultimately responsible](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf) for the integrity of data the contract acceptor provides, and that periodic site audits should cover raw data, metadata and audit trails identified in risk assessment.

![What a supplier audit trail is, and what it isn't](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797100386972_What-a-supplier-audit-trail-is-and-what-it-isn-t.jpeg)

## What the trail must capture

Regulators agree on the core fields. PIC/S PI 041-1 (section 9.6) lists [the user, the action with old and new values, the date and time, the reason, and the authorizing person](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf) for changes. It also expects the system to produce a readable copy, ideally with search and spreadsheet export.

The July 2025 draft revision of EU Annex 11 goes further. Section 12.2 asks for the [user and role, old and new values, and a time stamp including time zone](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en), recorded at the time of the event and not reconstructed at the end of a process. The system should prompt for and register the reason when a value changes. Sections 12.3 and 12.4 add that the trail must be enabled and locked, that deactivating it must itself create an entry, and that users can sort, search or export the data. It is a draft, so check the status of the final text before you write requirements around it.

WHO requires audit trails to be [enabled at installation and to stay enabled](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf), with periodic verification. The original 2011 [Annex 11, section 9](https://health.ec.europa.eu/document/download/8d305550-dd22-4dad-8463-2ddb4a1345f1_en?filename=annex11_01-2011_en.pdf) asks that audit trails be available, convertible to an intelligible form and regularly reviewed. Health Canada's [GUI-0050](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html) (10 August 2021) says the same.

For a vendor, turn that into a short acceptance list:

1. Every GxP-relevant change, deletion and creation is attributed to a named individual and role.
2. Old and new values are kept, with a reason.
3. Time stamps carry a time zone and come from the system, not the user.
4. Nobody can edit or switch off the trail, and an administrator's attempt is itself logged.
5. You can search, filter and export it in a readable form.
6. Retention matches the record's retention period.

Qualitum's [audit trail design guide](https://blog.qualitum.ai/audit-trail-design) walks through these elements from a procurement angle, and the [ALCOA+ audit trail guide](https://blog.qualitum.ai/alcoa-audit-trails) ties them to the attributes regulators test.

## Getting vendor audit trail access into the contract

Access you can't exercise on a Tuesday afternoon during an inspection is not access. The MHRA guidance (section 6.20) calls for technical agreements with IT suppliers and cloud providers that guarantee [timely access to data, including metadata and audit trails](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf), for the data owner and for the authorities, plus responsibilities for archiving and continued readability.

The EU Annex 11 draft (section 7.5) lists what the service contract should cover: [supplier-audit conditions, inspection support, an exit strategy and a process for testing new releases](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en). PIC/S (section 10.3.2) wants quality agreements with [data governance expectations, transparent deviation reporting and a duty to notify you of data integrity failures](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf). WHO also requires that GxP data management [not be sub-contracted without your prior approval](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf), and that the agreement say what happens to data responsibilities when it expires.

Put together, the clauses worth negotiating are:

- Response time for audit trail and metadata requests, stated in hours or days.
- Export format, with the trail kept searchable (the Annex 11 draft rejects flat, locked files as the complete copy).
- Retention period and who archives, and readability for the whole period.
- Access for your auditors and for inspectors.
- Notification of data integrity failures and sub-processor changes.
- Exit and bankruptcy provisions, so the trail outlives the relationship.

A healthcare IT buyer's view of [SLA clauses for vendors](https://astrarad.com/resources/sla-clauses-healthcare-vendors) shows how turnaround and compliance reporting terms get written in practice. For cloud and software suppliers specifically, this overview of [data governance responsibilities](https://blog.connectedmedics.com/blog/why-healthcare-data-governance-matters) covers who owns archiving and record readability.

When you audit the vendor itself, PIC/S section 10.3.3 expects the audit to [verify data integrity measures](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf) and the contract acceptor to give reasonable access to data generated on your behalf. Our guides to [SaaS vendor audits](https://blog.qualitum.ai/vendor-audit-saas), [vendor audit questions](https://blog.qualitum.ai/saas-vendor-audit-questions) and [vendor audit preparation](https://blog.qualitum.ai/vendor-audit-preparation) cover the audit itself.

## Reviewing the trail without drowning in it

The FDA says the people responsible for record review [should review the audit trail with the rest of the record](https://www.fda.gov/media/119267/download), and that production and control records, audit trails included, are reviewed and approved by the quality unit under 21 CFR 211.192. Frequency follows the data: if a regulation sets a review point, such as after each significant step under 211.188(b) or before batch release under 211.22, the trail is reviewed at the same point. Otherwise, set it by risk, looking at data criticality, controls and impact on product quality.

The MHRA is explicit that review need not include [every system activity such as log-on and log-off](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf), and that exception reporting with a validated search tool is acceptable. ISPE reports that GAMP 5 (Second Edition) advises routine review only of [audit trails linked to predicate records](https://ispe.org/pharmaceutical-engineering/march-april-2026/audit-trail-review-regulation-and-practice-gxp).

The Annex 11 draft (sections 12.5 to 12.10) adds a stricter picture: a documented procedure, review by someone not involved in the activity, a targeted and risk-based focus on changes that suggest GMP violations, and completion before batch release unless a later check is justified. Our [audit trail review guide](https://blog.qualitum.ai/audit-trail-review) and the piece on [audit trail violations](https://blog.qualitum.ai/audit-trail-violations) show what reviewers should look for.

A worked case: a supplier's LIMS holds your release test results. Your risk assessment marks result edits, reprocessing and deletions as in scope, and logins as out. You ask the vendor for a filtered export of edits for the batch, covering user, old and new values and reason, and reviewers check that each change has a justification and an authorized approver. That is a few lines of review per batch, not thousands.

![Reviewing the trail without drowning in it](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797100426949_Reviewing-the-trail-without-drowning-in-it.jpeg)

## When vendor records are incomplete or out of reach

Summary reports are a weak substitute. PIC/S section 7.8 says they [omit critical supporting data and metadata](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf), so before accepting summary data you should evaluate the supplier's quality system, normally on site where risk justifies it, including how the reports are generated and distributed.

Legacy systems with no audit trail get a conditional pass at best. WHO allows [add-on software or paper-based controls](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf) only for defined temporary periods within defined timelines. The MHRA expects demonstrated progress toward an add-on or upgrade, and says a deficiency may be cited where remediation [hasn't been identified or implemented in time](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf). So the file you keep should hold the risk assessment, the interim control, an owner and a dated plan.

If you find actual manipulation or loss, PIC/S section 12.1.1 expects a comprehensive investigation covering interviews, omissions, alterations and deletions, scope and timeframe, and root cause, plus interim patient protection, long-term CAPA and effectiveness checks.

## How Qualitum approaches it

The weak point in most supplier arrangements is that the evidence sits in someone else's system. Qualitum's Validate·AI and Operate·AI are deployed privately within the customer's infrastructure, with zero data egress and customer-managed encryption. Every record is ALCOA+ checked at write-time and review-time, human signatures stay authoritative, and the platform integrates with existing quality management systems. Audit trails and traceability for validation work are generated in the environment you control, so inspectors' requests don't wait on a vendor's support queue. You can see the [platform](https://qualitum.ai/platform) or ask about a paid pilot on the [Qualitum site](https://qualitum.ai).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

For teams working across jurisdictions, the [life sciences page](https://qualitum.ai/industries/life-sciences) describes agentic CSV and CQV from URS to PQ.

## Perspective

> Most audit findings on supplier trails come down to a clause nobody wrote. Teams audit the vendor carefully, then discover that export, retention and exit were never agreed. We built Qualitum so the validation evidence, and its trail, stays inside your own infrastructure, with ALCOA+ checks at write and review and your signatures as the final authority.
>
> The aim is a state where an inspector's request for a trail is a query, not a fire drill. That is the standard we'd hold any supplier arrangement to, ours included.
>
> *Matt*

## FAQ

### What is an example of a supplier audit trail?

An HPLC run in a contract lab's system is the classic one. The trail shows the user, the date and time of the run, the integration parameters and any reprocessing with its justification, as described in the [FDA's data integrity guidance](https://www.fda.gov/media/119267/download). Your review checks that each reprocessing has a reason and an approver.

### Do we review every log entry the vendor's system produces?

No. Data audit trails tied to GxP records are the focus, and system events such as logins are reviewed only where your risk process says so. Exception reporting through a validated search tool is acceptable to the MHRA.

### Who is responsible if the supplier's data is wrong?

You are. WHO's guideline holds the contract giver ultimately responsible for the integrity of data from the contract acceptor. That is why the quality agreement and the periodic audit need to cover audit trail access.

### What should we do if a vendor can't provide an audit trail?

Document a risk assessment, put interim controls in place for a defined period, and set a dated remediation plan, whether an add-on or a replacement system. Open-ended tolerance is what draws a citation.

## Sources

- [MHRA GxP Data Integrity Guidance and Definitions, March 2018](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf)
- [FDA Data Integrity and Compliance With Drug CGMP, December 2018](https://www.fda.gov/media/119267/download)
- [ISPE, Audit Trail Review: Regulation and Practice in GxP, 2026](https://ispe.org/pharmaceutical-engineering/march-april-2026/audit-trail-review-regulation-and-practice-gxp)
- [WHO TRS 1033, Annex 4: Guideline on Data Integrity](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)
- [PIC/S PI 041-1 Guidance on Data Integrity, 2021](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf)
- [EU Annex 11 revision draft, July 2025](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [EU GMP Annex 11, 2011](https://health.ec.europa.eu/document/download/8d305550-dd22-4dad-8463-2ddb4a1345f1_en?filename=annex11_01-2011_en.pdf)
- [Health Canada GUI-0050, Annex 11, 2021](https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/annex-11-guide-computerized-systems-gui-0050.html)
- [SLA clauses for healthcare vendors](https://astrarad.com/resources/sla-clauses-healthcare-vendors)
- [Healthcare data governance](https://blog.connectedmedics.com/blog/why-healthcare-data-governance-matters)

## Recommended

- [Pass Inspections: GxP Audit Trail Design for Procurement, 7 Elements](https://blog.qualitum.ai/audit-trail-design)
- [SaaS Vendor Audit Questions for GxP Teams](https://blog.qualitum.ai/saas-vendor-audit-questions)
- [SaaS Vendor Audits in GxP: A Risk-Based Guide for QA](https://blog.qualitum.ai/vendor-audit-saas)
- [Audit Trail Review: Inspection-Ready Guide for QA Teams](https://blog.qualitum.ai/audit-trail-review)

## FAQ
### What is an example of a supplier audit trail?
An HPLC run in a contract lab's system is the classic one. The trail shows the user, the date and time of the run, the integration parameters and any reprocessing with its justification, as described in the FDA's data integrity guidance. Your review checks that each reprocessing has a reason and an approver.

### Do we review every log entry the vendor's system produces?
No. Data audit trails tied to GxP records are the focus, and system events such as logins are reviewed only where your risk process says so. Exception reporting through a validated search tool is acceptable to the MHRA.

### Who is responsible if the supplier's data is wrong?
You are. WHO's guideline holds the contract giver ultimately responsible for the integrity of data from the contract acceptor. That is why the quality agreement and the periodic audit need to cover audit trail access.

### What should we do if a vendor can't provide an audit trail?
Document a risk assessment, put interim controls in place for a defined period, and set a dated remediation plan, whether an add-on or a replacement system. Open-ended tolerance is what draws a citation.
