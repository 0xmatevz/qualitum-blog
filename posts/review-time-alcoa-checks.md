---
title: Review-Time ALCOA+ Checks: What to Verify Before You Sign
date: 2026-12-27
description: How to run review-time ALCOA+ checks on GxP records: what to test, how to scope audit trails, who reviews, when, and how to document what you find.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1798178597344_QA-reviewer-checking-electronic-audit-trail-beside-HPLC.jpeg
coverAlt: QA reviewer checking electronic audit trail beside HPLC
---

A review-time ALCOA+ check is the verification a reviewer performs after data is captured and before the record is approved or acted on. It confirms that the entry, its metadata and its change history still show who did what, when and why, and that nothing is missing or altered without explanation. Done by hand at the end of a project or a batch, it turns into a fire drill. It holds up when every record is checked as it's written and again at review, which is how Qualitum's validation platform is built, with human signatures remaining authoritative.

## TL;DR

- A review-time check tests critical data, metadata and audit trails against ALCOA+ before someone signs.
- Write-time controls stop many errors at entry; review catches what needs judgment, such as a plausible value changed for a poor reason.
- Scope comes first: data audit trails belong in record review, while most system logs don't.
- The review needs its own evidence: a statement of whether issues were found, a date and a signature.
- Checking every record at both points gives you audit readiness during the work instead of the week before an inspection.

## Table of Contents

- [What a review-time check covers](#what-a-review-time-check-covers)
- [How to test each ALCOA+ attribute](#how-to-test-each-alcoa-attribute)
- [Scope the audit trail before anyone reads it](#scope-the-audit-trail-before-anyone-reads-it)
- [Warning signs in electronic, paper and hybrid records](#warning-signs-in-electronic-paper-and-hybrid-records)
- [Who reviews, and when](#who-reviews-and-when)
- [A worked example: one OQ test step](#a-worked-example-one-oq-test-step)
- [Recording the review decision](#recording-the-review-decision)
- [Faster review without thinner review](#faster-review-without-thinner-review)
- [Our view on review-time checking](#our-view-on-review-time-checking)
- [See it on your own validation work](#see-it-on-your-own-validation-work)
- [FAQ](#faq)
- [Sources](#sources)

## What a review-time check covers

ALCOA stands for Attributable, Legible, Contemporaneous, Original and Accurate. The "+" adds Complete, Consistent, Enduring and Available. The UK medicines regulator, the MHRA, [expects the same things whichever acronym you use](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf), so don't spend a meeting on the label. In the US, the FDA defines data integrity as [completeness, consistency and accuracy, with data that should be ALCOA](https://www.fda.gov/media/119267/download).

The same MHRA guidance asks for a documented, risk-based review of critical data and metadata. On paper that includes the cross-outs, and in an electronic system it includes the audit trail (the computer-generated history of who created, changed or deleted a record). The reviewer is asking whether the data was generated and maintained correctly and whether anything points to an unauthorized change.

[Write-time controls](https://blog.qualitum.ai/write-time-alcoa) work earlier. Permissions, validated field rules, automatic timestamps and locked audit trails prevent a bad entry or capture it the moment it happens. They can make sure a result carries a user ID and a time. They're much weaker at telling you that the third rerun of a test, each one technically valid, was an attempt to get a passing number. That question lands on the reviewer.

Picture a validation engineer handing over 60 executed test scripts on a Thursday, with system release planned for Monday. If nothing was checked at entry, the QA reviewer spends the weekend finding blank fields, screenshots without dates and a tester initial that matches nobody on the signature log. Those are write-time failures discovered at review-time, when fixing them means deviations, late entries and a slipped date. A reviewer whose basics were checked at entry can spend that time on the two results that actually look odd.

## How to test each ALCOA+ attribute

Each attribute becomes useful once it's a question you can answer from the record. The table below works for executed validation protocols, lab results and batch data, and you can lift it into a review SOP (standard operating procedure) and adapt it by record type. For more on the principles themselves, see [what each one demands of GxP records](https://blog.qualitum.ai/alcoa-data-integrity), GxP being the family of good practice rules for manufacturing, laboratory and clinical work.

| Attribute | Review-time question | Where to look | Typical failure |
|---|---|---|---|
| Attributable | Can every entry and change be tied to one person or instrument? | User ID, signature log, audit trail | Shared login, unexplained initials |
| Legible | Can the data and its history be read and understood? | Scans, exports, cross-outs | Truncated export, overwritten value |
| Contemporaneous | Was it recorded when the work happened? | Timestamps, execution sequence | Ten steps stamped within one minute |
| Original | Is this the first capture or a verified true copy? | Source system, raw files | Retyped result with no source file |
| Accurate | Does the value match the source and the acceptance criterion? | Raw data, calculations, instrument output | Transcription error, wrong limit applied |
| Complete | Are all runs, reruns and attachments there? | Sequence lists, deletion entries | Aborted run left out of the package |
| Consistent | Do dates, versions and order agree across documents and systems? | Protocol version, related records | Test executed before protocol approval |
| Enduring | Will it survive for the whole retention period? | Storage location, backup arrangement | Results held only on a local drive |
| Available | Can you retrieve it, with its metadata, when asked? | Archive, search and export functions | Audit trail lost after a system migration |

Metadata is where most of these answers live. [PIC/S PI 041-1](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf), the data integrity guidance from the international cooperation of pharmaceutical inspectorates, says an audit trail should record the user, the action with old and new values, the date and time, the reason, and the name of anyone authorizing a change. Timestamps need to reflect true time. A system that writes a single entry after a series of interactions may not be compliant where each step is critical on its own.

So check the reason field with some suspicion. "Update" and "error" technically fill it and explain nothing. A usable reason says what was wrong and points to the evidence, for example "balance ID mistyped, corrected per printout attached to step 14." If your systems don't capture that much, fix the [metadata your audit trails record](https://blog.qualitum.ai/metadata-in-audit-trails) before you ask reviewers to work harder.

Format matters too. A PDF of an HPLC (high-performance liquid chromatography) result shows the answer, while the live record also holds the integration settings and reprocessing history behind it. Reviewing the printout alone can miss exactly the change you're looking for, which is why the difference between [static and dynamic data](https://blog.qualitum.ai/static-vs-dynamic-data) belongs in reviewer training.

## Scope the audit trail before anyone reads it

"Review the audit trail" is an instruction nobody can follow as written. One system can hold data changes, logins, password resets and configuration edits, all under the same name. An [ISPE Pharmaceutical Engineering article from 2026](https://ispe.org/pharmaceutical-engineering/march-april-2026/audit-trail-review-regulation-and-practice-gxp) separates data audit trails, which record creation, modification and deletion of GxP data and belong in record verification, from system logs, which usually don't need routine review unless your risk assessment says so. Treating them alike gives you either exhausting low-value reviews or shallow ones that miss the critical change. The same scoping habit helps with [test audits in software](https://wezardapp.com/2026/07/16/what-is-a-test-audit-in-software-a-complete-guide), where you decide which records prove something before you start reading.

Build the scope in this order:

1. Map the process and mark where critical data is generated or changed.
2. For each of those points, name the fields, events and record types to review.
3. State who reviews them, at what stage, and what result counts as an exception.
4. Specify the filters, keyword searches and flags the system has to provide, and put them in the user requirements.
5. Train reviewers on the data's life cycle and the warning signs, using your own system screens.

Step 4 is the one teams skip, and they pay for it at every review afterward. If the reviewer can't filter to post-approval changes on critical fields, they scroll. You can review by exception (the system surfaces entries that break a defined rule and the reviewer assesses those), and the [MHRA allows it when the exception reporting is validated](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf). The same guidance says audit trails identified as needed by risk assessment must be switched on, and users mustn't be able to amend them or turn them off. Confirm that during validation and again periodically, because a perfect review of a trail that was disabled for two weeks proves very little.

## Warning signs in electronic, paper and hybrid records

For electronic records, start with critical data and look for the patterns that shouldn't happen. The European Medicines Agency's [guideline for computerized systems in clinical trials](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf) (2023) points reviewers to missing data, signs of manipulation, outliers, entries at unexpected hours, incorrect processing, unauthorized access and device malfunction. It was written for trials, and the list travels well to a QC lab or a qualification package. A [clinical data management position paper](https://scdm.org/wp-content/uploads/2024/07/2021-eCF_SCDM-ATR-Industry-Position-Paper-Version-PR1-2.pdf) adds these:

- data deleted with no query or explanation
- critical values changed after data lock
- repeated changes to the same critical field
- access by someone whose role had ended
- entry times that make no sense for the site's time zone
- completion times far outside what other sites show

Clinical research managers will recognize the last one. In cases reported by a clinical data management association, [electronic assessments that usually took about 20 minutes were captured in a few](https://acdmglobal.org/wp-content/uploads/2024/05/ATR-Hot-Topic-Questions.pdf), and the site's data was excluded. Each entry had a user and a timestamp. Only reading them together showed the problem.

Paper shows its history on the page, so look for obliterated values, correction fluid, pencil and changes without initials or a date. The industry guide to ICH Q7, the good manufacturing practice guideline for active pharmaceutical ingredients, [rules out all of those and expects a documented reason for each correction](https://apic.cefic.org/wp-content/uploads/2025/01/ICH-Q7-How-To-Do-version17_cleandocument_241122_to-publish.pdf).

![Paper record with correction marks beside pencil](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798178604437_Paper-record-with-correction-marks-beside-pencil.jpeg)

Hybrid records, such as an instrument file plus a signed printout, deserve the most care. The OECD's data integrity advice for good laboratory practice says they [likely need increased review because changes can go unattributed](https://www.bfr.bund.de/cm/349/nr-22-oecd-advisory-document-of-the-working-party-on-good-laboratory-practice-on-glp-data-integrity.pdf), with a qualified person reviewing all the records in the defined data set. Write down which side is the source for each value. Otherwise the reviewer signs the paper while the file says something else.

## Who reviews, and when

The FDA compares audit trail review to checking cross-outs on paper: [whoever reviews the record under current good manufacturing practice reviews its audit trail too](https://www.fda.gov/media/119267/download), and the quality unit reviews and approves production and control records. Where a regulation already sets the timing, such as review before batch release, the audit trail follows it. Where none does, you set the frequency from a risk assessment of the data, the controls around it and the effect on the product.

PIC/S is specific about the order. [Critical audit trails are independently reviewed with the rest of the records before the operation is completed](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf), for instance before batch release, by the originating department, with verification by the quality unit where necessary. Non-critical trails can wait for a system review at a set frequency.

![Timing comparison for critical and non-critical audit trails](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798178663001_Timing-comparison-for-critical-and-non-critical-audit-trails.jpeg)

Our verdict for validation work is to review critical test evidence as each protocol section closes. Waiting until all of IQ, OQ and PQ (installation, operational and performance qualification) are executed saves nothing, because a missing timestamp found three weeks later is harder to explain than one found the same afternoon.

Independence means the person checking didn't create what they're checking. In a small team that takes planning: the engineer who executed the OQ can't be its reviewer, and the roster has to show who can.

## A worked example: one OQ test step

Say an OQ step verifies that a temperature alarm triggers above a set limit. The executed record shows a pass, a tester signature and an attached screenshot. A reviewer who checks only those three things would sign it. A review-time ALCOA+ check goes further.

1. Compare the protocol version with its approval date. Execution has to come after approval.
2. Match the screenshot time with the step's timestamp and the system's alarm log.
3. Open the audit trail for the alarm limit, filtered to the test window.
4. Count the executions. A rerun needs its first result and its reason in the package.
5. Confirm the signatory was trained and authorized on that date.

Now suppose step 3 shows the limit was changed from 8.0 °C to 8.5 °C six minutes before the passing run, then changed back, with the reason "test." The value on the signed page is real and the pass is unreliable. The reviewer records the finding, stops approval of that step and raises a deviation. The investigation asks whether the change was authorized, whether the approved protocol allowed it, what the alarm did at 8.0 °C and whether other steps were run the same way.

A correction keeps the original entry visible and says who changed it, when and why. Nobody tidies the record to make the question go away.

## Recording the review decision

A review nobody can prove happened won't help you in an inspection. The MHRA expects the review record to hold [a positive statement on whether issues were found, the review date and the reviewer's signature](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf). A blank findings box is ambiguous, so require "no issues found" in words or the list of issues. World Health Organization guidance likewise asks for the [review conclusion to be documented, signed and dated](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf).

Your SOP should then say what happens next. PIC/S expects significant departures from the expected outcome to be fully investigated and recorded, with a route to senior management and, where necessary, national authorities. Give each severity level an owner and a time limit, link the deviation and CAPA (corrective and preventive action) to the record that raised it, and trend findings by system and team. Five late entries from five people in one area usually point to a workstation or a shift pattern, and retraining the five won't fix that. Ranking recurring problems this way is also how you [find and close data integrity gaps](https://blog.qualitum.ai/data-integrity-gaps) before an inspector does.

## Faster review without thinner review

Manual review is slow mostly because the reviewer assembles the evidence before judging it: the protocol in one place, screenshots in a folder, the audit trail in the system, the requirement in a spreadsheet. The quiet tax is paid on every package. Sampling harder or signing faster only moves the risk to inspection day.

The better fix is to have the routine ALCOA+ checks run on every record and the links between requirement, test and result kept current. Qualitum's [agent-based platform for CSV and qualification](https://qualitum.ai/industries/life-sciences) is designed for this. It covers the validation life cycle from user requirements to PQ with agent-authored documents and a live traceability matrix, and every record is ALCOA+ checked at write-time and at review-time. It handles deviations and CAPA, integrates with major quality management systems and runs as a validated private deployment in your own infrastructure, so your data doesn't leave it. Your reviewers and approvers keep the signature that counts.

For a Head of Validation that changes where the hours go. Authoring is designed to take over 70% less time, and the review starts from traceable evidence. For QA it means readiness builds up record by record, so an audit request on a Tuesday doesn't send the team hunting through folders.

## Our view on review-time checking

> We think a review-time check should never be the first time anyone tests a record. If QA is the one discovering blank fields and unexplained timestamps at approval, the process has already spent the time it was trying to save.
>
> That's why our platform checks every record against ALCOA+ when it's written and again when it's reviewed. The first check deals with problems while the person who did the work still remembers it. The second gives the reviewer a sound starting point for the judgment only a qualified person should make, and that person's signature remains authoritative.
>
> We also think this evidence belongs inside your own walls. Our platform is deployed privately, with customer-managed encryption and your choice of language model, because validation records are too sensitive for speed to depend on sending them elsewhere.
>
> *Matt*

## See it on your own validation work

The fairest way to judge review effort is on a system you know. Qualitum starts with a paid [pilot](https://qualitum.ai) before enterprise rollout, and [Validate·AI](https://qualitum.ai/platform) brings agent-authored validation, live traceability and ALCOA+ checks at both write-time and review-time into one platform.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

Bring a validation package your team finds slow to review. It gives the pilot a concrete question to answer, and it gives QA, validation and IT the same evidence to discuss.

## FAQ

### What does ALCOA++ add to ALCOA+?

ALCOA++ adds Traceable to the nine ALCOA+ attributes, and it appears in the European Medicines Agency's [clinical trial systems guideline](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf). In review terms, you should be able to follow a reported value back to its source and see every change along the way.

### Do reviewers have to read every audit trail entry?

No. Review is risk-based and focuses on critical data and the events that can affect it. Logins and keystrokes generally stay outside routine record review unless your risk assessment brings them in, and validated exception reports can narrow the reading further.

### Are write-time controls enough on their own?

They aren't. Write-time controls prevent many errors and capture the facts a reviewer needs, but someone still has to judge whether a sequence of valid entries makes sense. You need both, with the review record showing what was checked and concluded.

### What if a legacy system can't produce a proper audit trail?

World Health Organization guidance expects [documented mitigation for a defined temporary period](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf), such as add-on software or paper controls. Record the gap in a risk assessment, name an owner and set a date for remediation or replacement.

## Sources

- [MHRA: GxP Data Integrity Guidance and Definitions, March 2018](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA_GxP_data_integrity_guide_March_edited_Final.pdf)
- [FDA: Data Integrity and Compliance With Drug CGMP, Questions and Answers, December 2018](https://www.fda.gov/media/119267/download)
- [PIC/S PI 041-1: Data management and integrity guidance, July 2021](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf)
- [ISPE Pharmaceutical Engineering: Audit Trail Review, March–April 2026](https://ispe.org/pharmaceutical-engineering/march-april-2026/audit-trail-review-regulation-and-practice-gxp)
- [EMA: Guideline on computerised systems and electronic data in clinical trials, 2023](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf)
- [SCDM and eCF: Audit trail review industry position paper](https://scdm.org/wp-content/uploads/2024/07/2021-eCF_SCDM-ATR-Industry-Position-Paper-Version-PR1-2.pdf)
- [ACDM: Audit Trail Review Hot Topic Questions, May 2024](https://acdmglobal.org/wp-content/uploads/2024/05/ATR-Hot-Topic-Questions.pdf)
- [APIC: ICH Q7 "How to do" document, version 17](https://apic.cefic.org/wp-content/uploads/2025/01/ICH-Q7-How-To-Do-version17_cleandocument_241122_to-publish.pdf)
- [OECD Advisory Document No. 22 on GLP Data Integrity, 2021](https://www.bfr.bund.de/cm/349/nr-22-oecd-advisory-document-of-the-working-party-on-good-laboratory-practice-on-glp-data-integrity.pdf)
- [WHO TRS 1033, Annex 4: Guideline on data integrity](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)

## Recommended

- [Write Time ALCOA+: 5 Audit Fields Validation Teams Must Test](https://blog.qualitum.ai/write-time-alcoa)
- [ALCOA+ Examples Every Pharma Team Should Know](https://blog.qualitum.ai/alcoa-examples)
- [ALCOA+ Compliance: What Each Principle Requires in Practice](https://blog.qualitum.ai/alcoa-compliance)
- [ALCOA+ Audit Trails: What Regulators Expect and How to Build Them](https://blog.qualitum.ai/alcoa-audit-trails)

## FAQ
### What does ALCOA++ add to ALCOA+?
ALCOA++ adds Traceable to the nine ALCOA+ attributes, and it appears in the European Medicines Agency's clinical trial systems guideline. In review terms, you should be able to follow a reported value back to its source and see every change along the way.

### Do reviewers have to read every audit trail entry?
No. Review is risk-based and focuses on critical data and the events that can affect it. Logins and keystrokes generally stay outside routine record review unless your risk assessment brings them in, and validated exception reports can narrow the reading further.

### Are write-time controls enough on their own?
They aren't. Write-time controls prevent many errors and capture the facts a reviewer needs, but someone still has to judge whether a sequence of valid entries makes sense. You need both, with the review record showing what was checked and concluded.

### What if a legacy system can't produce a proper audit trail?
World Health Organization guidance expects documented mitigation for a defined temporary period, such as add-on software or paper controls. Record the gap in a risk assessment, name an owner and set a date for remediation or replacement.
