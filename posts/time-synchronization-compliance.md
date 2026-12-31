---
title: Time Synchronization Compliance: How to Prove It in GxP
date: 2026-12-31
description: Time synchronization compliance in GxP: what regulators expect from system clocks, how to set defensible tolerances and what evidence to keep for inspection.
author: Qualitum
cover: https://media.ai-fast-cdn.com/blog-images/organization-48457/1798551056259_Time-server-in-a-pharmaceutical-equipment-room.jpeg
coverAlt: Time server in a pharmaceutical equipment room
---

Time synchronization compliance means you can show that every clock stamping a GxP record was correct, traceable to a trusted reference, protected from unauthorized change and checked at a frequency you can justify. Pointing servers at a time source is the easy part. Inspection risk sits in the evidence: requirements, qualification tests, periodic checks, deviations and the links between them, repeated across every system you run. That's why this is a validation job as much as an IT one, and why we built Qualitum's agents to author validation documents from URS to PQ and keep them connected in a live traceability matrix.

## TL;DR

- Inspectors look for accurate time, a known time zone, restricted ability to change clocks, audit trails that record what happened and proof that you verify all of it.
- Use an internal, authoritative, UTC-traceable source. NTP suits most GxP IT systems, and PTP earns its place where events must be ordered at much finer resolution.
- Set tolerances from process risk, with separate levels for adjustment, deviation and acceptable residual error.
- Qualify the failure cases too: a lost time server, a blocked user, an administrator's change and a daylight saving transition.
- When a clock drifts past its limit, bound the time window, identify the affected records and document the impact on product, patients and earlier decisions.

## Table of Contents

- [What regulators expect from your clocks](#what-regulators-expect-from-your-clocks)
- [Choosing a time source and synchronization method](#choosing-a-time-source-and-synchronization-method)
- [Setting clock tolerances you can defend](#setting-clock-tolerances-you-can-defend)
- [Qualifying synchronization and keeping the evidence](#qualifying-synchronization-and-keeping-the-evidence)
- [When a clock drifts: investigation and impact](#when-a-clock-drifts-investigation-and-impact)
- [Our perspective: treat time as a validated control](#our-perspective-treat-time-as-a-validated-control)
- [Where Qualitum fits](#where-qualitum-fits)
- [FAQ](#faq)
- [Sources](#sources)

## What regulators expect from your clocks

A timestamp carries the sequence of events. It shows that the sample was weighed before the result was calculated, that the alarm came before the intervention and that the reviewer signed after the data existed. If two systems disagree by a few minutes, an honest batch record can look backdated, and you'll be explaining it with the inspector waiting.

The WHO's data integrity guideline is unusually direct. [Section 4.15 of TRS 1033 Annex 4](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf) (2021) covers time accuracy of the generating system, verified time zone and synchronization settings, restrictions on changing dates and times, and an official GxP time source close to where the activity and record creation happen. The UK's [MHRA data integrity guidance](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf) (March 2018) adds the shop floor view: people need controlled or synchronized clocks at the point of use, and the time zone must be specified when data travels between sites.

| Guidance | What it asks about time | Where it bites |
|---|---|---|
| [PIC/S PI 041-1](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf) (July 2021) | No normal-user access to system clocks; operating system clocks synchronized with connected systems; audit entries recorded in true time | Shared admin accounts, local HMI clocks, identical stamps on sequential critical actions |
| [EMA guideline on computerised systems in clinical trials](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf) (2023) | Automatic capture in UTC, or time plus time zone, set by an external standard; users can't modify it on the data-entry device | eCOA devices, site laptops, tablets |
| [FDA Q&A on electronic systems in clinical investigations](https://www.fda.gov/media/166215/download) (October 2024) | Correct system date and time, administrator notification of discrepancies, documented changes by authorized administrators, time zone or GMT shown in multi-zone studies | Multi-site trials and vendor-hosted systems |
| [EU GMP Annex 11 draft revision](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en) (consulted 2025) | Audit trail shows who, what, when and why; e-signatures log date, time and zone; a change to system time creates its own audit entry | Legacy systems that change time silently |

The Annex 11 draft deserves a gap assessment now. It expects audit trails to be enabled and locked, and where system time can be changed, that ability is reserved for an administrator with no involvement in GMP activities. It was a consultation text, so confirm the adopted wording before you freeze your requirements. FDA-regulated teams will recognize the same logic from 21 CFR Part 11 work: a time-stamped audit trail is only as credible as the clock behind it. Our article on [trusted timestamps in GxP](https://blog.qualitum.ai/trusted-timestamp-compliance) goes further into the record side.

For regulatory affairs and clinical teams, the practical point is time zones. A record showing 09:00 with no offset is ambiguous the moment a second country touches it. Pick a storage convention (UTC is the cleanest), show local time with its offset where people need it, and write the rule down once for every system that feeds a study report or a submission.

## Choosing a time source and synchronization method

Start with a hierarchy you can draw on one page. A small number of internal time servers take time from a source traceable to UTC, and every GxP server, workstation, controller and instrument takes time from them. Your drawing should name the reference, the internal servers, the path to each client, who administers each layer and what happens when a link fails.

![Diagram of the GxP time synchronization hierarchy](https://media.ai-fast-cdn.com/blog-images/organization-48457/1798551118845_Diagram-of-the-GxP-time-synchronization-hierarchy.jpeg)

Network Time Protocol (NTP) is the usual choice. It typically keeps Ethernet devices [within a few milliseconds of UTC](https://cast.ornl.gov/downloads/CAST-Terrestrial-Timing-Solution.pdf), far tighter than most batch, laboratory or quality records need. Precision Time Protocol (PTP, IEEE 1588) can reach nanosecond-level precision with suitable hardware, which matters for high-speed event sequencing in automation. PTP also [trusts the remote time source](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2187.pdf), so it needs external supervision, while NTP has built-in detection of a server giving false time. My advice: run NTP unless a documented process requirement calls for PTP, because every extra layer is another thing to qualify and monitor.

Security belongs in the same design. Time pulled straight from the public internet is [exposed to interception, denial-of-service and impersonation attacks](https://cast.ornl.gov/downloads/CAST-Terrestrial-Timing-Solution.pdf). The stronger pattern uses internal authoritative servers, redundant grandmaster clocks (the top-level source in a timing network), NTP authentication, a separate network segment for timing traffic and alerts on server status and drift.

Automation networks need their own line on the diagram. A distributed control system often has a time master that feeds operator stations, automation stations and the engineering station. Check where that master gets its time. A perfectly synchronized control island running four minutes away from your LIMS is still a problem when you reconcile a batch.

Then list the equipment that can't join the network: balances, older autoclaves, standalone chromatography PCs, meters with their own clocks. These need a written manual check against a designated reference. Where synchronization is impossible, industry guidance for API manufacturers calls for [periodic administrator review of audit log times](https://apic.cefic.org/wp-content/uploads/2021/10/Data_Integrity_Best_Practices_Guide_for_API_FINAL_March-2019.pdf) against a trusted source, at a frequency set by risk. For server-based systems, the record should take server time, never the client PC's.

On Windows estates, confirm that domain members really do inherit time from the domain servers, include NTP configuration and health in periodic checks, lock down BIOS time settings and replace aging CMOS batteries. These [small maintenance items](https://www.ipa-india.org/sites/default/files/2025-07/guideline-05072023a.pdf) explain a surprising share of odd timestamps after a power cycle.

## Setting clock tolerances you can defend

A single site-wide number is tempting and usually wrong. A warehouse temperature log sampled every 15 minutes and a sterilization cycle with second-level phase transitions don't carry the same risk. The same instrument can even need two different limits in two different uses.

A [Japanese PDA practical guide on time synchronization](https://www.jstage.jst.go.jp/article/pda/24/1/24_10/_supplement/_download/24_10_1.pdf) (December 2021) offers a structure that works well anywhere, with three levels:

| Level | Meaning | What you do |
|---|---|---|
| Tolerance | Alert or adjustment level | Correct the clock once drift exceeds it; leave it alone below |
| Management limit | Action level | Raise a deviation and assess records |
| Error | Acceptable residual after correction | Verify the corrected clock falls inside it |

In the same guide's survey of 40 sites, ±1 minute was the most common tolerance and monthly checking was the most common interval, at 23 sites. Treat those as a picture of practice. Your own numbers come from the shortest interval between events whose order matters.

Here's an illustrative case. A dispensing system and an MES are each allowed to drift by ±30 seconds. One runs fast and the other slow, so their records can legitimately differ by 60 seconds. If an operator's material scan and the MES step confirmation normally happen 20 seconds apart, your limits permit the confirmation to appear before the scan. You either tighten both clocks to a few seconds (easy with working NTP) or you've approved a tolerance that can't support your own batch record.

Check frequency follows from how fast a clock drifts and how much damage a reversed sequence would do. Intervals of [one, three, six or 12 months](https://www.jstage.jst.go.jp/article/pda/24/1/24_10/_pdf) can all be reasonable. A networked server with automated offset monitoring hardly needs a person reading it monthly, while a drifting standalone instrument used for timed tests may need a check before each use. What you must be able to do is explain to an inspector how each limit and interval was derived. Put that reasoning in the risk assessment, system by system.

## Qualifying synchronization and keeping the evidence

A screenshot of an NTP setting proves that someone typed a server name on one day. A qualification package proves the control works. Build it in this order.

1. Inventory every clock that stamps a GxP record, including controllers, HMIs, instruments, hosted applications and interfaces. The common miss is the middleware server that restamps data in transit. For vendor-hosted systems, ask for their time source and change records, and fold them into your [supplier audit trail review](https://blog.qualitum.ai/supplier-audit-trails).
2. Write testable requirements. For example: the system takes time from the designated internal servers, stores the UTC offset with each record, blocks time changes by operational users, logs every administrator change and alerts when offset exceeds the defined tolerance. A line saying the system shall have accurate time can't be tested. Our agents author the URS and risk assessment, and your experts decide the limits and sign.
3. Verify installation. IQ records the configured servers, time zone, daylight saving rule, synchronization interval and account permissions. Watch for virtual machines that take time from the host and the domain at once, since the two can fight.
4. Challenge the controls in OQ. Try to change the clock as an operator. Change it as an administrator and confirm the audit entry. Cut the path to the time server, observe the alert, restore it and confirm recovery. Run a daylight saving transition in a test environment.
5. Confirm behavior in real use. Synchronization should be checked right after setup and then at the configured frequency. For timed processes such as sterilization, make sure a correction can't land mid-cycle and shorten the recorded exposure.
6. Define who may correct time. The Japanese guide recommends personnel appointed by QA from departments with no interest in the data being generated, because deliberate clock manipulation is the most serious integrity risk here.
7. Keep periodic evidence. Each check record should show reference time and system time captured together, the offset, the limit, any correction and who performed it.

The documents are where teams lose weeks. One requirement about time may apply to dozens of systems, each needing its own test, result and trace. Our [agentic CSV and CQV approach](https://qualitum.ai/industries/life-sciences) has agents draft the IQ and OQ protocols and maintain the traceability matrix live, so a changed requirement doesn't sit unnoticed beside an old test. Every record is checked against ALCOA+ (the data integrity principles that include attributable, contemporaneous and accurate) as it's written and again at review.

Audit trails need the same attention as the clock. A correct time on an entry with no old value, new value or reason still fails the reconstruction test, so review [what audit trail metadata must capture](https://blog.qualitum.ai/metadata-in-audit-trails) while you write the OQ.

## When a clock drifts: investigation and impact

Picture a periodic check that finds a standalone lab PC running seven minutes slow against a management limit of one minute. Correcting it takes seconds. The investigation is the real work.

First, preserve the state before touching anything else: reference time, system time, offset, event logs and configuration. Then have the authorized person correct the clock and verify the residual error. Next, bound the window. The last passing check is your outer limit, and system logs may narrow it if they show when synchronization stopped or a manual change occurred.

Now trace the records. List everything the system stamped in that window and compare it with independent timed evidence, such as LIMS receipt times, instrument sequences, access logs or signed paper entries. Start with records made just before discovery, then work back. Ask whether any sequence reversed, any hold time or stability pull was miscalculated, or any signature appears to precede its data. Leave the original timestamps as they are and document the offset in the deviation, so the history stays intact.

Find the cause: a stopped time service, a firewall change, a dead CMOS battery, a rebuilt virtual machine or a person with rights they shouldn't have had. An unexplained manual change is a [possible audit trail violation](https://blog.qualitum.ai/audit-trail-violations) and needs escalation beyond a routine clock fix. The Japanese guide also treats two or more limit exceedances in a year as a trigger to inspect the equipment and revisit the limit.

If the data's reliability is in doubt, [WHO's good data and record management guidance](https://academy.gmp-compliance.org/guidemgr/files/WHO_TRS_996_ANNEX05.PDF) (2016) puts patient safety and product quality first: secure copies of all the data, consider decisions already made on it and notify health authorities where the impact is material. Close the CAPA with an effectiveness check that would actually catch a repeat, such as an automated offset alert with a tested recipient. Qualitum handles deviations and CAPA on the same platform as the validation record, so the finding can be followed back to the requirement and test it challenges.

## Our perspective: treat time as a validated control

> We think time synchronization fails compliance in the gap between IT and QA. IT can show a healthy time server, QA can show a data integrity policy, and neither document tells an inspector that this system, used for this process, was held within a justified limit and tested against the ways it could fail.
>
> Our answer is to manage time like any other GxP control: a requirement, a risk rating, a test, a result, a human signature and a live trace between them. That is a lot of authoring when you do it by hand for every system, and it's the work our agents are designed to take on. Each record is ALCOA+ checked at write time and review time, and the human signature stays authoritative. Your specialists spend their hours on the judgment calls: which events must stay in order, how tight the limit has to be and what a deviation means for the batch.
>
> > *Matt*

## Where Qualitum fits

If your clock controls are sound but the proof is scattered across IT tickets, spreadsheets and protocol binders, [Validate·AI and Operate·AI](https://qualitum.ai/platform) are built to close that gap. Our agents author lifecycle documents from URS through PQ, keep traceability live and support deviation, CAPA and audit preparation, with over 70% time savings in authoring. The platform integrates with major quality management systems and deploys privately in your own infrastructure with zero data egress. A [paid pilot](https://qualitum.ai) is the place to start before an enterprise rollout.

![Qualitum](https://csuxjmfbwmkxiegfpljm.supabase.co/storage/v1/object/public/blog-images/organization-48457/1785522367413_qualitum.jpg)

## FAQ

### How accurate does a GxP system clock need to be?

Accurate enough that the order and duration of GxP events can't be misread. Derive the limit from the shortest interval that matters in the process, remembering that two clocks can drift in opposite directions. Record the reasoning in your risk assessment.

### Is PTP better than NTP for pharma systems?

PTP is more precise, but NTP is the better default for servers, lab systems, MES and quality applications. Choose PTP when a documented automation requirement needs sub-millisecond event ordering. Either one needs a protected source, monitoring and qualification.

### Why does time synchronization fail?

Typical causes include stopped time services, blocked network paths, wrong time zone or daylight saving settings, virtual machines taking time from the wrong source, failing CMOS batteries and unauthorized manual changes. Offset alerts catch these far sooner than a periodic visual check.

### Should GxP records be stored in UTC or local time?

UTC storage with local display is the cleanest design for multi-site operations and trials. Local time can work if the time zone or offset is captured unambiguously with the record. Apply one documented convention across interfaced systems.

## Sources

- [WHO TRS 1033 Annex 4, Guideline on data integrity](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)
- [MHRA GxP Data Integrity Guidance and Definitions](https://assets.publishing.service.gov.uk/media/5aa2b9ede5274a3e391e37f3/MHRA%5FGxP%5Fdata%5Fintegrity%5Fguide%5FMarch%5Fedited%5FFinal.pdf)
- [PIC/S PI 041-1, Good practices for data management and integrity](https://www.gmp-compliance.org/files/guidemgr/PI%20041-1.pdf)
- [EMA Guideline on computerised systems and electronic data in clinical trials](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/guideline-computerised-systems-and-electronic-data-clinical-trials_en.pdf)
- [FDA Q&A on electronic systems, records and signatures in clinical investigations](https://www.fda.gov/media/166215/download)
- [European Commission draft revision of EU GMP Annex 11](https://health.ec.europa.eu/document/download/40231f18-e564-4043-94de-c031f813d38b_en)
- [ORNL CAST Terrestrial Timing Solution: Best Practices](https://cast.ornl.gov/downloads/CAST-Terrestrial-Timing-Solution.pdf)
- [NIST Technical Note 2187](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.2187.pdf)
- [APIC Data Integrity Best Practices Guide for APIs](https://apic.cefic.org/wp-content/uploads/2021/10/Data_Integrity_Best_Practices_Guide_for_API_FINAL_March-2019.pdf)
- [IPA guideline on digital data management and 21 CFR Part 11](https://www.ipa-india.org/sites/default/files/2025-07/guideline-05072023a.pdf)
- [Japan PDA time synchronization practical guide (in Japanese)](https://www.jstage.jst.go.jp/article/pda/24/1/24_10/_supplement/_download/24_10_1.pdf)
- [Japan PDA journal article on data integrity practice (in Japanese)](https://www.jstage.jst.go.jp/article/pda/24/1/24_10/_pdf)
- [WHO TRS 996 Annex 5, Good data and record management practices](https://academy.gmp-compliance.org/guidemgr/files/WHO_TRS_996_ANNEX05.PDF)

## Recommended

- [Trusted Timestamp Compliance in GxP: What Regulators Expect](https://blog.qualitum.ai/trusted-timestamp-compliance)
- [Contemporaneous Records Enforcement in GxP: What Inspectors Cite](https://blog.qualitum.ai/contemporaneous-records-enforcement)
- [Real-Time Data Integrity in GxP: Check Records as They Are Written](https://blog.qualitum.ai/real-time-data-integrity)
- [Write Time ALCOA+: 5 Audit Fields Validation Teams Must Test](https://blog.qualitum.ai/write-time-alcoa)

## FAQ
### How accurate does a GxP system clock need to be?
Accurate enough that the order and duration of GxP events can't be misread. Derive the limit from the shortest interval that matters in the process, remembering that two clocks can drift in opposite directions. Record the reasoning in your risk assessment.

### Is PTP better than NTP for pharma systems?
PTP is more precise, but NTP is the better default for servers, lab systems, MES and quality applications. Choose PTP when a documented automation requirement needs sub-millisecond event ordering. Either one needs a protected source, monitoring and qualification.

### Why does time synchronization fail?
Typical causes include stopped time services, blocked network paths, wrong time zone or daylight saving settings, virtual machines taking time from the wrong source, failing CMOS batteries and unauthorized manual changes. Offset alerts catch these far sooner than a periodic visual check.

### Should GxP records be stored in UTC or local time?
UTC storage with local display is the cleanest design for multi-site operations and trials. Local time can work if the time zone or offset is captured unambiguously with the record. Apply one documented convention across interfaced systems.
