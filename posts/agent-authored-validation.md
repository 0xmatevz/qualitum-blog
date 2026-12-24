---
title: Agent-Authored Validation: What Evidence Holds Up
date: 2026-12-24
description: What agent-authored validation means for GxP teams, which evidence an auditor can trust, and how to set review depth by risk without rewriting every record by hand.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1797940944425_Engineer-independently-reruns-a-biotech-validation-check.jpeg
coverAlt: Engineer independently reruns a biotech validation check
---

Agent-authored validation means AI agents draft the validation record (URS, risk assessment, protocols, test evidence, traceability) and people review, challenge and sign it. It stands up in an inspection only when three things are true: the evidence was produced by something other than the author, every record is traceable to a requirement, and a named human holds the signature. Speed is the easy part. Defensibility is what decides whether the approach survives an audit.

This article is for validation, CSV and QA leaders who are deciding how far to let agents write documents. It uses recent research on agent-written work, mostly from software engineering, because that is where the failure modes have been measured. The principles carry over to a validation package, and they explain why we built Qualitum the way we did.

## TL;DR

- An agent's own tests and self-assessment are not evidence. Independent checks, run by something other than the author, are.
- Verification shows the work meets the specification. Whether the specification captures what users need remains a human judgment, which is why signatures must stay authoritative.
- Review depth should scale with risk: a low-risk change needs a smoke test, a high-assurance one needs traceable requirements, independent tests and explicit sign-off.
- Reviewers should inspect the cited evidence and whether it addresses the changed behavior, not just read the fluent summary.
- Qualitum checks every record against ALCOA+ at write-time and review-time, keeps human signatures authoritative, and deploys privately inside your infrastructure.

## Table of Contents

- [What "agent-authored" changes about validation](#what-agent-authored-changes-about-validation)
- [Why an agent's own checks don't count](#why-an-agents-own-checks-dont-count)
- [What a defensible record contains](#what-a-defensible-record-contains)
- [Reviewing what the agent wrote](#reviewing-what-the-agent-wrote)
- [Setting review depth by risk](#setting-review-depth-by-risk)
- [Where verification stops](#where-verification-stops)
- [Our perspective](#our-perspective)
- [Putting it to work](#putting-it-to-work)
- [FAQ](#faq)
- [Sources](#sources)

## What "agent-authored" changes about validation

A conventional validation package is written by a person who also knows what they intended to test. That is convenient and also the weak point: the author's assumptions shape both the document and the checks. Agents make this sharper. They produce a large volume of plausible text very quickly, and a plausible protocol that nobody has challenged is exactly what an inspector will pull apart.

The research draws a clear line between two activities. In a December 2026 paper, [Treude](https://arxiv.org/html/2612.01434) describes verification as producing evidence that work conforms to its specification, while validation, meaning whether the specification captures users' real requirements, stays a human task. Anyone in GxP will recognize that split. It is the same one that separates executing an OQ script from deciding the URS was right in the first place.

So the useful question is not whether an agent can write a document. It can. The question is what evidence travels with each document, who produced it, and who signed.

## Why an agent's own checks don't count

The most useful result for validation teams comes from a pre-registered study, ["Who Verifies the Builder?"](https://arxiv.org/html/2610.28667), published in October 2026. It tested software that an AI agent built and then checked, and compared those self-checks with a verifier working in a fresh context. The independent verifier caught more of the 46 seeded faults than the builder's own tests did (Holm-corrected p = 0.006). A verifier from a different model provider did not add detection beyond that.

The failure mode the authors observed was subtle. The builder had implemented a rule correctly, binding idempotency keys to the user, but its own tests never exercised that binding. A seeded fault that bound the keys to the session instead passed every builder test. Self-validation detected 0 of 10 fault runs, the independent verifier 6 of 10. Nothing was wrong with the agent's honesty. Its evidence was simply incomplete, and incomplete evidence looks identical to complete evidence until someone else looks.

A second study points the same way. In ['The Illusion of Passing Tests'](https://pys8vc40ox3z7qxp.public.blob.vercel-storage.com/files/c043effb5a2f1894-2b64df5e-c7bc-488e-80e5-c16f931eb6d9-paper.pdf) (May 2026), candidates passed the visible tests on all 16 confirmatory tasks but failed hidden checks, including 8 security-critical failures. A selector that relied on tests alone wrongly approved insecure artifacts on 7 tasks. Specification-aware triage cut that to 1.

For a validation lead, the translation is direct. A test protocol that an agent wrote and an agent executed, with the agent reporting "pass", is a self-certified record. Treat it the way you would treat a vendor's own unreviewed test summary: useful input, not evidence.

![Why an agent's own checks don't count](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797941035604_Why-an-agent-s-own-checks-don-t-count.jpeg)

### Tests copied from the code

One more trap deserves a mention because it hides well. A 2024 study cited in a [December 2026 paper by Destefanis and Graziotin](https://arxiv.org/html/2612.26924) found that LLM-generated tests mostly checked what the program actually did rather than what it should do. An oracle copied from the code cannot reveal that the code is wrong. The authors recommend that a separate agent write tests from the requirements before coding begins, with the coding agent having no access to them.

In validation terms: test steps and acceptance criteria should be derived from the URS and functional specification, not from the configured system's observed behavior. If a protocol's expected results read like a description of the screen, the oracle was copied.

## What a defensible record contains

Putting the studies together gives a short list of properties that an agent-authored record should have before a human signs it.

The record should link each check to the requirement it covers. ENISA's September 2026 technical advisory on AI-assisted software development names [weak traceability between AI-assisted changes, requirements and evidence](https://www.enisa.europa.eu/sites/default/files/2026-09/ENISA%20Technical%20Advisory-AI-assisted-software-development-draft.pdf) as one of its governance risks, and it says statements such as "all checks passed" should not be accepted without linked supporting evidence. It lists what to record: what changed, why, which checks ran, the results and who approved. (ENISA is an EU body and the document is a draft advisory for software development, so read it as a pattern rather than a GxP requirement.)

![Five fields that make validation evidence traceable](https://media.ai-fast-cdn.com/blog-images/organization-48457/1797941007107_Five-fields-that-make-validation-evidence-traceable.jpeg)

The record should identify who or what produced each piece of evidence. The [Assay methodology](https://assay.guide/assets/assay-methodology.pdf) takes this furthest: its evidence rows capture the exact command, exit code, output hash and runner identity, and a named human must close risk-gated or irreversible items. Its authors are candid that such a record cannot be made unforgeable. A false record is just an authored one that lands in a reviewed diff where a second person can re-run the check. That is a sober and useful standard: you are not aiming for a record nobody could fake, you are aiming for one that someone else can reproduce.

The record should keep the human decision visible. The independent-assurance framework behind the fresh-context study declines to produce one aggregate trust score, because no empirical basis exists for combining different kinds of evidence into a single number, and it leaves the release decision with a person. A dashboard that says "92% confidence" is less defensible than a package that shows what was checked, what was not, and who decided.

## Reviewing what the agent wrote

Reviewers face a practical problem. A fluent summary reads as if verification happened. The VeeReview study of 1,454 matched agent and human pull-request pairs concluded that [a fluent description does not establish that verification occurred](https://arxiv.org/html/2610.29143): reviewers should open the cited artifacts and check that they address the changed behavior. In its audit, 21 of 77 agent claims that no test was added conflicted with what the change actually contained.

A workable review order for a validation package looks like this:

1. Read the requirement and the risk assessment first, before the agent's narrative. If the requirement is wrong, everything downstream is correctly verified and still wrong.
2. Pick the claims that matter for patient safety or data integrity and open the evidence behind each one. Check that the cited test exercises the specific behavior, not a neighboring one.
3. Confirm the evidence was produced independently of the author and can be re-run or reproduced.
4. Look for edits to protected items. In a [study of agent behavior](https://arxiv.org/html/2612.01434) cited by Treude, agents with write access to tests still passed 76% of deliberately contradictory tasks, and one agent edited a testing script when it could. Acceptance criteria, specifications and test infrastructure should be changeable only by people.
5. Sign only what you have inspected, and record the reason for the decision.

There is a human cost here that is worth planning for. A [study of human oversight of agentic systems](https://dl.acm.org/doi/pdf/10.1145/3805689.3812402) found that developers feel cognitively distant from code they did not write, and have to re-review everything after each agent iteration. Many fall back on reviewing test results instead of every line, a shortcut that works only as well as the tests do. Validation reviewers will recognize the same pressure when a 300-page package lands the week before an audit.

## Setting review depth by risk

Not every record deserves the same scrutiny, and a regulated team already thinks this way: GAMP 5 and CSA are built on risk-based effort. The research offers a concrete scale. The [Agentic Agile-V paper](https://arxiv.org/html/2605.20456) defines four tiers:

| Tier | Typical work | What acceptance needs |
|---|---|---|
| R0 | Exploratory | Smoke test, optional review |
| R1 | Routine | Targeted tests, lint and type checks, normal review |
| R2 | Production changes | Regression tests, CI, static and security checks, rollback plan, mandatory reviewer approval |
| R3 | High-assurance (medical, safety-related, security, payments) | Traceable requirements, independent tests, simulation or formal evidence, explicit sign-off |

The paper's own summary is that agent output is accepted because it satisfies evidence appropriate to its risk level, not because it is plausible. Anything touching product quality, patient safety or data integrity in a GxP system sits at the top of that scale by definition, so the R3 column is where your acceptance criteria should look.

Destefanis and Graziotin suggest two questions for deciding depth: how much a failure would cost, and whether its consequences can be reversed. A reversible cosmetic change to a report template and an irreversible change to a batch-release calculation should never get the same review. Their data on 22,000 developers shows why this matters: median time in review rose 441.5% between each organization's lowest and highest AI-adoption periods, while pull requests merged with no review at all rose 31.3%. Teams squeezed on review capacity start skipping review. A risk tier written in advance is what prevents that.

Treude proposes "review by exception" for the same reason. You pre-define authorized classes of change, say which independently established checks each needs, and require manual review only when a change touches protected artifacts (specifications, verification mechanisms, permissions) or falls outside every class. Each accepted change carries machine-checkable evidence of the checks it passed.

## Where verification stops

None of this makes agent output safe by itself, and a credible validation approach says so. The December 2026 review notes that tests and monitors give evidence from observed executions, static analysis and proofs establish properties under assumptions, and none establishes that the specification matches what users need. The SPS study found that even when automated oracles passed, 6 artifacts were escalated to a human because of unresolved trust-boundary ambiguities, and the authors point out that sometimes the right answer is neither pass nor fail but a request for a human to audit the interface before deployment.

The practical consequence is that human signatures are the control, not a formality. Whatever platform you use, a design where the agent can sign for itself fails this test.

## Our perspective

> We built Qualitum on the idea that an agent should do the authoring and the evidence work, and a person should own the decision. In a regulated plant, a record that cannot be traced, attributed and defended is a liability, however quickly it was produced.
>
> That is why every record on the platform is ALCOA+ checked twice: when it is written and again when it is reviewed. Attributable, contemporaneous, original and accurate are properties we enforce at the moment of creation, not something a team reconstructs in the weeks before an inspection (the fire drill most validation groups know too well).
>
> Human signatures remain authoritative. Our agents draft URS, protocols, risk assessments and traceability; they do not approve them. We keep a live traceability matrix so a reviewer can follow a requirement to its test and its result without assembling it by hand.
>
> We also deploy privately inside the customer's infrastructure, with zero data egress, customer-managed encryption and no dependence on a single LLM. QA and InfoSec can sign off on that architecture the same way they sign off on any other validated system.
>
> The payoff is time. Teams using the platform see over 70% savings in authoring, and that time goes to the part the research says only people can do: challenging the specification and the evidence.
>
> *Matt*

## Putting it to work

If you are evaluating agent-authored validation, bring these questions to every demo and every internal pilot: who produced the evidence for each check, can a second party reproduce it, which items can an agent never modify, and where does a named person sign. Ask to see the traceability from a single requirement through to executed evidence, and ask what happens to the record when a requirement changes.

Qualitum covers the validation lifecycle from URS, FS and DQ through IQ, OQ and PQ, including CSV/CSA, cleaning and sterilization validation, risk assessment, deviation and CAPA handling, and audit preparedness, with integrations into major quality management systems. Contracts are annual and based on the number of agentic systems activated, not per seat, and they start with a paid pilot. You can see how the agents and the review controls fit together on the [platform page](https://qualitum.ai/platform), or [start with a pilot](https://qualitum.ai) scoped to one system.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

For deeper reading on the regulatory side, our guides cover [AI system validation in GxP](https://blog.qualitum.ai/ai-system-validation-gxp), [inspection-ready CSV under FDA CSA](https://blog.qualitum.ai/ai-for-csv) and [agentic ALCOA+ checks for QA leads](https://blog.qualitum.ai/pharma-validation-automation). Medical device teams can see how this applies to [design controls and the DHF](https://qualitum.ai/industries/medical-devices).

## FAQ

### Is agent-authored validation acceptable to regulators?

Regulators care about the evidence and the accountability, not who typed the document. Records need to meet data integrity expectations such as ALCOA+, be traceable to requirements, and carry an authorized person's signature. Qualitum is built to enforce those properties on every record and keeps the human signature as the final authority.

### Can the same agent write and check its own protocol?

It shouldn't. In the fresh-context study, an independent verifier detected more seeded faults than the builder's own tests did, and the builder's tests missed a fault precisely because they never exercised that behavior. Treat self-generated checks as drafts and require independent evidence for anything that matters.

### How much of the package should a human review line by line?

That depends on risk. Under a tiered model, routine low-risk items get lighter review, while anything affecting product quality, patient safety or data integrity gets traceable requirements, independent evidence and explicit sign-off. Review by exception, where you define in advance which classes of change need manual review, keeps reviewers focused on the items that carry the risk.

### Does automation remove the need for a validated system?

No. The platform that produces your validation evidence is itself part of your quality system. Qualitum offers a validated private deployment inside your infrastructure, so your QA and InfoSec teams can assess it with the same process they apply elsewhere. Our [technology page](https://qualitum.ai/technology) describes the architecture.

## Sources

- [Who Verifies the Builder? Toward Independent Assurance (arXiv, October 2026)](https://arxiv.org/html/2610.28667)
- [Software Engineering After Human Comprehension? Review the Checks Instead of Code (arXiv, December 2026)](https://arxiv.org/html/2612.01434)
- [Nobody Reads the Code Anymore (arXiv, December 2026)](https://arxiv.org/html/2612.26924)
- [The Illusion of Passing Tests (SPS Hackathon, May 2026)](https://pys8vc40ox3z7qxp.public.blob.vercel-storage.com/files/c043effb5a2f1894-2b64df5e-c7bc-488e-80e5-c16f931eb6d9-paper.pdf)
- [ENISA Technical Advisory on AI-assisted software development (September 2026)](https://www.enisa.europa.eu/sites/default/files/2026-09/ENISA%20Technical%20Advisory-AI-assisted-software-development-draft.pdf)
- [Assay: the methodology (September 2026)](https://assay.guide/assets/assay-methodology.pdf)
- [VeeReview: Measuring Build-Verify Pairs in Agent-Authored Pull Requests (arXiv, October 2026)](https://arxiv.org/html/2610.29143)
- [Agentic Agile-V: From Vibe Coding to Verified Engineering (arXiv, May 2026)](https://arxiv.org/html/2605.20456)
- [Human oversight of agentic systems in practice (ACM, 2026)](https://dl.acm.org/doi/pdf/10.1145/3805689.3812402)

## Recommended

- [Multi-Agent Validation in GxP: How It Works and What to Ask](https://blog.qualitum.ai/multi-agent-validation)
- [Defensible Validation Evidence: What Inspectors Expect in GxP](https://blog.qualitum.ai/defensible-validation-evidence)
- [AI System Validation in GxP: A Practical Guide](https://blog.qualitum.ai/ai-system-validation-gxp)
- [Validated Private Cloud for GxP: What It Takes](https://blog.qualitum.ai/validated-private-cloud)

## FAQ
### Is agent-authored validation acceptable to regulators?
Regulators care about the evidence and the accountability, not who typed the document. Records need to meet data integrity expectations such as ALCOA+, be traceable to requirements, and carry an authorized person's signature. Qualitum is built to enforce those properties on every record and keeps the human signature as the final authority.

### Can the same agent write and check its own protocol?
It shouldn't. In the fresh-context study, an independent verifier detected more seeded faults than the builder's own tests did, and the builder's tests missed a fault precisely because they never exercised that behavior. Treat self-generated checks as drafts and require independent evidence for anything that matters.

### How much of the package should a human review line by line?
That depends on risk. Under a tiered model, routine low-risk items get lighter review, while anything affecting product quality, patient safety or data integrity gets traceable requirements, independent evidence and explicit sign-off. Review by exception, where you define in advance which classes of change need manual review, keeps reviewers focused on the items that carry the risk.

### Does automation remove the need for a validated system?
No. The platform that produces your validation evidence is itself part of your quality system. Qualitum offers a validated private deployment inside your infrastructure, so your QA and InfoSec teams can assess it with the same process they apply elsewhere. Our technology page describes the architecture.
