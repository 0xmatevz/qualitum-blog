---
title: GxP ML Validation: Building Evidence That Holds Up at Inspection
date: 2027-01-01
description: GxP ML validation step by step: intended use, risk, data and model testing, drift monitoring, change control and the evidence an inspector will ask for.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1798642916855_Automated-equipment-inspecting-pharmaceutical-vials.jpeg
coverAlt: Automated equipment inspecting pharmaceutical vials
---

Validating a machine-learning (ML) system under GxP means proving that a specific model, fed by specific data, is fit for one defined use, and then keeping it that way while the data, equipment and software around it change. You need a written intended use, a risk assessment, independent test data, acceptance criteria set in advance, and monitoring with change control after release. Your computerized system validation (CSV) vocabulary still works. The workload is what grows, because one model change can touch a dozen linked records, and that's why the documentation should be drafted and traced by a system such as [Qualitum's agentic CSV and CQV platform](https://qualitum.ai/industries/life-sciences) while your experts make the calls and sign.

## TL;DR

- An ML system needs validation when it's used in a GxP process or quality system, and the depth follows the risk of the decision it influences.
- Write the intended use first, including the full range of inputs the model will see and the inputs it must not handle.
- Test on data the development team never touched, against criteria at least as strict as the performance of the process the model replaces.
- Release starts the second half of the job: performance limits, input drift checks, change control and a way to suspend the model.
- Audit readiness depends on one unbroken chain from requirement to risk, test, result, deviation and signature.

## Table of Contents

- [When an ML system needs GxP validation](#when-an-ml-system-needs-gxp-validation)
- [Define the intended use before anyone tests](#define-the-intended-use-before-anyone-tests)
- [Scale the rigor to the decision](#scale-the-rigor-to-the-decision)
- [Test the data, the model and the output](#test-the-data-the-model-and-the-output)
- [Keep the model in its validated state](#keep-the-model-in-its-validated-state)
- [The evidence an inspector will follow](#the-evidence-an-inspector-will-follow)
- [Our view: ML validation is a traceability problem first](#our-view-ml-validation-is-a-traceability-problem-first)
- [Start with one system you need to defend](#start-with-one-system-you-need-to-defend)
- [FAQ](#faq)
- [Sources](#sources)

## When an ML system needs GxP validation

Start with what the output does. A model that rejects vials, predicts a critical process parameter, classifies deviations or flags safety cases is shaping a regulated decision or record, so it belongs in your validation inventory. A model that forecasts canteen demand doesn't. The awkward cases sit between the two, such as a tool that only "suggests" a deviation category. If people accept the suggestion nearly every time, treat it as part of the decision.

For software used in device production or in the quality management system, the FDA's [Computer Software Assurance guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/computer-software-assurance-production-and-quality-management-system-software) (final, February 2026 version) asks for validation for the intended use, with assurance effort in proportion to process and device risk, and it covers AI and ML tools. A feature is high process risk when its failure may foreseeably compromise safety, for example when it maintains critical process parameters or judges product acceptability with limited human review. It's a device guidance, but the logic is a sound one for a pharma team to borrow. Our article on [computer system validation under FDA CSA](https://blog.qualitum.ai/ai-for-csv) goes further into that approach.

On the medicines side, EMA's [reflection paper on AI](https://www.ema.europa.eu/en/documents/scientific-guideline/reflection-paper-use-artificial-intelligence-ai-medicinal-product-lifecycle_en.pdf) (September 2024) puts responsibility on sponsors, marketing authorization holders and manufacturers to make sure algorithms, models, datasets and data pipelines are fit for purpose and meet GxP standards, which can be stricter than ordinary data science practice. These are the texts to have on your desk:

| Text | Status | What it gives you |
|---|---|---|
| [EU draft GMP Annex 22](https://health.ec.europa.eu/document/download/5f38a92d-bb8e-4264-8898-ea076e926db6_en) | Draft, consulted from July 2025 | Specific expectations for AI models in critical GMP applications |
| [FDA and EMA principles of good AI practice](https://www.fda.gov/media/189581/download) | January 2026 | Ten principles for drug development, including clear context of use, proportionate validation and lifecycle monitoring |
| [GAMP 5, Second Edition](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571) | Industry guidance, July 2022 | Appendix D11 on AI/ML, with concept, project and operation phases |
| [Good Machine Learning Practice principles](https://link.springer.com/article/10.1007/s43681-026-01218-9) | FDA, Health Canada and MHRA, for medical devices | Independent test sets, representative data, human and AI team performance, monitoring |

Annex 22 deserves a close read if you're in manufacturing. As drafted, it covers static models with deterministic output (the model is frozen, and the same input gives the same answer) in applications with direct impact on patient safety, product quality or data integrity. It keeps self-learning models, probabilistic-output models, generative AI and large language models out of those critical applications. Check the adopted text before you write its wording into an SOP.

## Define the intended use before anyone tests

Most weak ML validation packages fail on the first page. "The system uses AI to support visual inspection" can't be tested. A usable statement reads more like this: the model classifies images of filled, clear-glass vials of a named format, captured at a named inspection station, as accept, reject or undecided for listed defect classes; rejects and undecided units go to a trained inspector.

That sentence already tells you what to sample, what's out of scope and where the human sits. The draft Annex 22 goes further and asks for a [characterization of the input sample space](https://health.ec.europa.eu/document/download/5f38a92d-bb8e-4264-8898-ea076e926db6_en), meaning a description of all the kinds of data the model can expect, including rare variants and known limitations, approved by a process subject matter expert before acceptance testing. In the vial case that's fill levels, glass suppliers, bubbles that look like particles, scratches, lighting variation and each defect type with its hardest-to-see examples. Get the inspectors in the room for this. They know which defects are miserable to catch, and the data scientist usually doesn't.

Then split the intended use into testable user requirements: detection performance per defect class, behavior on low-confidence images, handling of an unreadable or out-of-scope image, access rights, audit trail content, and what happens when the model is unavailable. Qualitum's agents author the URS and the downstream protocols, so your process expert spends the session correcting and approving requirements instead of typing them.

## Scale the rigor to the decision

Two questions set most of the depth: how bad is a wrong output, and how much stands between that output and the patient? EMA ties risk to [context of use and the degree of influence](https://www.ema.europa.eu/en/documents/scientific-guideline/reflection-paper-use-artificial-intelligence-ai-medicinal-product-lifecycle_en.pdf) the AI has, and notes that it can shift over the lifecycle. ISPE's [ML risk and control framework](https://ispe.org/pharmaceutical-engineering/january-february-2024/machine-learning-risk-and-control-framework) makes this workable by pairing six levels of autonomy, from parallel use up to fully autonomous operation, with impact groups running from indirect to direct patient-safety impact, inside an ICH Q9(R1) quality risk management process.

Take the same vial model in three positions. Running in parallel with manual inspection, with no effect on disposition, it needs a controlled study and honest records. Sorting units that an inspector then reviews, it needs full performance testing plus evidence that the review catches errors. Releasing accepted units with nobody looking, it needs the deepest testing, tight operating limits and a rehearsed fallback.

![Three vial model operating modes and controls](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798642982209_Three-vial-model-operating-modes-and-controls.jpeg)

Be strict about the middle position. A human in the loop [loses its value when review becomes a rubber stamp](https://www.jpma.or.jp/information/evaluation/results/allotment/nmeom8000000f0cn-att/EI_202604_fda_aicsve.pdf) or the reviewer doesn't have enough information. An inspector who sees 2,000 "accept" suggestions a shift and has overridden none isn't a control you can lean on. Define what the reviewer sees, when they must disagree, and how you'll check that they still do.

Write the risk rationale in failure terms your process people recognize: a missed crack, a particle classed as a bubble, a good batch trended as drifting. Each failure then points to a control and a test. A score of "medium" with no failure behind it gives you nothing to defend.

## Test the data, the model and the output

Data comes first because an inspector can't trust a result whose test set has an unknown history. Record where each record or image came from, how it was labeled and by whom, and every cleaning, transformation, exclusion and augmentation step. EMA expects that processing to be [documented in a fully traceable manner](https://www.ema.europa.eu/en/documents/scientific-guideline/reflection-paper-use-artificial-intelligence-ai-medicinal-product-lifecycle_en.pdf), and for high-risk or high regulatory impact settings it expects prospective testing on newly acquired data that represents future use.

Keep the test data independent of training and validation data. (In ML, "validation data" is the set developers use to tune the model, which has tripped up more than one review meeting.) Under the draft Annex 22 the test set also needs access control and audit trails. A folder that the developers can browse while they tune the model fails that, however good the results look.

Acceptance criteria are fixed before the run, and the draft requires them to be [at least as high as the performance of the process being replaced](https://health.ec.europa.eu/document/download/5f38a92d-bb8e-4264-8898-ea076e926db6_en). So you need to know how good the current process is. Say, as an illustration, your qualification studies show manual inspection detecting 92% of a particle defect class. The model's criterion for that class can't be 90% because the overall accuracy looks excellent. Set criteria per defect class, since a high average can hide one class the model barely sees, and that class may be the one that matters.

Sample size bites here too. With 50 defective units in a class, a single miss moves the detection rate by two points. Even with zero misses in 50 independent units, the 95% statistical upper bound on the miss rate is still about 6%. Agree the required confidence with a statistician and build the test set to deliver it.

Challenge the edges deliberately: borderline defects, a dim lamp, a vial slightly out of position, an image from a format the model was never meant to see. The draft annex also expects confidence scores to be logged, with thresholds so that doubtful cases come out as "undecided" instead of a forced answer. And it asks for feature attribution, using methods such as SHAP or LIME that show which parts of the input drove a result, to be reviewed when test results are approved. [Explainable AI](https://blog.menter.digital/blog/erklarbare-ki-kmu) earns its place when a reviewer can see why a vial was rejected and judge whether that reason makes physical sense. A model that flags cracks by looking at a reflection on the conveyor can pass a test set and fail on the line.

Where outputs can't be checked one by one forever, the CSA way of thinking helps: an [analysis of AI governance in the US and EU](https://link.springer.com/article/10.1007/s43681-026-01218-9) describes focusing assurance on the risk profile, confirming that input data meets quality requirements and verifying that outputs stay within acceptable ranges for the intended use. For more on building the protocol set, see our [practical guide to AI system validation in GxP](https://blog.qualitum.ai/ai-system-validation-gxp).

![Test the data, the model and the output](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798643016301_Test-the-data-the-model-and-the-output.jpeg)

## Keep the model in its validated state

A model can degrade with no one touching its code. A new glass supplier, a replaced camera or a seasonal raw material shift changes what it receives. Before go-live, set the performance metrics you'll track, their limits, the review frequency, the owner and the action for each breach. EMA expects [drift and degradation monitoring with defined thresholds](https://www.ema.europa.eu/en/documents/scientific-guideline/reflection-paper-use-artificial-intelligence-ai-medicinal-product-lifecycle_en.pdf), plus a risk plan that says how suspension or decommissioning is triggered.

When [monitoring AI in production](https://botiqueai.com/news/monitoring-ia-production), watch the incoming data as closely as the outputs, because a change in inputs can be visible long before you have confirmed results to measure accuracy against.

Put the tested model under change and configuration control before deployment, as the draft Annex 22 expects, and decide the retest scope for foreseeable changes now:

| Change or signal | What to assess | Likely response |
|---|---|---|
| Retrained model or new weights | Whether the earlier test evidence still applies | Rerun acceptance testing on independent data |
| Confidence threshold adjusted | Shift between missed defects, false rejects and undecided | Retest affected classes and update the risk assessment |
| New camera, lighting or vial format | Whether inputs are still inside the described sample space | Extend the intended use and test the new conditions |
| Drift limit breached | Product impact and root cause | Deviation, temporary fallback, CAPA if warranted |
| Supplier platform or library update | What changed in the processing path | Impact assessment and targeted regression testing |

Suppliers need the same discipline. GAMP 5 encourages you to [use supplier knowledge and documentation](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571), so write into the quality agreement that you get advance notice of model and platform changes, version identification, access to relevant test evidence and a say in when an update reaches your validated environment. If the model or its tooling runs in the cloud, settle where data goes and who holds the keys; our piece on [what a validated private cloud takes](https://blog.qualitum.ai/validated-private-cloud) covers those points.

## The evidence an inspector will follow

Inspectors pull a thread. They pick a requirement and ask for its risk, its test, the raw result, the deviation raised when it failed, and the approval. Every break in that thread costs you an afternoon and some credibility.

The revised EU GMP Chapter 4, consulted in July 2025, calls for [documented data governance across the whole data lifecycle](https://picscheme.org/docview/9713), with controls matched to data criticality and risk, and it keeps accountability for records produced with AI on the regulated user. Industry is pointing the same way on method: EFPIA's [position paper on AI in GMP manufacturing](https://www.efpia.eu/media/vqmfjjmv/position-paper-application-of-ai-in-a-gmp-manufacturing-environment-sept2024.pdf) holds that existing GMP and Annex 11 validation frameworks suit AI, with inspection readiness shown through ALCOA-compliant data (attributable, legible, contemporaneous, original, accurate, with ALCOA+ adding complete, consistent, enduring and available), lifecycle risk management and periodic retesting. I'd take that advice: don't build a parallel "AI quality system" that your QA team has to learn from scratch.

For one ML system, the thread runs through the intended use and sample space description, URS, risk assessment, data management and labeling records, the test plan with pre-approved criteria, the frozen model version, test results and attribution review, deviations and CAPAs, the validation report, access rights, audit trails and the monitoring plan. Access is the item teams forget, especially who can change a threshold, and [role-based access testing](https://blog.qualitum.ai/role-based-access-testing) is how you show it's locked down.

Keeping that chain current by hand is where the weeks go. Qualitum is built for this part: agents author the lifecycle documents, the traceability matrix stays live, deviations and CAPAs are handled in the same platform, and every record is checked against ALCOA+ when written and again at review. It integrates with major quality management systems, and human signatures remain authoritative.

## Our view: ML validation is a traceability problem first

> We think most teams already have the judgment to validate an ML system. Your process experts know which failures matter, and your QA people know what a defensible record looks like. What wears them down is rewriting and reconciling the paperwork every time a threshold, a requirement or a model version moves. It's a quiet tax on every change, and it turns into a fire drill before an audit.
>
> That's why we built a multi-agent platform that authors validation documents from URS to PQ, keeps traceability live and checks each record against ALCOA+ at write time and review time. Our figure for authoring time saved is over 70%. Your people still decide and sign.
>
> We also deploy privately within your infrastructure, with zero data egress and customer-managed encryption, and the platform is LLM-agnostic. Validation records describe how your product is made and controlled. We believe they should stay with you.
>
> *Matt*

## Start with one system you need to defend

Pick an ML use case with a real deadline and a defined decision, and run it through Qualitum's [paid pilot](https://qualitum.ai). You'll see the URS, risk assessment, protocols and traceability for your own process, reviewed by your own approvers, before an enterprise rollout.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

If InfoSec will want answers first, the [technology overview](https://qualitum.ai/technology) is written with QA and InfoSec sign-off in mind.

## FAQ

### Does every ML model in a GxP company need validation?

No. Validation follows use, so a model that affects a GxP process, decision or record needs it, and one with no such effect doesn't. Record the reasoning for both answers in your system inventory, because an inspector may ask why a tool was left out.

### Can a self-learning or generative AI model run a critical GMP step in the EU?

The draft Annex 22 excludes dynamic self-learning, probabilistic-output, generative AI and large language models from critical GMP applications. For a model with direct impact on patient safety, product quality or data integrity, plan on a static model with deterministic output. Check the adopted version of the annex when you set your design.

### Do we need a new validation framework for AI?

Usually you need to extend the one you have. Keep your CSV lifecycle and add intended-use characterization, data and labeling controls, independent test data, statistical acceptance criteria and drift monitoring.

### How often should an ML model be revalidated?

Set a periodic review interval based on risk, and retest sooner when a defined trigger occurs. Retraining, threshold changes, new inputs or equipment and breached performance limits are the usual triggers. A calendar date alone will miss the camera that was swapped in March.

## Sources

- [FDA: Computer Software Assurance for Production and Quality Management System Software](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/computer-software-assurance-production-and-quality-management-system-software)
- [EMA: Reflection paper on the use of AI in the medicinal product lifecycle](https://www.ema.europa.eu/en/documents/scientific-guideline/reflection-paper-use-artificial-intelligence-ai-medicinal-product-lifecycle_en.pdf)
- [European Commission: Draft EU GMP Annex 22 on artificial intelligence](https://health.ec.europa.eu/document/download/5f38a92d-bb8e-4264-8898-ea076e926db6_en)
- [FDA and EMA: Guiding Principles of Good AI Practice in Drug Development](https://www.fda.gov/media/189581/download)
- [PIC/S: Revised GMP Chapter 4 consultation document](https://picscheme.org/docview/9713)
- [AI and Ethics: Validation, ethics, and lifecycle governance of AI](https://link.springer.com/article/10.1007/s43681-026-01218-9)
- [ISPE: GAMP 5, Second Edition](https://guidance-docs.ispe.org/doi/book/10.1002/9781946964571)
- [ISPE: Machine Learning Risk and Control Framework](https://ispe.org/pharmaceutical-engineering/january-february-2024/machine-learning-risk-and-control-framework)
- [JPMA: Overview of the FDA framework for AI credibility](https://www.jpma.or.jp/information/evaluation/results/allotment/nmeom8000000f0cn-att/EI_202604_fda_aicsve.pdf)
- [EFPIA: Application of AI in a GMP manufacturing environment](https://www.efpia.eu/media/vqmfjjmv/position-paper-application-of-ai-in-a-gmp-manufacturing-environment-sept2024.pdf)

## Recommended

- [Defensible Validation Evidence: What Inspectors Expect in GxP](https://blog.qualitum.ai/defensible-validation-evidence)
- [Audit-Ready Evidence Generation in GxP Validation](https://blog.qualitum.ai/audit-ready-evidence-generation)
- [GxP Revalidation Requirements: Triggers, Scope and Evidence](https://blog.qualitum.ai/gxp-revalidation-requirements)
- [Multi-Agent Validation in GxP: How It Works and What to Ask](https://blog.qualitum.ai/multi-agent-validation)

## FAQ
### Does every ML model in a GxP company need validation?
No. Validation follows use, so a model that affects a GxP process, decision or record needs it, and one with no such effect doesn't. Record the reasoning for both answers in your system inventory, because an inspector may ask why a tool was left out.

### Can a self-learning or generative AI model run a critical GMP step in the EU?
The draft Annex 22 excludes dynamic self-learning, probabilistic-output, generative AI and large language models from critical GMP applications. For a model with direct impact on patient safety, product quality or data integrity, plan on a static model with deterministic output. Check the adopted version of the annex when you set your design.

### Do we need a new validation framework for AI?
Usually you need to extend the one you have. Keep your CSV lifecycle and add intended-use characterization, data and labeling controls, independent test data, statistical acceptance criteria and drift monitoring.

### How often should an ML model be revalidated?
Set a periodic review interval based on risk, and retest sooner when a defined trigger occurs. Retraining, threshold changes, new inputs or equipment and breached performance limits are the usual triggers. A calendar date alone will miss the camera that was swapped in March.
