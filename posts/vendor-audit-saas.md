---
title: SaaS Vendor Audits in GxP: A Risk-Based Guide for QA
date: 2026-12-01
description: How to scope, run and document a SaaS vendor audit in GxP: risk tiers, evidence to request, how far to rely on vendor reports, and when to re-audit.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1795960868148_QA-auditor-reviews-SaaS-evidence-beside-analyzer.jpeg
coverAlt: QA auditor reviews SaaS evidence beside analyzer
---

A SaaS vendor audit in a regulated life-sciences setting is a risk-based assessment of the provider's quality system, software lifecycle, data integrity controls and security, done so that you, the regulated company, can show why you trust the service for its intended use. Regulators do not hand the accountability to the vendor. Your scope, your evidence and your documented conclusion are what an inspector will ask for. The fastest way to get there is to size the audit to the risk of the use case, ask for evidence that is already structured for review, and keep the findings in one traceable record.

## TL;DR

- No major GxP regulation prescribes a supplier audit for every cloud service. The need is decided by your documented risk assessment of the intended use.
- For SaaS, the provider validates the system and you validate your configuration for intended use. Accountability for fit-for-use stays with you.
- An audit can be onsite, remote, postal or a document review (SOC 2 Type 2, ISO 27001, ISO 9001). FDA's 2026 CSA guidance accepts a combination.
- You may use vendor documentation if you assess it as adequate and can show inspectors the evidence.
- Audit readiness is continuous: change notifications, incidents and release cadence should trigger review, not a calendar alone.

## Table of Contents

- [What a SaaS vendor audit is, and what it is not](#what-a-saas-vendor-audit-is-and-what-it-is-not)
- [Do you have to audit at all? Setting scope by risk](#do-you-have-to-audit-at-all-setting-scope-by-risk)
- [Audit formats and what FDA's 2026 guidance accepts](#audit-formats-and-what-fdas-2026-guidance-accepts)
- [Evidence to request: a practical list](#evidence-to-request-a-practical-list)
- [Running the audit: from plan to finding](#running-the-audit-from-plan-to-finding)
- [Relying on vendor documents without losing accountability](#relying-on-vendor-documents-without-losing-accountability)
- [Keeping oversight alive after qualification](#keeping-oversight-alive-after-qualification)
- [Where Qualitum fits](#where-qualitum-fits)
- [Our perspective](#our-perspective)
- [FAQ](#faq)
- [Sources](#sources)

## What a SaaS vendor audit is, and what it is not

Three terms get mixed up in supplier files, so separate them early.

**Vendor qualification** is the whole process of deciding that a supplier is adequate. The EMA's notice to sponsors on computerised systems in clinical trials uses "qualification" for verification of system functionality and "validation" for establishing and documenting that specified requirements can be consistently fulfilled from design to decommissioning ([EMA notice, rev. 1](https://www.ema.europa.eu/system/files/documents/regulatory-procedural-guideline/notice-sponsors_computerised-systems-clinical-trials_rev1-en.pdf)).

**The vendor audit** is one evidence-gathering tool inside qualification. It looks at how the provider builds, tests, releases, secures and supports the software.

**Validation of your use** is a separate job. ISPE describes a split for SaaS: the provider's system validation shows the functionality meets published requirements, while your user validation shows your configuration is fit for intended use. Ultimate responsibility for fit-for-use remains with the regulated company ([ISPE, Pharmaceutical Engineering, Nov-Dec 2021](https://ispe.org/pharmaceutical-engineering/november-december-2021/software-service-journey-becoming-life-sciences)).

The same ISPE authors point to the practical consequence: with SaaS you depend on the provider's infrastructure controls, internal testing, release cadence and quality management system transparency. That is why assessing the provider's QMS becomes a core part of selection rather than an afterthought.

If you want a working checklist for the preparation side, our [vendor audit preparation guide](https://blog.qualitum.ai/vendor-audit-preparation) walks through it for pharma QA, and our piece on [SaaS vendor qualification](https://blog.qualitum.ai/saas-vendor-qualification) covers what audit proof to ask for.

![What a SaaS vendor audit is, and what it is not](https://media.ai-fast-cdn.com/blog-images/organization-48457/1795960941884_What-a-SaaS-vendor-audit-is-and-what-it-is-not.jpeg)

## Do you have to audit at all? Setting scope by risk

The honest answer is that it depends on the use case. A position paper from DSAG, the German SAP user group, notes that EU GMP Chapters 4 and 7, Annex 11, MHRA GxP guidance, OECD and PIC/S do not prescribe supplier audits. The need for a cloud-provider audit is risk-based and decided by the regulated company ([DSAG position paper, November 2025](https://impulsant.dsag.de/wp-content/uploads/2026/04/DSAG-PositionPaper_SupplierQualification_English.pdf)).

The same paper lists the risk factors to weigh:

- GxP relevance
- Proximity to the final product
- Service type and its impact on patient safety, product quality and data integrity
- Trust and audit history with the supplier
- Market penetration
- Substitutability

### Tier the use case, not the label

Course material from the Council on Pharmacy Standards makes a useful point: SaaS, PaaS and IaaS describe architecture, not regulatory risk. A SaaS tool supporting a non-critical administrative task with independent verification can be low risk, while an infrastructure service can be highly critical ([CAIDRA, section 18.4](https://pharmacystandards.org/caidra-examination/section-18-4-vendor-qualification-for-ai-systems/)). The same material says there is no universal rule that a high-risk SaaS vendor must be audited every one to two years. The strategy should follow documented risk, provider performance, material changes, incidents and how much you rely on vendor evidence.

The German ZLG aide-mémoire adds a sequencing tip for cloud services. First clarify the deployment model (public, community or private cloud) and the service model (IaaS, PaaS or SaaS). Then risk-rate the application and the data for availability, confidentiality and immutability. It also warns that a purely commercial supplier evaluation is not acceptable ([ZLG Aide-Mémoire 07121203](https://www.zlg.de/index.php?eID=dumpFile&f=2601&t=f&token=587fd3625e2d3b9ad2956f334ef67bdd913123eb)).

A workable scoping table for your supplier file:

| Question | Lower assurance effort | Higher assurance effort |
|---|---|---|
| Does the system create or hold GxP records? | No, or records are independently verified | Yes, records support release or patient safety decisions |
| Is the data integrity impact direct? | Indirect | Direct, with electronic signatures or audit trails in scope |
| Is the vendor known to you? | Prior audits and clean history | New supplier, no history |
| Can you replace it quickly? | Yes | No, deeply embedded |
| Does the vendor use subcontractors for hosting? | Documented and transparent | Opaque stack |

The output is a documented rationale: a short statement of why you chose an onsite audit, a remote audit or a document review. That statement is what you show an inspector.

## Audit formats and what FDA's 2026 guidance accepts

ISPE's guidance on SaaS quality agreements says the supplier assessment can be an onsite, remote or postal audit, or a review of documents and certifications such as SOC 2 Type 2, ISO 9001 and ISO 27001. The quality unit directs the type and depth based on risk tied to intended use ([ISPE, March-April 2022](https://ispe.org/pharmaceutical-engineering/march-april-2022/quality-agreements-saas-solutions-intended-gxp-use)).

FDA's final guidance on Computer Software Assurance for Production and Quality Management System Software, issued February 3, 2026, takes the same stance. It recognizes that manufacturers may have limited access to vendor information and describes a risk-based vendor analysis that can combine onsite audits (acknowledged as not always feasible), review of SOC reports and ISO certifications, review of software development and cybersecurity documentation including an SBOM, and review of data integrity controls such as time-stamped audit trails, encryption, and access and e-signature controls ([FDA CSA guidance](https://www.fda.gov/media/188844/download)). The guidance also defines cloud-based solutions as Cloud, IaaS, PaaS and SaaS, which brings them into scope when used as part of production or the quality system.

![Four categories of risk-based supplier audit evidence](https://media.ai-fast-cdn.com/blog-images/organization-48457/1795960918283_Four-categories-of-risk-based-supplier-audit-evidence.jpeg)

The SQA's 2026 technical article reads the final guidance as requiring validation for cloud software that maintains quality records or automates quality processes, but not for general business infrastructure. It notes that validation teams may leverage supplier questionnaires, certificates, SOPs, SOC reports, penetration testing summaries and disaster recovery testing as evidence ([SQA Technical Article 2026-2](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2026/Technical/2026-2_CSA.aspx)).

For US-based teams this means a remote audit plus documents is a defensible format when the rationale is written down. For EU-facing work, note that Annex 11 is in draft revision at the time of writing, and the current text remains the reference until a final version is adopted.

## Evidence to request: a practical list

Whatever the format, the audit should cover the same domains. Drawing on the FDA guidance and the ISPE PaaS concept paper, which sets out a minimum provider audit for a platform service ([ISPE, Leveraging PaaS in a Regulated Environment](https://ispe.org/pharmaceutical-engineering/white-papers/leveraging-paas-regulated-environment)), ask for:

1. **Quality system.** Quality manual, change management, deviation and CAPA procedures, training records for the staff who build and support the product.
2. **Software development lifecycle.** Requirements, testing and release management procedures, plus evidence of the provider's own qualification or validation protocols.
3. **Data integrity controls.** Time-stamped audit trails, access control, electronic signature controls, encryption, and how records are retrieved.
4. **Security and continuity.** SOC 2 Type 2 or ISO 27001 reports, penetration test summaries, disaster recovery test results.
5. **Subcontractors and hosting.** Who hosts, who maintains, and how the provider controls them. ISPE flags lack of visibility over the technology stack and subservice providers as a key SaaS risk.
6. **Change communication.** How and when functional changes are announced. ISPE highlights uncontrolled functional changes as the second major SaaS-specific risk.
7. **Inspector access.** Whether the provider will make its quality system and audit information available to inspectors on request.

The draft EU Annex 11 adds a standard for test evidence: executed test scripts and, where relevant, screen dumps, with test cases traceable to requirements ([draft Annex 11, 2025](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)). If the vendor cannot show traceability from requirement to executed test, that is a finding worth recording.

## Running the audit: from plan to finding

### Before the audit

Notify the vendor, agree the scope and format, and send your question set in advance so the session spends its time on evidence, not introductions. Pull in your intended use statement and your risk assessment, since every question should trace back to them.

### During the audit

Sample, do not just read policies. Ask to see a recent change from request to release, a recent deviation through to closure, and an audit trail entry for a record in your scope. Remote sessions work well for this when the vendor can share screens and records live.

### After the audit

Classify findings by impact on your intended use, agree corrective actions with dates, and record the conclusion. FDA's CSA guidance recommends the assurance record contain the intended use, the result of the risk-based analysis, a description of assurance activities (testing, issues found, a conclusion statement, who performed it and when, and review and approval). It also notes that digital records such as system logs and audit trails can serve as objective evidence, the least-burdensome route ([FDA CSA guidance](https://www.fda.gov/media/188844/download)).

ISPE suggests metrics worth tracking over time, including audit observations and the vendor's responsiveness in addressing them. That responsiveness is often more telling than the first-round finding count.

## Relying on vendor documents without losing accountability

Most teams cannot repeat the vendor's testing, and they should not have to. The rules allow reliance with conditions.

- **EU GMP Annex 11, paragraph 9.9 (draft):** qualification and validation documentation may come from a service provider, vendor or internal IT in whole or in part, but the regulated user is fully accountable. You must review and authorize it, considering whether it covers the implemented version and supports GMP, or whether parts should be repeated ([draft Annex 11](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)).
- **EMA notice for clinical trials:** sponsors may rely on vendor qualification documentation if the vendor's activities have been assessed as adequate, and must give inspectors access to requested documentation whoever produced it. If a vendor does not allow access to system requirement specifications, pre-qualification audits or GCP inspector access, its systems shall not be used in clinical trials ([EMA notice, rev. 1](https://www.ema.europa.eu/system/files/documents/regulatory-procedural-guideline/notice-sponsors_computerised-systems-clinical-trials_rev1-en.pdf)).

For clinical research managers, that last point makes access terms a selection criterion, not a negotiation detail. Put them in the quality agreement. ISPE says that agreement must not delegate GxP accountabilities to the provider and should be the single document holding all agreed quality responsibilities, including subcontracted activities and how provider deliverables are maintained and retrieved.

DSAG argues that standardized supplier documentation and audit reports are rarely factored into the decision on whether to audit onsite, and that this should change. Practically, it means a vendor that gives you structured, current, version-specific evidence lowers your audit burden, and you should say so in your risk rationale.

## Keeping oversight alive after qualification

A qualified supplier is not a finished supplier. SaaS releases arrive on the vendor's schedule, not yours. A fixed re-audit interval is easy to schedule but, as noted above, no universal rule sets one. Tie reassessment to events instead:

- A major or functional release that touches your intended use
- A security incident or a significant deviation at the vendor
- A change in hosting provider or subcontractor
- A change in your own intended use or the data you store
- Declining responsiveness on corrective actions
- Updates to regulations, such as the FDA's 2026 CSA guidance

Keep a living supplier file: the intended use statement, the risk tier, the last audit or document review, open actions, and a log of vendor change notices with your impact assessment for each. When an inspector asks how you know the system is still fit for use after the last release, the log is your answer. The same file is what you hand over during your own inspection, so audit readiness becomes a by-product of oversight rather than a fire drill before an audit.

## Where Qualitum fits

If your vendor audits feed validation work, the bottleneck is usually the paperwork that follows: requirements, test specs, executed protocols, traceability. Our platform is built for that lifecycle. Validate·AI and Operate·AI author and manage validation documents (URS, FS, IQ, OQ, PQ, CSV/CSA, risk assessment) with a live traceability matrix, and every record is ALCOA+ checked at write-time and review-time. Teams see over 70% time savings in authoring, and human signatures remain authoritative.

It also changes the audit you run on us. The platform is deployed privately inside your own infrastructure, with zero data egress, customer-managed encryption and an LLM-agnostic design, so the questions about hosting, subprocessors and data location have short answers. You can see the details on our [security page](https://qualitum.ai/security) and the [platform page](https://qualitum.ai/platform), and the [private cloud for GxP guide](https://blog.qualitum.ai/private-cloud-gxp) explains what regulators expect of that model.

If you want to see it on your own documents, we start with a paid [pilot](https://qualitum.ai).

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

For supplier selection itself, our [AI Supplier Comparison Agent](https://qualitum.ai/agents/supplier-comparison) scores each offer against your URS, so the audit scope starts from your requirements rather than a vendor's brochure.

## Our perspective

> Most vendor audit programs we see described fail in the same place: not in the audit day, but in the weeks of document assembly before and after it. Evidence sits in different systems, versions drift, and the traceability from requirement to test to conclusion is rebuilt by hand. That is the quiet tax of validation.
>
> We built Qualitum around the opposite idea. If every record is checked against ALCOA+ principles when it is written and again when it is reviewed, the audit trail is already there when someone asks for it. A live traceability matrix means a change to a requirement shows its downstream effect immediately, which is precisely the question you need to answer after a vendor release.
>
> We also believe a SaaS vendor should make your risk assessment easy. Private deployment inside your infrastructure, customer-managed encryption and no data leaving your environment mean fewer unknowns about the stack, and human signatures stay authoritative, so accountability sits where the regulations place it: with you.
>
> The real question is not whether to audit your vendors. It is whether the evidence they, and your own validation team, produce can survive a regulator reading it cold.
>
> *Matt*

## FAQ

### Is a SaaS vendor audit mandatory under GxP?

Not as a blanket rule. DSAG's review of EU GMP, MHRA, OECD and PIC/S texts finds they do not prescribe supplier audits, so the decision is risk-based and yours. What is mandatory is that you can show, in writing, why the level of assurance you chose fits the intended use.

### Can a remote audit or SOC 2 report replace an onsite visit?

Often, when your risk assessment supports it. FDA's February 2026 CSA guidance acknowledges that onsite audits are not always feasible and describes combining remote activities with review of SOC reports, ISO certifications and development documentation. Record the rationale and any gaps you closed another way.

### How often should we re-audit a SaaS vendor?

There is no universal interval. Base it on documented risk, vendor performance, material changes, incidents and how much you rely on vendor evidence. Many teams pair a periodic review with event triggers such as a major release or a change of hosting provider.

### Who is accountable if the vendor's validation is wrong?

You are. Annex 11 states that the regulated user is fully accountable even when the vendor supplies qualification and validation documents, and ISPE says a quality agreement must not delegate GxP accountabilities to the provider. Review and authorize the vendor's documentation against the version you actually run.

## Sources

- [EMA, Notice to sponsors on validation and qualification of computerised systems in clinical trials (rev. 1)](https://www.ema.europa.eu/system/files/documents/regulatory-procedural-guideline/notice-sponsors_computerised-systems-clinical-trials_rev1-en.pdf)
- [ISPE, Software as a Service: The Journey to Becoming a Life Sciences Company (Nov-Dec 2021)](https://ispe.org/pharmaceutical-engineering/november-december-2021/software-service-journey-becoming-life-sciences)
- [ISPE, Quality Agreements for SaaS Solutions Intended for GxP Use (Mar-Apr 2022)](https://ispe.org/pharmaceutical-engineering/march-april-2022/quality-agreements-saas-solutions-intended-gxp-use)
- [DSAG, Position Paper on Supplier Qualification (November 2025)](https://impulsant.dsag.de/wp-content/uploads/2026/04/DSAG-PositionPaper_SupplierQualification_English.pdf)
- [Council on Pharmacy Standards, Vendor Qualification for AI Systems](https://pharmacystandards.org/caidra-examination/section-18-4-vendor-qualification-for-ai-systems/)
- [ZLG, Aide-Mémoire 07121203](https://www.zlg.de/index.php?eID=dumpFile&f=2601&t=f&token=587fd3625e2d3b9ad2956f334ef67bdd913123eb)
- [FDA, Computer Software Assurance for Production and Quality Management System Software](https://www.fda.gov/media/188844/download)
- [SQA, Technical Article 2026-2: CSA](https://sqa.org/sqa/sqa/News___Announcements/QualityMatters/2026/Technical/2026-2_CSA.aspx)
- [European Commission, Annex 11: Computerised Systems (2025 draft)](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [ISPE, Leveraging PaaS in a Regulated Environment](https://ispe.org/pharmaceutical-engineering/white-papers/leveraging-paas-regulated-environment)

## Recommended

- [Vendor Audit Preparation: A Practical Guide for Pharma QA](https://blog.qualitum.ai/vendor-audit-preparation)
- [SaaS Vendor Qualification for Life Sciences: Ask for Audit Proof](https://blog.qualitum.ai/saas-vendor-qualification)
- [Risk-Based Validation: A Practical Guide for QA Leads](https://blog.qualitum.ai/risk-based-validation)
- [GAMP 5's Risk-Based Approach to Computerized System Validation](https://blog.qualitum.ai/gamp-5-risk-based)

## FAQ
### Is a SaaS vendor audit mandatory under GxP?
Not as a blanket rule. DSAG's review of EU GMP, MHRA, OECD and PIC/S texts finds they do not prescribe supplier audits, so the decision is risk-based and yours. What is mandatory is that you can show, in writing, why the level of assurance you chose fits the intended use.

### Can a remote audit or SOC 2 report replace an onsite visit?
Often, when your risk assessment supports it. FDA's February 2026 CSA guidance acknowledges that onsite audits are not always feasible and describes combining remote activities with review of SOC reports, ISO certifications and development documentation. Record the rationale and any gaps you closed another way.

### How often should we re-audit a SaaS vendor?
There is no universal interval. Base it on documented risk, vendor performance, material changes, incidents and how much you rely on vendor evidence. Many teams pair a periodic review with event triggers such as a major release or a change of hosting provider.

### Who is accountable if the vendor's validation is wrong?
You are. Annex 11 states that the regulated user is fully accountable even when the vendor supplies qualification and validation documents, and ISPE says a quality agreement must not delegate GxP accountabilities to the provider. Review and authorize the vendor's documentation against the version you actually run.
